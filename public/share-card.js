// The Cheese & Wine Co: branded 1080 × 1920 Story card, drawn in the browser.
// TCWCCard.make({ tint, accent, kicker, title, sections: [{ heading, lines: [] }] }) -> Promise<Blob>
// TCWCCard.share(blob, filename, text) -> shares through the Web Share API, or downloads.
(function () {
  var W = 1080, H = 1920, PAD = 96, INK = '#393738';

  function loadImg(src) {
    return new Promise(function (res) {
      var i = new Image(); i.onload = function () { res(i); }; i.onerror = function () { res(null); }; i.src = src;
    });
  }

  function wrap(ctx, text, maxW) {
    var words = String(text).split(/\s+/), lines = [], line = '';
    words.forEach(function (w) {
      var t = line ? line + ' ' + w : w;
      if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t;
    });
    if (line) lines.push(line);
    return lines;
  }

  function spaced(ctx, px) { if ('letterSpacing' in ctx) ctx.letterSpacing = px + 'px'; }

  async function make(o) {
    try {
      await Promise.all([
        document.fonts.load('600 64px Jost'), document.fonts.load('400 40px Jost'), document.fonts.load('italic 400 40px "Playfair Display"'),
      ]);
    } catch (e) {}
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var ctx = c.getContext('2d');
    ctx.fillStyle = o.tint || '#F3DAD4'; ctx.fillRect(0, 0, W, H);

    // Lay out the panel first so everything fits and nothing is cut mid-section.
    var x = PAD + 40, maxW = W - PAD * 2 - 80, blocks = [];
    ctx.font = '400 40px Jost, sans-serif';
    (o.sections || []).forEach(function (s) {
      var lines = [];
      (s.lines || []).forEach(function (line) { lines = lines.concat(wrap(ctx, line, maxW)); });
      blocks.push({ heading: s.heading, lines: lines });
    });
    var blockH = function (b) { return 52 + b.lines.length * 52 + 34; };

    // Logo, top centre (clear of the Story header).
    var logo = await loadImg('/brand/lockup_dark.webp');
    var y = 200;
    if (logo) { var lw = 260, lh = lw * logo.height / logo.width; ctx.drawImage(logo, (W - lw) / 2, y, lw, lh); y += lh + 60; }
    else y += 120;

    // Kicker, shrunk to fit one line.
    ctx.fillStyle = o.accent || '#7B1E34'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    var k = String(o.kicker || '').toUpperCase(), ks = 30;
    do { ctx.font = '600 ' + ks + 'px Jost, sans-serif'; spaced(ctx, ks / 5); ks -= 1; } while (ctx.measureText(k).width > W - PAD * 2 && ks > 18);
    ctx.fillText(k, W / 2, y); y += 66;

    // Title
    spaced(ctx, 0); ctx.fillStyle = INK; ctx.font = '600 68px Jost, sans-serif';
    wrap(ctx, o.title || '', W - PAD * 2).slice(0, 3).forEach(function (l) { ctx.fillText(l, W / 2, y); y += 80; });
    y += 34;

    // Panel, sized to the sections that fit above the footer.
    var maxBottom = H - 340, top = y, h = 50, keep = [];
    blocks.forEach(function (b) {
      while (b.lines.length && top + h + blockH(b) > maxBottom) b.lines.pop();
      if (b.lines.length) { keep.push(b); h += blockH(b); }
    });
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    var panel = new Path2D(); panel.roundRect(PAD - 20, top, W - (PAD - 20) * 2, h, 36);
    ctx.fill(panel);
    y = top + 50; ctx.textAlign = 'left';
    keep.forEach(function (b) {
      ctx.fillStyle = o.accent || '#7B1E34'; ctx.font = '600 26px Jost, sans-serif'; spaced(ctx, 6);
      ctx.fillText(String(b.heading).toUpperCase(), x, y); y += 52; spaced(ctx, 0);
      ctx.fillStyle = INK; ctx.font = '400 40px Jost, sans-serif';
      b.lines.forEach(function (l) { ctx.fillText(l, x, y); y += 52; });
      y += 34;
    });

    // Footer
    ctx.textAlign = 'center'; ctx.fillStyle = INK;
    ctx.font = 'italic 400 40px "Playfair Display", serif';
    ctx.fillText(o.footer || 'Build yours at', W / 2, H - 290);
    ctx.font = '600 40px Jost, sans-serif';
    ctx.fillText(location.host.replace(/^www\./, ''), W / 2, H - 236);
    ctx.font = '400 24px Jost, sans-serif'; spaced(ctx, 3);
    ctx.fillText('FOR ADULTS OF LEGAL DRINKING AGE · ENJOY RESPONSIBLY', W / 2, H - 170);
    spaced(ctx, 0);

    return new Promise(function (res) { c.toBlob(res, 'image/png'); });
  }

  async function share(blob, filename, text) {
    var file = new File([blob], filename, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], text: text }); return 'shared'; }
      catch (e) { if (e && e.name === 'AbortError') return 'cancelled'; }
    }
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    return 'downloaded';
  }

  window.TCWCCard = { make: make, share: share };
})();
