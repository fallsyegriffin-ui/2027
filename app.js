/* Builds the whole site from data.js. You shouldn't need to edit this file. */
(function () {
  const D = window.SITE || {};
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const HEART_PATH = 'M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.6h2c.7-1.4 2.2-2.6 4.3-2.6 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z';
  const HEART = (c) => `<svg class="${c || ''}" viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART_PATH}"/></svg>`;
  const PIN = '<svg class="pin" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
  const BOW = '<svg class="bow" viewBox="0 0 64 48" aria-hidden="true"><path d="M32 22C22 8 6 4 4 14s10 18 28 10z" fill="#f2b8c6" stroke="#c97a8c" stroke-width="2"/><path d="M32 22c10-14 26-18 28-8s-10 18-28 10z" fill="#f2b8c6" stroke="#c97a8c" stroke-width="2"/><path d="M30 24l-12 22 7-2 4 4 3-22zM34 24l12 22-7-2-4 4-3-22z" fill="#eaa3b5" stroke="#c97a8c" stroke-width="2"/><ellipse cx="32" cy="23" rx="6" ry="5" fill="#e48fa5" stroke="#c97a8c" stroke-width="2"/></svg>';
  const ROSE_OLD = '<svg class="rose" viewBox="0 0 48 64" aria-hidden="true"><path d="M24 30C24 44 22 52 20 62" stroke="#5f7d4a" stroke-width="3" fill="none"/><path d="M22 46c-10-6-16-2-18 2 8 2 14 2 18-2zM23 40c8-8 16-6 18-2-8 4-14 4-18 2z" fill="#7a9a5c"/><circle cx="24" cy="18" r="13" fill="#e9a3b3"/><path d="M24 8c-6 2-8 8-4 12s10 2 10-4-6-6-8-2" stroke="#c46a82" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M12 20c2 8 8 11 14 10" stroke="#c46a82" stroke-width="2" fill="none"/></svg>';
  const ROSE = window.lilySticker || ROSE_OLD;
  const NUM = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  const label = (i) => 'Chapter ' + (NUM[i] || i + 1);
  const chapters = Array.isArray(D.chapters) ? D.chapters : [];
  chapters.forEach((c) => { c.photos = (c.photos || []).filter((p) => p && p.src); });
  const toon = (scene, cls) => `<span class="toon ${cls || ''}"><svg viewBox="0 0 600 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${window.sceneSVG ? window.sceneSVG(scene) : ''}</svg></span>`;
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  /* ---------------- intro film: one continuous take with soft dissolves ---------------- */
  const intro = $('intro'), layers = [$('layA'), $('layB')];
  const shots = (D.intro && D.intro.length ? D.intro : [{ scene: 'title', small: '', big: D.title || '' }]);
  let shot = -1, front = 0, timer = null, capTimer = null;
  const CINE = { drones: 7000, room: 6200, booth: 6400, bday: 5600, school: 5400, house: 5600 };
  const holdFor = (s) => CINE[s.scene] || 5200;
  function setCaption(s) {
    const cap = $('icap'); cap.classList.add('out'); clearTimeout(capTimer);
    const ep = CINE[s.scene] ? shots.slice(0, shot + 1).filter((x) => CINE[x.scene]).length : 0;
    capTimer = setTimeout(() => { $('ismall').textContent = (ep ? 'Episode ' + ep + (s.small ? ' · ' : '') : '') + (s.small || ''); $('ibig').textContent = s.big || ''; cap.classList.remove('out'); }, shot === 0 ? 2200 : CINE[s.scene] ? 900 : 650);
  }
  const allPhotos = chapters.flatMap((c) => c.photos.map((p) => p.src)).concat(D.gallery || []);
  function show(i) {
    shot = i; clearTimeout(timer);
    if (i === 0 && window.Galaxy) window.Galaxy.start(intro, allPhotos);
    const s = shots[i], last = i === shots.length - 1;
    const inc = layers[1 - front], out = layers[front];
    const cine = !!CINE[s.scene];
    if (cine && !intro.classList.contains('cine')) intro.classList.add('cine');
    if (!cine) intro.classList.remove('cine');
    if (cine && i > 0) { const st = $('streak'); st.classList.remove('go'); void st.offsetWidth; st.classList.add('go'); }
    inc.classList.remove('on', 'play'); inc.innerHTML = window.sceneSVG(s.scene, cine);
    inc.style.zIndex = 1; out.style.zIndex = 0;
    void inc.getBoundingClientRect();
    inc.classList.add('on', 'play');
    front = 1 - front;
    setTimeout(() => { if (layers[1 - front] === out) { out.classList.remove('on', 'play'); out.innerHTML = ''; } }, 1700);
    setCaption(s);
    intro.classList.toggle('last', last);
    $('iopen').hidden = true;
    if (last) { if (window.Galaxy) window.Galaxy.heart(); timer = setTimeout(() => { $('iopen').hidden = false; }, 2400); }
    else timer = setTimeout(() => show(i + 1), holdFor(s) + (i === 0 ? 1800 : 0));
  }
  function closeIntro() {
    clearTimeout(timer); intro.classList.add('gone'); document.body.classList.remove('intro-on');
    setTimeout(() => { if (intro.classList.contains('gone')) { layers.forEach((l) => { l.innerHTML = ''; l.classList.remove('on', 'play'); }); if (window.Galaxy) window.Galaxy.stop(); } }, 1300);
  }
  function playIntro() {
    const pt = $('portal'); pt.style.animation = 'none'; void pt.offsetWidth; pt.style.animation = '';
    intro.classList.remove('gone', 'cine'); document.body.classList.add('intro-on'); show(0);
  }
  $('iskip').addEventListener('click', closeIntro);
  $('iopen').addEventListener('click', closeIntro);
  document.addEventListener('keydown', (e) => {
    if (intro.classList.contains('gone')) return;
    if (e.key === 'Escape') closeIntro();
  });

  /* ---------------- site ---------------- */
  function floaters() {
    let h = '', s = 7;
    for (let i = 0; i < 14; i++) { s = s * 16807 % 2147483647; const r = s / 2147483647; const sz = 14 + Math.round(r * 22); h += `<svg viewBox="0 0 24 24" style="left:${((i * 7.3 + r * 5) % 100).toFixed(1)}%;width:${sz}px;height:${sz}px;animation-duration:${16 + Math.round(r * 14)}s;animation-delay:-${Math.round(r * 20 + i * 1.3)}s"><path d="${HEART_PATH}"/></svg>`; }
    return `<div class="float" aria-hidden="true">${h}</div>`;
  }
  function daysTogether() {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(D.metDate || ''); if (!m) return null;
    const start = new Date(+m[1], +m[2] - 1, +m[3]); const now = new Date(); const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.max(0, Math.round((today - start) / 864e5));
  }
  function hero() {
    const her = D.her || '', me = D.me || '';
    return `<header class="band hero polka"><div class="forher script rv">for ${esc(her)}</div>
      <h1 class="rv" style="--d:1">${esc(her)} <span class="script">&amp;</span> ${esc(me || 'me')}</h1>
      <p class="rv" style="--d:2">${esc(D.subtitle || '')}</p>
      <div class="heroart rv" style="--d:3">${BOW}${toon('title')}<div class="xo">xoxo</div>${ROSE}</div>
      <div class="heroacts rv" style="--d:4"><button type="button" class="primary" data-replay>Watch our film again</button><a class="btn" href="#recap">Our 2026 Wrapped ↓</a></div></header>`;
  }
  function ticker(words, pink) {
    const one = words.map((w) => `<span>${esc(w)}</span><i>${pink ? '✦' : '♥'}</i>`).join('');
    return `<div class="ticker ${pink ? 'pink' : ''}" aria-hidden="true"><div class="run">${one}${one}${one}${one}</div></div>`;
  }
  /* ---------------- Wrapped-style recap ---------------- */
  const spotifyId = (u) => (/track[/:]([A-Za-z0-9]{10,})/.exec(u || '') || [])[1];
  function playBtn(s) {
    const id = spotifyId(s.spotify);
    if (id) return `<iframe class="sp" src="https://open.spotify.com/embed/track/${id}?utm_source=generator&theme=0" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" title="${esc(s.title)} on Spotify"></iframe>`;
    const href = s.spotify && /^https:\/\//.test(s.spotify) ? s.spotify : 'https://open.spotify.com/search/' + encodeURIComponent((s.title || '') + ' ' + (s.artist || ''));
    return `<a class="btn spbtn" href="${esc(href)}" target="_blank" rel="noopener">▶ Play on Spotify</a>`;
  }
  function playlistBlock() {
    const P = D.playlist; if (!P || !P.url) return '';
    const id = (/playlist[/:]([A-Za-z0-9]{10,})/.exec(P.url) || [])[1];
    return `<div class="plist rv"><p class="kick">${esc(P.name || 'our playlist')}${P.count ? ` · ${P.count} songs` : ''}</p>
      ${id ? `<iframe class="sp tall" src="https://open.spotify.com/embed/playlist/${id}?utm_source=generator&theme=0" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" title="${esc(P.name || 'Playlist')} on Spotify"></iframe>` : ''}
      <a class="btn spbtn" href="${esc(P.url)}" target="_blank" rel="noopener">Open the whole playlist</a></div>`;
  }
  function wrapped(galleryCount) {
    const Wd = D.wrapped || {}, days = daysTogether();
    const photos = chapters.reduce((a, c) => a + c.photos.length, 0) + galleryCount;
    const songs = D.songs || [], top = songs[0], rest = songs.slice(1);
    const names = [D.her, D.me].filter(Boolean).join(' & ');
    const first = chapters[0] || {};
    const cities = Wd.cities || [];
    const nums = [{ n: photos, label: 'photos of us', id: 'photocount' }, { n: chapters.length, label: 'chapters so far' }].concat(D.playlist && D.playlist.count ? [{ n: D.playlist.count, label: 'songs on your playlist' }] : [], Wd.numbers || []);
    const tm = Wd.topMoment;
    return `
    <section class="wr w1" id="recap"><span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span>
      <span class="spark" style="left:12%;top:18%">✦</span><span class="spark" style="right:14%;top:30%;animation-delay:-1s">✦</span><span class="spark" style="left:20%;bottom:16%;animation-delay:-2s">✦</span>
      <div class="wrin"><p class="kick rv">${esc(names)}</p><h2 class="mega rv" style="--d:1"><span class="script">our</span>2026 Wrapped</h2>
      <p class="lede rv" style="--d:2">Three months. ${chapters.length} chapters. Way too many photos. Let's look back.</p></div></section>
    ${days !== null ? `<section class="wr w2 polka"><span class="ring r1"></span><span class="ring r2"></span>
      <div class="wrin"><p class="kick rv">It all started on</p><h3 class="huge rv" style="--d:1">${esc(first.when || 'the day we met')}</h3>
      <p class="lede rv" style="--d:2">${esc(first.place ? 'At ' + first.place + ', under the drones.' : '')} That was</p>
      <div class="num rv" style="--d:3" data-count="${days}">${days}</div><p class="lede rv" style="--d:4">days ago. And counting.</p></div></section>` : ''}
    ${cities.length ? `<section class="wr w3">
      <div class="wrin"><div class="card3 rv"><p class="kick">Our top cities</p><ol class="rank">${cities.map((c, i) => `<li class="rv" style="--d:${i + 1}"><b>${i + 1}</b><div><h4>${esc(c.name)}</h4><span>${esc(c.note || '')}</span><i style="--w:${Math.max(40, 100 - i * 22)}%"></i></div></li>`).join('')}</ol></div></div></section>` : ''}
    ${top ? `<section class="wr w4" id="songs"><div class="awn"></div>
      <div class="wrin"><p class="kick rv">Our #1 song</p><div class="bigvinyl rv" style="--d:1"><i></i></div>
      <h3 class="huge rv" style="--d:2">${esc(top.title)}</h3><p class="lede rv" style="--d:3">${esc(top.artist)}</p><div class="rv" style="--d:4">${playBtn(top)}</div>
      ${rest.length ? `<p class="kick rv more">More of our songs</p>` : ''}
      ${rest.map((s, k) => `<div class="also rv" style="--d:${Math.min(5 + k, 9)}"><span class="rk">#${k + 2}</span><div><b>${esc(s.title)}</b><span>${esc(s.artist)}</span></div>${playBtn(s)}</div>`).join('')}
      ${playlistBlock()}</div></section>` : ''}
    <section class="wr w5">
      <div class="wrin"><p class="kick rv">By the numbers</p><div class="tiles">${nums.map((x, i) => `<div class="tile rv" style="--d:${i + 1}"><b ${x.id ? `id="${x.id}"` : ''} data-count="${x.n}">${x.n}</b><span>${esc(x.label)}</span></div>`).join('')}</div></div></section>
    ${tm && tm.src ? `<section class="wr w6"><span class="blob b4"></span>
      <div class="wrin two"><div><p class="kick rv">The moment that started it all</p><h3 class="huge rv" style="--d:1">${esc(tm.title || '')}</h3><p class="lede rv" style="--d:2">${esc(tm.note || '')}</p></div>
      <figure class="tmpic rv" style="--d:3">${BOW}<img src="${esc(tm.src)}" alt="${esc(tm.title || '')}" loading="lazy"><figcaption>${esc(tm.caption || 'the start of us')}</figcaption></figure></div></section>` : ''}`;
  }
  const coverOf = (c) => c.photos.find((p) => c.cover && p.src === c.cover) || c.photos[0];
  function stopView(c, i, newest, order) {
    const cv = coverOf(c), n = c.photos.length;
    return `<div class="st rv" style="--d:${Math.min(order, 8)}"><button type="button" class="card" data-open="${i}" aria-label="Open ${esc(c.title)}">
      <span class="sheet s2"></span><span class="sheet s1"></span>
      <span class="face">${BOW}${cv ? `<img src="${esc(cv.src)}" alt="" loading="lazy">` : toon(c.scene)}${n ? `<span class="count">${plural(n, 'photo')}</span>` : ''}<span class="ctitle">${esc(c.title)}</span></span></button>
      <div class="tickrow"><div class="tick">${HEART()}<span>${i + 1}</span></div></div>
      <div class="cap"><div class="when">${esc(c.when || label(i))}</div>${c.place ? `<div class="meta">${PIN}${esc(c.place)}</div>` : ''}${newest ? '<span class="new">Newest</span>' : ''}</div></div>`;
  }
  function story() {
    const n = chapters.length, order = chapters.map((c, i) => [c, i]).reverse();
    return `<main class="band story" id="story"><div class="wrap"><div class="tlhead"><div class="rv"><h2 class="sec"><span class="script">From</span> our story</h2><p class="tip">Newest first. Tap a chapter to open it.</p></div>
      <div class="tlnav"><button type="button" data-tl="-1" aria-label="Scroll back">←</button><button type="button" data-tl="1" aria-label="Scroll forward">→</button></div></div>
      <div class="track" id="track" tabindex="0" aria-label="Timeline"><div class="rail">
      ${order.map(([c, i], k) => stopView(c, i, k === 0 && n > 1, k + 1)).join('')}
      </div></div></div></main>`;
  }
  let gal = [];
  function galleryHTML() {
    if (!gal.length) return '<p class="galempty">Photos coming soon.</p>';
    let s = 5;
    return `<div class="gal">${gal.map((src, k) => { s = s * 16807 % 2147483647; const r = ((s / 2147483647) * 5 - 2.5).toFixed(1); return `<button type="button" class="gp rv" data-gal="${k}" style="--r:${r}deg;--d:${k % 6}" aria-label="Photo ${k + 1}"><img src="${esc(src)}" alt="" loading="lazy"><span class="xo">xoxo</span></button>`; }).join('')}</div>`;
  }
  function gallery() {
    return `<section class="band photos torn" id="photos"><div class="wrap"><h2 class="sec rv"><span class="script">Us,</span> together</h2><p class="sub rv" style="--d:1">A pile of my favourite photos of us.</p><div id="galbox">${galleryHTML()}</div></div></section>`;
  }
  function letter() {
    const L = D.letter; if (!L || !L.body) return '';
    const paras = String(L.body).split(/\n\s*\n/).map((p) => `<p>${esc(p.trim())}</p>`).join('');
    return `<section class="band letter torn" id="letter"><div class="wrap"><h2 class="sec rv"><span class="script">A letter</span> for you</h2><p class="sub rv" style="--d:1">Tap the envelope to open it.</p>
      <div class="env rv" style="--d:2" id="env"><button type="button" class="envbtn" id="envbtn" aria-controls="note" aria-expanded="false" aria-label="Open the letter">
        <span class="eback"></span><span class="paper"></span><span class="efront"></span><span class="flap"></span>${HEART('seal')}<span class="eto">to ${esc(L.to || D.her || 'you')}</span></button>${BOW}</div>
      <article class="note" id="note" hidden>${BOW}<div class="dear">${esc(L.to || D.her || '')},</div>${paras}<div class="from">${esc(L.from || '')}</div>${ROSE}</article></div></section>`;
  }
  function bingo() {
    const items = (D.bingo || []).slice(0, 24); if (items.length < 24) return '';
    let done = {}; try { done = JSON.parse(localStorage.getItem('bingo2027') || '{}') || {}; } catch (e) { done = {}; }
    const cells = items.slice(0, 12).map((t, i) => [t, i]).concat([[null, -1]], items.slice(12).map((t, i) => [t, i + 12]));
    return `<section class="band bingo torn" id="bingo"><div class="wrap"><div class="bhead"><h2 class="bt rv">BINGO</h2><div class="by rv" style="--d:1"><span class="script">for us, in</span><b>2027</b></div></div>
      <div class="bgrid rv" style="--d:2">${cells.map(([t, i]) => t === null ? `<div class="cell free">us ♥</div>` : `<button type="button" class="cell ${done[i] ? 'done' : ''}" data-cell="${i}" aria-pressed="${done[i] ? 'true' : 'false'}">${HEART('stamp')}<span>${esc(t)}</span></button>`).join('')}</div>
      <p class="bnote">Tap a square when we've done it. Five in a row and you pick our next date.</p></div></section>`;
  }
  function ending() {
    const her = D.her || '', me = D.me || '';
    return `<section class="band end"><div class="wrap"><h2 class="rv"><span class="script">Happy New Year,</span>${esc(her || 'love')}</h2>
      <p class="rv" style="--d:1">${esc(D.closing || '')}</p>
      <div class="heroacts rv" style="--d:2"><button type="button" class="primary" data-replay>Watch our film again</button></div></div></section>
      <div class="lace top"></div>
      <footer><div class="sig">${BOW}<span class="script">${esc(her)} &amp; ${esc(me || 'me')}</span>${BOW}</div><small>MADE WITH LOVE${me ? ' BY ' + esc(me.toUpperCase()) : ''} · 2026</small></footer>
      <div class="lace"></div>`;
  }
  /* ---------------- scroll animations ---------------- */
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function countUp(el) {
    const to = +el.dataset.count; if (!isFinite(to) || calm) { el.textContent = to; return; }
    const t0 = performance.now(), dur = Math.min(1800, 700 + to * 8);
    const step = (now) => { const k = Math.min(1, (now - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    el.textContent = 0; requestAnimationFrame(step);
  }
  let io = null;
  function reveal() {
    const items = site.querySelectorAll('.rv, .wr');
    if (!('IntersectionObserver' in window) || calm) { items.forEach((el) => el.classList.add('in')); return; }
    document.documentElement.classList.add('anim');
    if (io) io.disconnect();
    io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in'); io.unobserve(en.target);
      if (en.target.dataset.count) countUp(en.target);
      en.target.querySelectorAll?.('[data-count]').forEach((n) => { if (n.closest('.rv') === n.closest('.rv.in') || !n.closest('.rv')) countUp(n); });
    }), { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => io.observe(el));
  }
  const site = $('site');
  function render() {
    const tk = [D.her + ' & ' + (D.me || 'me'), 'our first three months', 'Waterloo', 'London, Ontario', '2026 Wrapped', 'happy new year'];
    site.innerHTML = floaters() + hero() + ticker(tk) + wrapped(gal.length) + ticker(tk, true) + story() + gallery() + bingo() + letter() + ending();
    reveal();
  }

  /* ---------------- album ---------------- */
  const album = $('album');
  let openCh = null;
  function albumHTML(i) {
    const c = chapters[i], n = chapters.length, cv = coverOf(c), np = c.photos.length;
    return `<div class="abar"><span class="when">Ch. ${i + 1}</span>
      <button type="button" data-anav="${i + 1}" ${i < n - 1 ? '' : 'disabled'}>‹ Newer</button>
      <button type="button" data-anav="${i - 1}" ${i ? '' : 'disabled'}>Older ›</button>
      <button type="button" class="primary" data-aclose>Close</button></div>
      <div class="tpage">${cv
        ? `<figure class="tcover pic" data-k="${c.photos.indexOf(cv)}" tabindex="0">${BOW}<img src="${esc(cv.src)}" alt="${esc(cv.caption || c.title)}"><figcaption>${esc(cv.caption)}</figcaption></figure>`
        : `<figure class="tcover">${BOW}${toon(c.scene)}<figcaption>${esc(c.place || '')}</figcaption></figure>`}
      <div class="ttext"><div class="when">${label(i)}</div><h2>${esc(c.title)}</h2>
      ${(c.when || c.place) ? `<div class="meta">${c.when ? `<span>${esc(c.when)}</span>` : ''}${c.place ? `<span>${PIN}${esc(c.place)}</span>` : ''}</div>` : ''}
      ${c.text ? `<p>${esc(c.text)}</p>` : ''}${np ? `<span class="tcount">${plural(np, 'photo')}</span>` : ''}</div></div>
      ${np ? `<div class="ahd"><h3>All the photos</h3><span>Tap one to see it big</span></div><div class="thumbs2">${c.photos.map((p, k) => `<button type="button" class="th" style="--i:${k}" data-k="${k}" aria-label="${esc(p.caption || 'Photo ' + (k + 1))}"><img src="${esc(p.src)}" alt="" loading="lazy"></button>`).join('')}</div>` : '<p class="aempty">Photos from this one are coming soon.</p>'}`;
  }
  function openAlbum(i) {
    if (!chapters[i]) return;
    openCh = i; album.innerHTML = albumHTML(i); album.classList.add('on'); album.scrollTop = 0; document.body.classList.add('locked');
    album.querySelector('[data-aclose]').focus();
  }
  function closeAlbum() {
    if (!album.classList.contains('on')) return;
    album.classList.remove('on'); album.innerHTML = ''; document.body.classList.remove('locked');
    const i = openCh; openCh = null; document.querySelector(`[data-open="${i}"]`)?.focus({ preventScroll: true });
  }
  album.addEventListener('click', (e) => {
    const nav = e.target.closest('[data-anav]'); if (nav) { openAlbum(+nav.dataset.anav); return; }
    if (e.target.closest('[data-aclose]')) { closeAlbum(); return; }
    const t = e.target.closest('[data-k]');
    if (t && openCh !== null) { const c = chapters[openCh]; openLb(c.photos.map((p) => ({ src: p.src, cap: p.caption, place: p.place || c.place })), +t.dataset.k); }
  });
  album.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.tcover.pic')) { e.preventDefault(); e.target.click(); } });

  /* ---------------- lightbox ---------------- */
  const lb = $('lb');
  let lbList = [], lbIdx = 0;
  function showLb() {
    const d = lbList[lbIdx]; if (!d) return;
    $('lbi').src = d.src; const cap = $('lbc'); cap.textContent = d.cap || '';
    if (d.place) { const sm = document.createElement('small'); sm.textContent = d.place; cap.appendChild(sm); }
  }
  function openLb(list, idx) {
    lbList = list; lbIdx = idx || 0; showLb();
    lb.querySelectorAll('[data-lbnav]').forEach((x) => { x.hidden = lbList.length < 2; });
    lb.classList.add('on'); $('lbx').focus();
  }
  const stepLb = (d) => { if (lbList.length < 2) return; lbIdx = (lbIdx + d + lbList.length) % lbList.length; showLb(); };
  lb.addEventListener('click', (e) => {
    const nv = e.target.closest('[data-lbnav]'); if (nv) { stepLb(+nv.dataset.lbnav); return; }
    if (e.target.id === 'lbi') return;
    lb.classList.remove('on');
  });
  let tx = null;
  lb.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => { if (tx === null) return; const dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 50) stepLb(dx < 0 ? 1 : -1); }, { passive: true });
  document.addEventListener('keydown', (e) => {
    if (lb.classList.contains('on')) {
      if (e.key === 'Escape') lb.classList.remove('on');
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') stepLb(e.key === 'ArrowLeft' ? -1 : 1);
      return;
    }
    if (album.classList.contains('on') && e.key === 'Escape') closeAlbum();
    if (e.target.id === 'track' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); document.querySelector(`[data-tl="${e.key === 'ArrowLeft' ? -1 : 1}"]`)?.click(); }
  });

  /* ---------------- clicks on the page ---------------- */
  site.addEventListener('click', (e) => {
    if (e.target.closest('[data-replay]')) { playIntro(); return; }
    const cell = e.target.closest('[data-cell]');
    if (cell) {
      cell.classList.toggle('done'); cell.setAttribute('aria-pressed', cell.classList.contains('done'));
      const done = {}; site.querySelectorAll('.cell.done').forEach((c) => { done[c.dataset.cell] = 1; });
      try { localStorage.setItem('bingo2027', JSON.stringify(done)); } catch (err) { /* fine without saving */ }
      return;
    }
    if (e.target.closest('#envbtn')) {
      const env = $('env'); if (env.classList.contains('open')) return;
      env.classList.add('open'); $('envbtn').setAttribute('aria-expanded', 'true');
      setTimeout(() => { env.classList.add('gone'); $('note').hidden = false; $('note').scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 1400);
      return;
    }
    const op = e.target.closest('[data-open]'); if (op) { openAlbum(+op.dataset.open); return; }
    const tl = e.target.closest('[data-tl]'); if (tl) { const tr = $('track'); const w = tr.querySelector('.st')?.offsetWidth || 190; tr.scrollBy({ left: +tl.dataset.tl * (w + 24), behavior: 'smooth' }); return; }
    const g = e.target.closest('[data-gal]'); if (g) { openLb(gal.map((src) => ({ src })), +g.dataset.gal); }
  });

  /* ---------------- gallery: listed photos + anything in photos/gallery on GitHub ---------------- */
  gal = (D.gallery || []).filter(Boolean);
  async function autoGallery() {
    if (!D.autoGallery) return;
    let user = D.githubUser, repo = D.githubRepo;
    const h = location.hostname;
    if (!user && /\.github\.io$/.test(h)) {
      user = h.split('.')[0];
      const seg = location.pathname.split('/').filter(Boolean)[0];
      repo = seg && !/\.html?$/.test(seg) ? seg : h;
    }
    if (!user || !repo) return;
    try {
      const r = await fetch(`https://api.github.com/repos/${user}/${repo}/contents/photos/gallery`);
      if (!r.ok) return;
      const files = await r.json();
      const found = files.filter((f) => f.type === 'file' && /\.(jpe?g|png|gif|webp)$/i.test(f.name)).map((f) => 'photos/gallery/' + f.name).reverse();
      const have = new Set(gal);
      const extra = found.filter((s) => !have.has(s));
      if (!extra.length) return;
      gal = extra.concat(gal);
      $('galbox').innerHTML = galleryHTML(); reveal();
      const pc = $('photocount'); if (pc) pc.textContent = chapters.reduce((a, c) => a + c.photos.length, 0) + gal.length;
    } catch (err) { /* offline or rate limited: keep the listed photos */ }
  }

  render();
  autoGallery();
  /* ---------------- lily opening: a bouquet held up, then pushed into the camera ---------------- */
  const lilyEl = $('lily');
  let lilyGone = false, lilyTimer = null;
  function goLily() {
    if (lilyGone) return; lilyGone = true; clearTimeout(lilyTimer);
    lilyEl.classList.add('push');
    setTimeout(() => { show(0); lilyEl.classList.add('gone'); }, 1700);
    setTimeout(() => { lilyEl.hidden = true; $('lsvg').innerHTML = ''; $('lburst').innerHTML = ''; }, 2800);
  }
  lilyEl.addEventListener('click', goLily);
  document.addEventListener('keydown', (e) => { if (!lilyGone && (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape')) { e.preventDefault(); goLily(); } });
  if (new URLSearchParams(location.search).has('nointro')) { lilyGone = true; lilyEl.hidden = true; closeIntro(); }
  else {
    $('lsvg').innerHTML = window.lilyBouquet ? window.lilyBouquet() : '';
    $('lburst').innerHTML = window.lilyPetals ? window.lilyPetals(70) : '';
    lilyTimer = setTimeout(goLily, 8500);
  }
})();
