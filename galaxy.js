/* A spinning galaxy of stars with your photos orbiting in its arms.
   It plays behind the intro film, and gathers into a heart at the end. */
(function () {
  let root, back, front, cb, cf, W = 0, H = 0, dpr = 1, raf = 0, t0 = 0, heartAt = 0, running = false;
  let stars = [], pics = [];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COLORS = ['#fff4f8', '#ffc2d8', '#ff8fb8', '#d9c9ff', '#b3a0ff', '#a8d8ff'];

  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = root.clientWidth; H = root.clientHeight;
    [back, front].forEach((c) => { c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); });
    cb.setTransform(dpr, 0, 0, dpr, 0, 0); cf.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function build() {
    stars = [];
    const n = W * H > 600000 ? 2800 : 1900;
    for (let i = 0; i < n; i++) {
      const arm = i % 3, u = Math.random();
      const r = Math.pow(u, 0.62);
      const spread = (Math.random() - 0.5) * (0.55 * (1 - r) + 0.22);
      const th = arm * 2.0944 + r * 5.4 + spread;
      const rr = r + (Math.random() - 0.5) * 0.05;
      const y = (Math.random() - 0.5) * 0.09 * (1 - r * 0.7);
      const ci = r < 0.12 ? 0 : r < 0.3 ? 1 : r < 0.5 ? 2 : r < 0.7 ? 3 : r < 0.88 ? 4 : 5;
      const ht = Math.random() * Math.PI * 2, hs = 0.82 + Math.random() * 0.2;
      stars.push({
        th, rr, y, r, c: COLORS[ci], s: 0.6 + Math.random() * 1.5, tw: Math.random() * 6.28,
        hx: 16 * Math.pow(Math.sin(ht), 3) / 16 * hs,
        hy: -(13 * Math.cos(ht) - 5 * Math.cos(2 * ht) - 2 * Math.cos(3 * ht) - Math.cos(4 * ht)) / 16 * hs
      });
    }
    // a soft field of far stars that doesn't spin
    for (let i = 0; i < 260; i++) stars.push({ far: 1, x: Math.random(), yy: Math.random(), s: 0.4 + Math.random() * 1.1, tw: Math.random() * 6.28, c: '#ffffff' });
  }
  function loadPics(list) {
    pics = list.slice(0, 18).map((src, i) => {
      const img = new Image(); const p = { img, ok: false, arm: i % 3, r: 0.5 + ((i * 0.618) % 1) * 0.5, rot: (Math.random() - 0.5) * 0.3 };
      p.th = p.arm * 2.0944 + p.r * 5.4 + (Math.random() - 0.5) * 0.4;
      img.onload = () => { p.ok = true; }; img.src = src; return p;
    });
  }
  const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3));

  function frame(now) {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    const t = (now - t0) / 1000;
    const cx = W / 2, cy = H * 0.42;
    const zoom = reduce ? 1 : ease(t / 2.8);
    const R = Math.min(W, H) * 0.78 * (0.3 + 0.7 * zoom);
    const hp = heartAt ? ease((now - heartAt) / 2200) : 0;
    const portal = Math.min(W * 0.78, (H - 260) * 0.857, 430);
    const Rh = Math.min(portal * 0.98, W * 0.47);
    const tilt = 1.08, ct = Math.cos(tilt), st = Math.sin(tilt);
    const spin = reduce ? 0.04 : 0.17;

    cb.globalCompositeOperation = 'source-over';
    cb.clearRect(0, 0, W, H); cf.clearRect(0, 0, W, H);
    const g = cb.createRadialGradient(cx, cy, 0, cx, cy, R * 0.55);
    g.addColorStop(0, `rgba(255,214,232,${0.55 * (1 - hp * 0.5)})`); g.addColorStop(0.35, 'rgba(201,160,255,.22)'); g.addColorStop(1, 'rgba(40,20,80,0)');
    cb.fillStyle = g; cb.fillRect(0, 0, W, H);

    cb.globalCompositeOperation = 'lighter';
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const a = 0.55 + 0.45 * Math.sin(t * 2 + s.tw);
      if (s.far) { cb.globalAlpha = 0.35 * a; cb.fillStyle = s.c; cb.fillRect(s.x * W, s.yy * H, s.s, s.s); continue; }
      const ang = s.th + t * spin * (1.5 - s.r);
      const x = s.rr * Math.cos(ang), z = s.rr * Math.sin(ang);
      const y2 = s.y * ct - z * st, z2 = s.y * st + z * ct;
      const p = 1 / (1 + z2 * 0.5);
      let sx = cx + x * R * p, sy = cy + y2 * R * p;
      if (hp) { sx += (cx + s.hx * Rh - sx) * hp; sy += (cy + 10 + s.hy * Rh - sy) * hp; }
      const sz = s.s * p * (1 + hp * 0.4);
      cb.globalAlpha = Math.min(1, (0.35 + 0.65 * a) * (0.6 + 0.4 * p));
      cb.fillStyle = s.c; cb.fillRect(sx - sz / 2, sy - sz / 2, sz, sz);
    }
    cb.globalAlpha = 1; cb.globalCompositeOperation = 'source-over';

    // photos riding the arms, nearest drawn last
    const vis = [];
    for (const ph of pics) {
      if (!ph.ok) continue;
      const ang = ph.th + t * spin * 0.8 * (1.5 - ph.r);
      const x = ph.r * Math.cos(ang), z = ph.r * Math.sin(ang);
      const y2 = -z * st, z2 = z * ct;
      const p = 1 / (1 + z2 * 0.5);
      vis.push({ ph, x: cx + x * R * p * 1.05, y: cy + y2 * R * p * 1.05, p, z2 });
    }
    vis.sort((a, b) => b.z2 - a.z2);
    const fade = (1 - hp) * zoom;
    for (const v of vis) {
      const ctx = v.z2 < -0.15 ? cf : cb;
      const s = Math.min(W, H) * 0.12 * v.p;
      const low = Math.max(0, Math.min(1, (H - 170 - v.y) / 110));
      if (low <= 0) continue;
      ctx.save(); ctx.globalAlpha = fade * low * Math.min(1, 0.45 + 0.55 * v.p);
      ctx.translate(v.x, v.y); ctx.rotate(v.ph.rot + Math.sin(t * 0.7 + v.ph.r * 9) * 0.06);
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(-s / 2 + 3, -s / 2 + 4, s, s * 1.18);
      ctx.fillStyle = '#fff'; ctx.fillRect(-s / 2, -s / 2, s, s * 1.18);
      const im = v.ph.img, m = Math.min(im.naturalWidth, im.naturalHeight), pad = s * 0.07;
      ctx.drawImage(im, (im.naturalWidth - m) / 2, (im.naturalHeight - m) / 2, m, m, -s / 2 + pad, -s / 2 + pad, s - pad * 2, s - pad * 2);
      ctx.restore();
    }
  }

  window.Galaxy = {
    start(el, photos) {
      root = el; back = el.querySelector('#gxB'); front = el.querySelector('#gxF');
      if (!back || !front) return;
      cb = back.getContext('2d'); cf = front.getContext('2d');
      size(); build(); if (!pics.length) loadPics(photos || []);
      heartAt = 0; t0 = performance.now();
      if (!running) { running = true; raf = requestAnimationFrame(frame); }
    },
    heart() { heartAt = performance.now(); },
    stop() { running = false; cancelAnimationFrame(raf); },
    resize() { if (root) { size(); } }
  };
  window.addEventListener('resize', () => window.Galaxy.resize());
})();
