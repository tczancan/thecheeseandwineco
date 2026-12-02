// The Cheese & Wine Co — Worker
// Serves the static site from ASSETS and handles three small APIs backed by D1 (binding DB):
//   POST /api/subscribe  { email, consent, source }
//   POST /api/vote       { slug, vote: 'love' | 'fine' | 'swap' }
//   GET  /api/scores[?slug=]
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

async function readJson(request) {
  if (!(request.headers.get('content-type') || '').includes('application/json')) return null;
  const text = await request.text();
  if (text.length > 2000) return null;
  try { return JSON.parse(text); } catch { return null; }
}

function sameOrigin(request) {
  const origin = request.headers.get('origin');
  if (!origin) return true;
  return new URL(origin).host === new URL(request.url).host;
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
