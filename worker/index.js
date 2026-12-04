// The Cheese & Wine Co — Worker
// Serves the static site from ASSETS and handles three small APIs backed by D1 (binding DB):
//   POST /api/subscribe  { email, consent, source }
//   POST /api/vote       { slug, vote: 'love' | 'fine' | 'swap' }
//   GET  /api/scores[?slug=]
//   POST /api/suggest    { kind: 'place' | 'pairing' | 'question' | 'producer-question', name, where, url, why }  (stored for review, never auto-published)
//   POST /api/visit      { email, consent, country }  -> beehiiv "Plan a visit" automation (text comes from /data/visit.json)
//   POST /api/board      { email, consent, board: { title, cheeses, wines, extras } } -> beehiiv "Email me my board" automation
//   POST /api/love       { kind, name, town, region, country, url, why, byName, consent }  -> recommend something (new names wait for approval)
//   POST /api/love/plus  { id }  -> 'Love it too' on a live Love List entry
//   GET  /api/love/find?q=&kind=  -> as-you-type: our live Love List entries first, then places from Photon (OpenStreetMap data)
//   GET  /api/love/list[?kind=&country=&region=]  -> live entries ranked by number of readers who love them
// Schema: see worker/schema.sql.

const VOTES = ['love', 'fine', 'swap'];
const SLUG = /^[a-z0-9-]{3,80}$/;
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;

const json = (data, status = 200, extra = {}) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', ...extra } });

async function hashIp(request, env) {
  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  const salt = env.VOTE_SALT || 'tcwc';
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(salt + '|' + ip));
  return [...new Uint8Array(buf)].slice(0, 16).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function readJson(request, max = 2000) {
  if (!(request.headers.get('content-type') || '').includes('application/json')) return null;
  const text = await request.text();
  if (text.length > max) return null;
  try { return JSON.parse(text); } catch { return null; }
}

function sameOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  return new URL(origin).host === new URL(request.url).host;
}

const clean = (v, max) => String(v || '').replace(/[\u0000-\u001f<>{}]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

async function beehiiv(env, path, method, body) {
  const r = await fetch(`https://api.beehiiv.com/v2/publications/${env.BEEHIIV_PUBLICATION_ID}${path}`, {
    method,
    headers: { 'content-type': 'application/json', authorization: `Bearer ${env.BEEHIIV_API_KEY}` },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await r.text();
  let data = null; try { data = JSON.parse(text); } catch {}
  if (!r.ok) console.log('beehiiv', method, path.split('/')[1], r.status, text.slice(0, 300));
  return { ok: r.ok, status: r.status, data };
}

async function assetJson(env, request, path) {
  try {
    const r = await env.ASSETS.fetch(new URL(path, request.url));
    return r.ok ? await r.json() : null;
  } catch { return null; }
}


const LOVE_KINDS = ['wine', 'cheese', 'winery', 'cheesemaker', 'restaurant', 'shop', 'experience'];
const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

async function loveCount(env, id) {
  const { results } = await env.DB.prepare('SELECT COUNT(*) AS n FROM loves WHERE entity_id = ?').bind(id).all();
  return results[0]?.n || 0;
}

async function scores(env, slug) {
  const sql = slug
    ? env.DB.prepare('SELECT slug, vote, COUNT(*) AS n FROM votes WHERE slug = ? GROUP BY slug, vote').bind(slug)
    : env.DB.prepare('SELECT slug, vote, COUNT(*) AS n FROM votes GROUP BY slug, vote');
  const { results } = await sql.all();
  const out = {};
  for (const r of results) {
    out[r.slug] ??= { love: 0, fine: 0, swap: 0, total: 0 };
    out[r.slug][r.vote] = r.n;
    out[r.slug].total += r.n;
  }
  return slug ? (out[slug] || { love: 0, fine: 0, swap: 0, total: 0 }) : out;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (pathname === '/api/subscribe' && request.method === 'POST') {
      if (!sameOrigin(request)) return json({ error: 'Not allowed.' }, 403);
      const body = await readJson(request);
      const email = String(body?.email || '').trim().toLowerCase();
      if (!EMAIL.test(email)) return json({ error: 'That email address doesn’t look right.' }, 400);
      if (body?.consent !== true) return json({ error: 'Please tick the box to confirm.' }, 400);
      const source = String(body?.source || 'site').slice(0, 80);
      await env.DB.prepare(
        `INSERT INTO subscribers (email, source, consent_at, country) VALUES (?, ?, datetime('now'), ?)
         ON CONFLICT(email) DO UPDATE SET unsubscribed_at = NULL`
      ).bind(email, source, request.cf?.country || null).run();
      // Forward to beehiiv when the key is configured. D1 stays the record of consent either way.
      if (env.BEEHIIV_API_KEY && env.BEEHIIV_PUBLICATION_ID) {
        try {
          const r = await fetch(`https://api.beehiiv.com/v2/publications/${env.BEEHIIV_PUBLICATION_ID}/subscriptions`, {
            method: 'POST',
            headers: { 'content-type': 'application/json', authorization: `Bearer ${env.BEEHIIV_API_KEY}` },
            body: JSON.stringify({ email, reactivate_existing: false, send_welcome_email: false, utm_source: 'website', utm_medium: 'signup', utm_campaign: source, referring_site: 'thecheeseandwineco.com' }),
          });
          if (r.ok) await env.DB.prepare(`UPDATE subscribers SET synced_at = datetime('now') WHERE email = ?`).bind(email).run();
          else console.log('beehiiv sync failed', r.status, (await r.text()).slice(0, 300));
        } catch (e) { console.log('beehiiv sync error', String(e)); }
      }
      return json({ ok: true });
    }

    if ((pathname === '/api/board' || pathname === '/api/visit') && request.method === 'POST') {
      if (!sameOrigin(request)) return json({ error: 'Not allowed.' }, 403);
      const body = await readJson(request, 4000);
      const email = String(body?.email || '').trim().toLowerCase();
      if (!EMAIL.test(email)) return json({ error: 'That email address doesn’t look right.' }, 400);
      if (body?.consent !== true) return json({ error: 'Please tick the box to confirm.' }, 400);
      const fallback = 'We couldn’t send it just now. Try again in a little while.';
      let custom_fields, automation, source;
      if (pathname === '/api/board') {
        const b = body?.board || {};
        const board = { title: clean(b.title, 120), cheeses: clean(b.cheeses, 700), wines: clean(b.wines, 700), extras: clean(b.extras, 400) };
        if (!board.cheeses || !board.wines) return json({ error: 'Build a board first.' }, 400);
        // Only words the Board Builder itself can produce are allowed, so the form can't send anyone's own text.
        const vocab = await assetJson(env, request, '/data/vocab.json');
        if (!vocab) return json({ error: fallback }, 502);
        const known = new Set(vocab);
        const words = Object.values(board).join(' ').toLowerCase().match(/[\p{L}’']+/gu) || [];
        if (words.some((w) => !known.has(w))) return json({ error: 'That board doesn’t look like one from the Board Builder. Build it again and retry.' }, 400);
        custom_fields = [
          { name: 'board_title', value: board.title || 'Your board' },
          { name: 'board_cheeses', value: board.cheeses },
          { name: 'board_wines', value: board.wines },
          { name: 'board_extras', value: board.extras || 'Crackers and fresh fruit.' },
        ];
        automation = env.BEEHIIV_BOARD_AUTOMATION_ID; source = 'board-email';
      } else {
        const slug = String(body?.country || '').toLowerCase();
        if (!/^[a-z-]{2,40}$/.test(slug)) return json({ error: 'Pick a country first.' }, 400);
        const plans = await assetJson(env, request, '/data/visit.json');
        const plan = plans && plans[slug];
        if (!plan) return json({ error: 'We don’t have a plan for that country yet.' }, 400);
        const site = new URL(request.url).origin;
        custom_fields = [
          { name: 'visit_country', value: plan.country },
          { name: 'visit_places', value: plan.places },
          { name: 'visit_pairings', value: plan.pairings },
          { name: 'visit_producers', value: plan.producers },
          { name: 'visit_link', value: site + plan.link },
        ];
        automation = env.BEEHIIV_VISIT_AUTOMATION_ID; source = 'plan-a-visit';
      }
      if (!env.BEEHIIV_API_KEY || !automation) return json({ error: 'Email isn’t switched on yet.' }, 503);
      // Limits shared by every "email me" form: 3 a day per address and 10 a day per connection.
      const ipHash = await hashIp(request, env);
      const { results: recent } = await env.DB.prepare(
        `SELECT SUM(email = ?) AS by_email, SUM(voter = ?) AS by_ip FROM board_sends WHERE created_at > datetime('now', '-1 day')`
      ).bind(email, ipHash).all();
      if ((recent[0]?.by_email || 0) >= 3 || (recent[0]?.by_ip || 0) >= 10) return json({ error: 'That’s a lot of emails today. Try again tomorrow.' }, 429);
      await env.DB.prepare(
        `INSERT INTO subscribers (email, source, consent_at, country) VALUES (?, ?, datetime('now'), ?)
         ON CONFLICT(email) DO UPDATE SET unsubscribed_at = NULL`
      ).bind(email, source, request.cf?.country || null).run();
      try {
        const created = await beehiiv(env, '/subscriptions', 'POST', {
          email, reactivate_existing: false, send_welcome_email: false, custom_fields,
          utm_source: 'website', utm_medium: source, utm_campaign: source, referring_site: 'thecheeseandwineco.com',
        });
        if (!created.ok) return json({ error: fallback }, 502);
        await env.DB.prepare(`UPDATE subscribers SET synced_at = datetime('now') WHERE email = ?`).bind(email).run();
        const id = created.data?.data?.id;
        // An existing subscriber keeps their old fields on create, so update them explicitly.
        if (id) await beehiiv(env, `/subscriptions/${id}`, 'PUT', { custom_fields });
        const status = created.data?.data?.status;
        if (status && !['active', 'validating', 'pending'].includes(status)) return json({ error: 'This address has unsubscribed from The Board, so we can’t email it.' }, 409);
        const enrol = await beehiiv(env, `/automations/${automation}/journeys`, 'POST', id ? { subscription_id: id } : { email });
        if (!enrol.ok) return json({ error: fallback }, 502);
        await env.DB.prepare(`INSERT INTO board_sends (email, voter, created_at) VALUES (?, ?, datetime('now'))`).bind(email, ipHash).run();
        return json({ ok: true });
      } catch (e) {
        console.log('email-me error', source, String(e));
        return json({ error: fallback }, 502);
      }
    }

    if (pathname === '/api/suggest' && request.method === 'POST') {
      if (!sameOrigin(request)) return json({ error: 'Not allowed.' }, 403);
      const body = await readJson(request, 3000);
      if (!body) return json({ error: 'Invalid request.' }, 400);
      if (body.company) return json({ ok: true }); // honeypot: quietly drop bots
      const kind = ['place', 'pairing', 'question', 'producer-question'].includes(body.kind) ? body.kind : null;
      const s = { name: clean(body.name, 120), where: clean(body.where, 120), url: clean(body.url, 300), why: clean(body.why, 600) };
      if (!kind || !s.name || !s.where || (!s.why && !kind.includes('question'))) return json({ error: 'Please fill in the required boxes.' }, 400);
      if (s.url && !/^https?:\/\/[^\s]+\.[^\s]+$/i.test(s.url)) s.url = '';
      const voter = await hashIp(request, env);
      const { results } = await env.DB.prepare(
        `SELECT COUNT(*) AS n FROM suggestions WHERE voter = ? AND created_at > datetime('now', '-1 day')`
      ).bind(voter).all();
      if ((results[0]?.n || 0) >= 5) return json({ error: 'Thanks for all the ideas! Try again tomorrow.' }, 429);
      await env.DB.prepare(
        `INSERT INTO suggestions (kind, name, location, url, why, country, voter, created_at, status) VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'), 'new')`
      ).bind(kind, s.name, s.where, s.url || null, s.why, request.cf?.country || null, voter).run();
      return json({ ok: true });
    }

    if (pathname === '/api/love' && request.method === 'POST') {
      if (!sameOrigin(request)) return json({ error: 'Not allowed.' }, 403);
      const body = await readJson(request, 3000);
      if (!body) return json({ error: 'Invalid request.' }, 400);
      if (body.company) return json({ ok: true }); // honeypot
      if (body.consent !== true) return json({ error: 'Please confirm you’re of legal drinking age where you live.' }, 400);
      const kind = LOVE_KINDS.includes(body.kind) ? body.kind : null;
      const e = { name: clean(body.name, 100), town: clean(body.town, 80), region: clean(body.region, 80), country: clean(body.country, 60), url: clean(body.url, 300) };
      const why = clean(body.why, 280), byName = clean(body.byName, 40);
      if (!kind || !e.name || !e.country) return json({ error: 'Please tell us what it is, its name and the country.' }, 400);
      if (e.url && !/^https?:\/\/[^\s]+\.[^\s]+$/i.test(e.url)) e.url = '';
      const voter = await hashIp(request, env);
      const { results: lim } = await env.DB.prepare(
        `SELECT COUNT(*) AS n FROM loves WHERE voter = ? AND created_at > datetime('now', '-1 day')`
      ).bind(voter).all();
      if ((lim[0]?.n || 0) >= 10) return json({ error: 'So much love! Try again tomorrow.' }, 429);
      const key = norm(e.name);
      await env.DB.prepare(
        `INSERT INTO love_entities (kind, name, norm, town, region, country, url, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', datetime('now'))
         ON CONFLICT(kind, norm, country) DO NOTHING`
      ).bind(kind, e.name, key, e.town || null, e.region || null, e.country, e.url || null).run();
      const { results: ent } = await env.DB.prepare('SELECT id, status FROM love_entities WHERE kind = ? AND norm = ? AND country = ?').bind(kind, key, e.country).all();
      const entity = ent[0];
      if (!entity || entity.status === 'declined') return json({ ok: true, live: false });
      await env.DB.prepare(
        `INSERT INTO loves (entity_id, voter, reason, by_name, reason_status, country, created_at) VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
         ON CONFLICT(entity_id, voter) DO UPDATE SET reason = COALESCE(excluded.reason, loves.reason), by_name = COALESCE(excluded.by_name, loves.by_name),
           reason_status = CASE WHEN excluded.reason IS NOT NULL THEN 'pending' ELSE loves.reason_status END`
      ).bind(entity.id, voter, why || null, byName || null, why ? 'pending' : 'none', request.cf?.country || null).run();
      return json({ ok: true, live: entity.status === 'live', id: entity.status === 'live' ? entity.id : undefined });
    }

    if (pathname === '/api/love/find' && request.method === 'GET') {
      const q = clean(url.searchParams.get('q'), 80), kind = url.searchParams.get('kind') || '';
      if (q.length < 3) return json({ ours: [], places: [] });
      const like = '%' + norm(q).replace(/ /g, '%') + '%';
      const { results: ours } = await env.DB.prepare(
        `SELECT e.id, e.kind, e.name, e.town, e.region, e.country, (SELECT COUNT(*) FROM loves l WHERE l.entity_id = e.id) AS loves
         FROM love_entities e WHERE e.status = 'live' AND e.norm LIKE ? ORDER BY loves DESC LIMIT 5`
      ).bind(like).all();
      let places = [];
      if (!['wine', 'cheese'].includes(kind)) {
        const tags = ['craft:winery', 'craft:cheese', 'shop:cheese', 'shop:wine', 'shop:deli', 'amenity:restaurant', 'amenity:bar', 'amenity:cafe', 'tourism:attraction'];
        const pu = new URL('https://photon.komoot.io/api/');
        pu.searchParams.set('q', q); pu.searchParams.set('limit', '6'); pu.searchParams.set('lang', 'en');
        tags.forEach((t) => pu.searchParams.append('osm_tag', t));
        try {
          const r = await fetch(pu, { headers: { 'user-agent': 'thecheeseandwineco.com Love List (thecrew@thecheeseandwineco.com)' }, cf: { cacheTtl: 86400, cacheEverything: true } });
          if (r.ok) {
            const d = await r.json();
            const kindOf = (k, v) => (v === 'winery' ? 'winery' : k === 'craft' && v === 'cheese' ? 'cheesemaker' : k === 'shop' ? 'shop' : k === 'amenity' ? 'restaurant' : 'experience');
            places = (d.features || []).map((f) => f.properties || {}).filter((p) => p.name).map((p) => ({
              name: p.name, town: p.city || p.town || p.village || p.county || '', region: p.state || '', countryCode: (p.countrycode || '').toUpperCase(),
              kind: kindOf(p.osm_key, p.osm_value), url: '',
            }));
          }
        } catch {}
      }
      return json({ ours, places }, 200, { 'cache-control': 'public, max-age=300' });
    }

    if (pathname === '/api/love/plus' && request.method === 'POST') {
      if (!sameOrigin(request)) return json({ error: 'Not allowed.' }, 403);
      const body = await readJson(request);
      const id = Number(body?.id);
      if (!Number.isInteger(id) || id < 1) return json({ error: 'Invalid request.' }, 400);
      const { results } = await env.DB.prepare(`SELECT id FROM love_entities WHERE id = ? AND status = 'live'`).bind(id).all();
      if (!results.length) return json({ error: 'Not found.' }, 404);
      const voter = await hashIp(request, env);
      await env.DB.prepare(
        `INSERT INTO loves (entity_id, voter, reason_status, country, created_at) VALUES (?, ?, 'none', ?, datetime('now')) ON CONFLICT(entity_id, voter) DO NOTHING`
      ).bind(id, voter, request.cf?.country || null).run();
      return json({ id, loves: await loveCount(env, id) });
    }

    if (pathname === '/api/love/list' && request.method === 'GET') {
      const kind = url.searchParams.get('kind'), country = clean(url.searchParams.get('country'), 60), region = clean(url.searchParams.get('region'), 80);
      const where = [`e.status = 'live'`], args = [];
      if (kind && LOVE_KINDS.includes(kind)) { where.push('e.kind = ?'); args.push(kind); }
      if (country) { where.push('e.country = ?'); args.push(country); }
      if (region) { where.push('e.region = ?'); args.push(region); }
      const { results } = await env.DB.prepare(
        `SELECT e.id, e.kind, e.name, e.town, e.region, e.country, e.url, COUNT(l.id) AS loves, MIN(e.approved_at) AS since
         FROM love_entities e LEFT JOIN loves l ON l.entity_id = e.id
         WHERE ${where.join(' AND ')} GROUP BY e.id ORDER BY loves DESC, since ASC LIMIT 200`
      ).bind(...args).all();
      const ids = results.map((r) => r.id);
      let reasons = [];
      if (ids.length) {
        reasons = (await env.DB.prepare(
          `SELECT entity_id, reason, by_name FROM loves WHERE reason_status = 'live' AND entity_id IN (${ids.map(() => '?').join(',')}) ORDER BY created_at DESC`
        ).bind(...ids).all()).results;
      }
      const { results: places } = await env.DB.prepare(
        `SELECT country, region, COUNT(*) AS n FROM love_entities WHERE status = 'live' GROUP BY country, region ORDER BY country, region`
      ).all();
      const items = results.map((r) => ({ ...r, reasons: reasons.filter((x) => x.entity_id === r.id).slice(0, 3).map((x) => ({ text: x.reason, by: x.by_name || 'A reader' })) }));
      return json({ items, places }, 200, { 'cache-control': 'public, max-age=30' });
    }

    if (pathname === '/api/vote' && request.method === 'POST') {
      if (!sameOrigin(request)) return json({ error: 'Not allowed.' }, 403);
      const body = await readJson(request);
      const slug = String(body?.slug || '');
      const vote = String(body?.vote || '');
      if (!SLUG.test(slug) || !VOTES.includes(vote)) return json({ error: 'Invalid vote.' }, 400);
      const voter = await hashIp(request, env);
      await env.DB.prepare(
        `INSERT INTO votes (slug, vote, voter, country, created_at) VALUES (?, ?, ?, ?, datetime('now'))
         ON CONFLICT(slug, voter) DO NOTHING`
      ).bind(slug, vote, voter, request.cf?.country || null).run();
      return json(await scores(env, slug));
    }

    if (pathname === '/api/scores' && request.method === 'GET') {
      const slug = url.searchParams.get('slug');
      if (slug && !SLUG.test(slug)) return json({ error: 'Invalid slug.' }, 400);
      return json(await scores(env, slug), 200, { 'cache-control': 'public, max-age=60' });
    }

    if (pathname.startsWith('/api/')) return json({ error: 'Not found.' }, 404);
    return env.ASSETS.fetch(request);
  },
};
