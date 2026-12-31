/* Cartoon scenes for the intro film and the chapter covers.
   Every scene draws into a 600 x 700 box. Backgrounds spill past the edges on purpose.
   Characters have separate arms, legs, head, eyes and mouth so they can act things out. */
(function () {
  let U = 0;
  const SK = '#f8d6c0', HB = '#241619', HG = '#33201d', INK = '#3a1f2b';
  const HEART = 'M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.6h2c.7-1.4 2.2-2.6 4.3-2.6 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z';
  const heart = (x, y, s, fill, cls, style) =>
    `<g transform="translate(${x},${y}) scale(${s}) translate(-12,-12)"><path class="${cls || ''}" style="${style || ''}" d="${HEART}" fill="${fill}"/></g>`;
  const d = (t) => `animation-delay:${t}s`;
  let seed = 11;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;

  function sky(top, bot, ground, gy) {
    const id = 'sk' + (++U);
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs>
      <rect x="-1400" y="-1400" width="3400" height="${1400 + gy}" fill="url(#${id})"/>
      <rect x="-1400" y="${gy}" width="3400" height="2000" fill="${ground}"/>`;
  }

  /* ---------- faces ---------- */
  function eyes(o, lash) {
    let e;
    if (o.closed) e = `<path d="M-18 6q5 4 10 0M8 6q5 4 10 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    else if (o.wink) e = `<ellipse cx="-13" cy="6" rx="4.2" ry="5.2" fill="${INK}"/><circle cx="-11.5" cy="4" r="1.5" fill="#fff"/><path d="M8 6q5 4 10 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    else e = `<ellipse cx="-13" cy="6" rx="4.2" ry="5.2" fill="${INK}"/><ellipse cx="13" cy="6" rx="4.2" ry="5.2" fill="${INK}"/><circle cx="-11.5" cy="4" r="1.5" fill="#fff"/><circle cx="14.5" cy="4" r="1.5" fill="#fff"/>`;
    const l = lash && !o.closed ? `<path d="M-17 2l-4-3M17 2l4-3" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>` : '';
    return `<g class="ew ${o.eyesCls || ''}" style="${o.eyesS || ''}"><g class="${o.closed || o.wink ? '' : 'eyes'}" style="${o.blinkS || ''}">${e}${l}</g></g>`;
  }
  function mouthShape(m) {
    if (m === 'open') return `<path d="M-7 17q7 11 14 0z" fill="#a23a55"/>`;
    if (m === 'tongue') return `<path d="M-7 17q7 6 14 0" stroke="#7a3b46" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-3 19q3 8 6 0" fill="#ff7f9e"/>`;
    if (m === 'kiss') return `<circle cx="0" cy="19" r="3.4" fill="#d9566f"/>`;
    if (m === 'o') return `<ellipse cx="0" cy="19" rx="4" ry="5" fill="#a23a55"/>`;
    if (m === 'yawn') return `<ellipse cx="0" cy="20" rx="6" ry="8" fill="#a23a55"/>`;
    return `<path d="M-8 17q8 8 16 0" stroke="#7a3b46" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }
  function mouth(o) {
    let m = `<g>${mouthShape(o.mouth)}</g>`;
    if (o.m2) m += `<g class="m2" style="animation-delay:${o.m2[1]}s;animation-duration:${o.m2[2]}s"><ellipse cx="0" cy="18" rx="11" ry="8" fill="${SK}"/>${mouthShape(o.m2[0])}</g>`;
    if (o.puff) m += `<g class="m2" style="animation-delay:${o.puff[0]}s;animation-duration:${o.puff[1]}s"><circle cx="-20" cy="14" r="9" fill="#ffc6cf"/><circle cx="20" cy="14" r="9" fill="#ffc6cf"/></g>`;
    return m;
  }
  function faceFx(o) {
    let h = '';
    if (o.shine) h += `<g class="m2" style="animation-delay:${o.shine[0]}s;animation-duration:${o.shine[1]}s"><ellipse cx="-13" cy="6" rx="6.5" ry="8" fill="${INK}"/><ellipse cx="13" cy="6" rx="6.5" ry="8" fill="${INK}"/><path d="M-18 9q5 5 10 0M8 9q5 5 10 0" stroke="#ff8fb8" stroke-width="2.2" fill="none"/><circle cx="-10.5" cy="3" r="2.8" fill="#fff"/><circle cx="15.5" cy="3" r="2.8" fill="#fff"/><circle cx="-15" cy="9" r="1.3" fill="#fff"/><circle cx="11" cy="9" r="1.3" fill="#fff"/></g>`;
    if (o.doki) h += `<g class="m2" style="animation-delay:${o.doki[0]}s;animation-duration:${o.doki[1]}s"><path d="M-30 12l5-6M-25 14l5-6M-20 16l5-6M18 10l5 6M23 8l5 6M28 6l5 6" stroke="#e0447a" stroke-width="2.4" stroke-linecap="round"/></g>`;
    return h;
  }
  const blush = `<ellipse cx="-22" cy="16" rx="7" ry="4" fill="#ff8fb1" opacity=".55"/><ellipse cx="22" cy="16" rx="7" ry="4" fill="#ff8fb1" opacity=".55"/>`;
  function hatBits(o) {
    let h = '';
    if (o.beanie) h += `<path d="M-38 -6C-36-44 36-44 38-6Z" fill="${o.beanie}"/><rect x="-40" y="-12" width="80" height="12" rx="6" fill="${o.beanie}" stroke="#0001"/><circle cx="0" cy="-44" r="8" fill="#fff"/>`;
    if (o.hat) h += `<path d="M-14 -30L6 -86 24 -28Z" fill="#ff6f9e"/><path d="M-6 -50l20 4M-1 -64l14 3" stroke="#ffe28a" stroke-width="4"/><circle cx="6" cy="-88" r="7" fill="#ffe28a"/>`;
    if (o.bow) h += `<g transform="translate(24,-30) rotate(20)"><path d="M0 0l-12-8v16zM0 0l12-8v16z" fill="#ff6f9e"/><circle r="4" fill="#e0447a"/></g>`;
    return h;
  }
  function boyHead(o = {}) {
    return `<circle cx="-35" cy="5" r="7" fill="${SK}"/><circle cx="35" cy="5" r="7" fill="${SK}"/><circle r="36" fill="${SK}"/>
      <path d="M-38 3C-42-36-14-48 4-46 30-44 44-26 38 3 34-8 28-14 20-17 14-8 2-4-8-4-4-9-3-13-5-17-14-6-26-1-38 3Z" fill="${HB}"/>
      ${hatBits(o)}${eyes(o)}${blush}${mouth(o)}${faceFx(o)}`;
  }
  const girlBack = `<path d="M-40 0C-42-40-16-52 2-50 24-48 44-36 40 4L44 96C44 106 32 110 24 104L18 60H-18L-24 104C-32 110-44 106-44 96Z" fill="${HG}"/>`;
  function girlHead(o = {}) {
    return `<circle r="35" fill="${SK}"/>
      <path d="M-37-2C-36-36-12-46 4-44 26-42 40-26 37 2 30-10 20-16 10-18 6-10-2-6-12-5-9-9-9-13-10-16-18-8-28-4-37-2Z" fill="${HG}"/>
      <path d="M-37-2C-41 20-37 40-30 54L-27 18ZM37-2C41 20 37 40 30 54L27 18Z" fill="${HG}"/>
      ${hatBits(o)}${eyes(o, true)}${blush}${mouth(o)}${faceFx(o)}`;
  }

  /* ---------- bodies (feet at 0,0) ----------
     o.cls  classes on the whole body (walk, hop...)   o.cs  its style (delays)
     o.armL / o.armR  action classes for each arm      o.armLs / o.armRs  their style
     o.headCls / o.headS  head action                  o.eyesCls / o.eyesS  eye action      */
  const arm = (side, x, w, fill, handFill, cls, st, extra) =>
    `<g class="ag arm${side}g"><g class="act ${cls || ''}" style="${st || ''}"><rect x="${x}" y="-124" width="${w}" height="48" rx="${w / 2}" fill="${fill}"/><circle cx="${x + w / 2}" cy="-74" r="7" fill="${handFill}"/>${extra || ''}</g></g>`;
  function boy(o = {}) {
    const shirt = o.shirt || '#c9ccd3', pants = o.pants || '#f3efe8', shoe = o.shoe || '#ffffff';
    const legFill = o.long ? pants : SK;
    const leg = (side, x) => `<g class="lg leg${side}"><rect x="${x}" y="-60" width="13" height="56" rx="5" fill="${legFill}"/><ellipse cx="${x + 6.5 + (side === 'L' ? -3 : 3)}" cy="-4" rx="13" ry="7" fill="${shoe}" stroke="#00000022"/></g>`;
    return `<g class="ch ${o.cls || ''}" style="${o.cs || ''}">
      <ellipse class="shadow" cx="0" cy="2" rx="34" ry="7" fill="#00000022"/>
      ${leg('L', -17)}${leg('R', 4)}
      <rect x="-24" y="-90" width="48" height="${o.long ? 34 : 40}" rx="10" fill="${pants}"/>
      ${o.noArms ? '' : arm('L', -37, 13, shirt, SK, o.armL, o.armLs, o.stickL ? `<rect x="-34" y="-114" width="7" height="44" rx="3.5" fill="${o.stickL}" transform="rotate(-18 -30 -74)"/>` : '')}
      ${o.noArms ? '' : arm('R', 24, 13, shirt, SK, o.armR, o.armRs)}
      <rect x="-25" y="-132" width="50" height="56" rx="17" fill="${shirt}"/>
      ${o.zip ? `<path d="M0-132v24" stroke="#00000033" stroke-width="2.5"/><path d="M-10-132l10 8 10-8" stroke="#00000022" stroke-width="3" fill="none"/>` : ''}
      ${o.scarf ? `<path d="M-22-130q22 12 44 0v8q-22 12-44 0z" fill="${o.scarf}"/>` : ''}
      <rect x="-6" y="-140" width="12" height="12" fill="${SK}"/>
      <g transform="translate(0,-172)"><g class="hd ${o.headCls || ''}" style="${o.headS || ''}">${boyHead(o)}</g></g>
    </g>`;
  }
  function girl(o = {}) {
    const top = o.top || '#4a3633', skirt = o.skirt || '#2b2226', boot = o.boots === undefined ? '#7a5236' : o.boots, sleeve = o.sleeve || SK;
    const legFill = o.pants || SK;
    const leg = (side, x) => `<g class="lg leg${side}"><rect x="${x}" y="-60" width="11" height="56" rx="5" fill="${legFill}"/>${boot ? `<rect x="${x - 2.5}" y="-42" width="16" height="40" rx="6" fill="${boot}"/>` : ''}<ellipse cx="${x + 5.5 + (side === 'L' ? -3 : 3)}" cy="-4" rx="11" ry="6" fill="${boot || '#fff'}" stroke="#00000014"/></g>`;
    return `<g class="ch ${o.cls || ''}" style="${o.cs || ''}">
      <g transform="translate(0,-170)"><g class="hd ${o.headCls || ''}" style="${o.headS || ''}">${girlBack}</g></g>
      <ellipse class="shadow" cx="0" cy="2" rx="32" ry="7" fill="#00000022"/>
      ${leg('L', -14)}${leg('R', 3)}
      ${o.pants ? `<rect x="-21" y="-92" width="42" height="34" rx="9" fill="${o.pants}"/>` : `<path d="M-21-92H21L29-54H-29Z" fill="${skirt}"/>`}
      ${arm('L', -34, 11, sleeve, SK, o.armL, o.armLs)}
      ${arm('R', 23, 11, sleeve, SK, o.armR, o.armRs, o.stickR ? `<rect x="25" y="-114" width="7" height="44" rx="3.5" fill="${o.stickR}" transform="rotate(16 28 -74)"/>` : '')}
      <rect x="-22" y="-132" width="44" height="50" rx="15" fill="${top}"/>
      ${o.scarf ? `<path d="M-20-130q20 12 40 0v9q-20 12-40 0z" fill="${o.scarf}"/><rect x="8" y="-124" width="9" height="26" rx="4" fill="${o.scarf}"/>` : ''}
      <rect x="-6" y="-140" width="12" height="12" fill="${SK}"/>
      <g transform="translate(0,-170)"><g class="hd ${o.headCls || ''}" style="${o.headS || ''}">${girlHead(Object.assign({ blinkS: 'animation-delay:-1.7s' }, o))}</g></g>
    </g>`;
  }
  const at = (x, y, s, inner, cls, style) =>
    `<g transform="translate(${x},${y}) scale(${s})"><g class="${cls || ''}" style="${style || ''}">${inner}</g></g>`;

  function floatHearts(n, color, delay) {
    let h = '';
    for (let i = 0; i < n; i++) {
      const x = 40 + rnd() * 520, y = 120 + rnd() * 420, s = .8 + rnd() * 1.2;
      h += heart(x, y, s, color, 'a-float', `animation-delay:${delay ? (delay + rnd() * 2).toFixed(1) : '-' + (rnd() * 6).toFixed(1)}s;animation-duration:${(5 + rnd() * 4).toFixed(1)}s`);
    }
    return h;
  }
  function burst(x, y, color, t) {
    let h = '';
    for (let i = 0; i < 8; i++) { const a = i * 45; h += `<g transform="rotate(${a})"><g class="a-fly" style="${d(t)}">${heart(0, -10, .6, i % 2 ? color : '#ffb3cb')}</g></g>`; }
    return `<g transform="translate(${x},${y})">${h}</g>`;
  }
  function snow(n) {
    let h = '';
    for (let i = 0; i < n; i++) h += `<circle class="a-fall" cx="${(-100 + rnd() * 800).toFixed(0)}" cy="${(-60 - rnd() * 100).toFixed(0)}" r="${(2 + rnd() * 3.5).toFixed(1)}" fill="#fff" style="animation-delay:-${(rnd() * 8).toFixed(1)}s;animation-duration:${(6 + rnd() * 5).toFixed(1)}s"/>`;
    return h;
  }
  function stars(n) {
    let h = '';
    for (let i = 0; i < n; i++) h += `<circle class="a-twinkle" cx="${(-200 + rnd() * 1000).toFixed(0)}" cy="${(-300 + rnd() * 600).toFixed(0)}" r="${(1 + rnd() * 1.8).toFixed(1)}" fill="#fff" style="animation-delay:-${(rnd() * 3).toFixed(1)}s"/>`;
    return h;
  }

  /* ---------- anime effects ---------- */
  function speed(t) {
    let h = '';
    for (let i = 0; i < 44; i++) { const a = i * (360 / 44) + rnd() * 5, w = 2 + rnd() * 6, r = 230 + rnd() * 110; h += `<path transform="rotate(${a.toFixed(1)})" d="M${-w} -1100L${w} -1100L0 ${-r.toFixed(0)}Z"/>`; }
    return `<g transform="translate(300,350)"><g class="fx-speed" style="animation-delay:${t}s" fill="#fff">${h}</g></g>`;
  }
  function sparkles(x, y, t, n, spread) {
    let h = '';
    for (let i = 0; i < (n || 6); i++) {
      const sx = x + (rnd() - .5) * (spread || 160), sy = y + (rnd() - .5) * (spread || 160) * .7, sc = .6 + rnd() * .9;
      h += `<g transform="translate(${sx.toFixed(0)},${sy.toFixed(0)}) scale(${sc.toFixed(2)})"><path class="fx-spark" style="animation-delay:${(t + rnd() * .6).toFixed(2)}s" d="M0-14Q2-2 14 0Q2 2 0 14Q-2 2-14 0Q-2-2 0-14Z" fill="${i % 3 ? '#fff' : '#ffe28a'}"/></g>`;
    }
    return h;
  }
  function rays(x, y, t, color) {
    let h = '';
    for (let i = 0; i < 12; i++) h += `<path transform="rotate(${i * 30})" d="M-26 0L26 0L90 -900L-90 -900Z"/>`;
    return `<g transform="translate(${x},${y})"><g class="fx-rays" style="animation-delay:${t}s" fill="${color || '#fff7d6'}">${h}</g></g>`;
  }
  function bokeh(n, colors) {
    let h = '';
    for (let i = 0; i < n; i++) h += `<circle class="fx-bokeh" cx="${(rnd() * 600).toFixed(0)}" cy="${(rnd() * 700).toFixed(0)}" r="${(14 + rnd() * 34).toFixed(0)}" fill="${colors[i % colors.length]}" style="animation-delay:-${(rnd() * 6).toFixed(1)}s;animation-duration:${(6 + rnd() * 6).toFixed(1)}s"/>`;
    return `<g opacity=".35">${h}</g>`;
  }
  let CINE = false;
  const cam = (key, inner, screen) => CINE ? `<g class="cam cam-${key}">${inner}</g>${screen || ''}` : inner + (screen || '');

  const S = {};

  /* 1. Title: they bounce in place, wave hello, then lean in together */
  S.title = () => {
    seed = 3;
    return `${sky('#ffc9dc', '#fff0f4', '#ffe0ea', 590)}
      ${heart(300, 300, 15, '#ffffff', 'a-beat')}
      ${floatHearts(12, '#ff9fbe')}
      <ellipse cx="300" cy="600" rx="210" ry="22" fill="#ffd1df"/>
      ${at(248, 592, 1.25, girl({ bow: 1, cls: 'hop2', cs: d(1.9), armL: 'wave-l', armLs: d(2.2), headCls: 'tilt-r', headS: d(4.2) }))}
      ${at(352, 592, 1.25, boy({ zip: 1, shirt: '#8d9098', long: 1, pants: '#3e4150', cls: 'hop2', cs: d(2.15), armR: 'wave-r', armRs: d(2.5), headCls: 'tilt-l', headS: d(4.2) }))}
      ${heart(300, 300, 2.2, '#ff6f9e', 'a-pop', d(4.5))}${burst(300, 300, '#ff6f9e', 4.6)}`;
  };

  /* 2. The drone show. Camera: up in the sky while the drones form a heart, pans down to
        them walking in, then pushes into a close-up as they turn to each other */
  S.drones = () => {
    seed = 7;
    let dots = '';
    for (let i = 0; i < 40; i++) {
      const t = i / 40 * Math.PI * 2;
      const x = 300 + 9.5 * 16 * Math.pow(Math.sin(t), 3);
      const y = 190 - 9.5 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      const dx = ((rnd() - .5) * 600).toFixed(0), dy = ((rnd() - .5) * 400 - 80).toFixed(0);
      dots += `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><circle class="a-drone" r="4.5" fill="${i % 3 ? '#ff9fc4' : '#ffffff'}" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${(0.3 + rnd() * .5).toFixed(2)}s"/></g>`;
    }
    let crowd = '';
    for (let i = 0; i < 16; i++) { const x = -60 + i * 46 + rnd() * 10; crowd += `<g class="sway" style="animation-delay:-${(rnd() * 2).toFixed(1)}s"><circle cx="${x.toFixed(0)}" cy="${(520 + rnd() * 14).toFixed(0)}" r="${(20 + rnd() * 6).toFixed(0)}" fill="#2a2150"/><rect x="${(x - 22).toFixed(0)}" y="530" width="44" height="80" rx="18" fill="#2a2150"/></g>`; }
    const world = `${sky('#120f33', '#3b2c6b', '#241c45', 600)}
      ${stars(60)}${dots}${sparkles(300, 190, 2.4, 8, 300)}${crowd}
      ${rays(300, 420, 4.9, '#ffd6e8')}
      ${at(250, 612, 1.2, girl({ stickR: '#ff4f6d', cls: 'walk', cs: d(1.2), eyesCls: 'look-up', eyesS: d(3.5), armL: 'point-l', armLs: d(3.7), headCls: 'tilt-r', headS: d(4.9), shine: [4.9, 2.4], doki: [5.0, 2.2] }), 'a-walkL', d(1.2))}
      ${at(350, 612, 1.2, boy({ stickL: '#7cf5c4', cls: 'walk', cs: d(1.2), eyesCls: 'look-up', eyesS: d(3.5), headCls: 'tilt-l', headS: d(4.9), m2: ['open', 3.6, 1.2], shine: [4.9, 2.4], doki: [5.0, 2.2] }), 'a-walkR', d(1.2))}
      ${heart(300, 318, 1.8, '#ff6f9e', 'a-pop', d(5.1))}${burst(300, 318, '#ff9fc4', 5.2)}${sparkles(300, 410, 5.1, 7, 200)}`;
    return cam('drones', world, speed(4.95));
  };

  /* 3. Her room. Camera: he walks in, IMPACT zoom on the sign, whip to her face as she gasps,
        then pulls back as she bounces with the roses */
  S.room = () => {
    seed = 21;
    let bulbs = '';
    for (let i = 0; i < 11; i++) { const x = 40 + i * 52, y = 96 + Math.sin(i / 10 * Math.PI) * 26; bulbs += `<circle class="a-twinkle" cx="${x}" cy="${y.toFixed(0)}" r="6" fill="${['#ffe28a', '#ffb3cb', '#c9b8ff'][i % 3]}" style="animation-delay:-${(i * .3).toFixed(1)}s"/>`; }
    const roses = [[420, 438], [436, 430], [452, 438], [428, 452], [446, 452], [437, 444]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#d8233f"/><path d="M${x - 4} ${y - 1}q4-6 8 0" stroke="#a5122b" stroke-width="2" fill="none"/>`).join('');
    const sign = `<g transform="translate(0,64)"><g class="lift" style="${d(2.4)}"><rect x="105" y="368" width="160" height="96" rx="10" fill="#fff" stroke="#ff6f9e" stroke-width="5" transform="rotate(-4 185 416)"/>
      <text x="185" y="402" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" font-size="16" fill="${INK}" transform="rotate(-4 185 416)">MAY <tspan fill="#e0344f">♥</tspan> I BE YOUR</text>
      <text x="185" y="432" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" font-size="21" fill="#e0344f" transform="rotate(-4 185 416)">BOYFRIEND?</text>
      <circle cx="116" cy="456" r="9" fill="${SK}"/><circle cx="254" cy="446" r="9" fill="${SK}"/></g></g>`;
    const world = `${sky('#ffe7d6', '#ffdcc8', '#e9c2a2', 560)}
      <rect x="-1400" y="556" width="3400" height="8" fill="#d9ab86"/>
      <rect x="44" y="150" width="150" height="170" rx="10" fill="#2c2f6b"/><circle cx="150" cy="196" r="20" fill="#fff4c9"/><path d="M119 150v170M44 235h150" stroke="#fff" stroke-width="8"/><rect x="38" y="144" width="162" height="182" rx="12" fill="none" stroke="#fff" stroke-width="10"/>
      <path d="M20 92Q300 150 580 92" stroke="#7a5236" stroke-width="2.5" fill="none"/>${bulbs}
      <rect x="350" y="250" width="150" height="110" rx="8" fill="#fff8f2" stroke="#e9c2a2" stroke-width="5"/><path d="M370 330l30-40 25 28 18-18 37 30z" fill="#ffb3cb"/>
      ${rays(438, 400, 3.7, '#fff1f6')}
      ${at(438, 580, 1.1, girl({ top: '#cfe3f5', sleeve: '#cfe3f5', pants: '#ffb3cb', boots: '', cls: 'hop3', cs: d(5.0), armL: 'gasp-l', armLs: d(3.7), armR: 'gasp-r', armRs: d(3.7), m2: ['open', 3.7, 2.5], shine: [3.7, 2.5], doki: [3.8, 2.4] }))}
      <g class="hop3" style="${d(5.0)}"><path d="M424 500l12-48 12 48z" fill="#3f8f52"/><path d="M412 448l14 30M462 448l-14 30" stroke="#3f8f52" stroke-width="5" stroke-linecap="round"/>${roses}</g>
      <rect x="330" y="470" width="280" height="110" rx="18" fill="#ff9fbe"/><rect x="330" y="470" width="280" height="30" rx="14" fill="#ffc2d6"/><rect x="560" y="420" width="70" height="160" rx="14" fill="#e88aa9"/>
      <g class="a-walkL">${at(185, 600, 1.15, boy({ shirt: '#2b2226', long: 1, pants: '#3e4150', noArms: 1, cls: 'walk' }))}${sign}</g>
      ${sparkles(185, 450, 2.7, 6, 200)}${sparkles(438, 390, 3.8, 8, 150)}
      ${burst(432, 330, '#ff6f9e', 4.9)}${heart(420, 330, 1.5, '#ff6f9e', 'a-pop', d(4.9))}`;
    return cam('room', world, speed(2.65) + `<rect class="fx-impact" style="${d(2.65)}" x="-1400" y="-1400" width="3400" height="3400" fill="#fff"/>`);
  };

  /* 4. The photobooth. Camera: on the booth for the flashes, pans to the strip printing,
        then into the booth for a close-up when the curtain rolls up */
  S.booth = () => {
    seed = 33;
    const faces = [['smile', 'smile'], ['tongue', 'tongue'], ['kiss', 'closed'], ['open', 'wink']];
    let strip = '';
    faces.forEach((f, i) => {
      const y = 14 + i * 84;
      strip += `<rect x="10" y="${y}" width="100" height="76" fill="#ffe3ec"/>
        <g transform="translate(38,${y + 44}) scale(.62)">${girlBack}${girlHead({ mouth: f[0], closed: f[0] === 'kiss' })}</g>
        <g transform="translate(82,${y + 44}) scale(.62)">${boyHead({ mouth: f[1] === 'wink' ? 'open' : f[1], closed: f[1] === 'closed', wink: f[1] === 'wink' })}</g>`;
    });
    const world = `${sky('#fff1c9', '#ffe2ec', '#f3c6d6', 580)}
      ${floatHearts(6, '#ffc2d6')}
      <rect x="70" y="150" width="270" height="430" rx="22" fill="#ff6f9e"/><rect x="70" y="150" width="270" height="64" rx="22" fill="#e0447a"/>
      <text x="205" y="194" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" font-size="34" fill="#fff">PHOTOS</text>
      <rect x="100" y="236" width="140" height="330" rx="8" fill="#3a1f2b"/>
      ${at(140, 568, .78, girl({ top: '#f4f1ec', sleeve: '#f4f1ec', pants: '#3a3550', cls: 'flashhop', armL: 'wave-l', armLs: d(4.3), shine: [4.2, 2.2] }))}
      ${at(200, 568, .78, boy({ shirt: '#f4f1ec', long: 1, pants: '#8a8f99', cls: 'flashhop', cs: 'animation-delay:.58s', armR: 'wave-r', armRs: d(4.4), m2: ['open', 4.2, 2.2] }))}
      <g class="curtain" style="${d(4.0)}"><path d="M100 236h140v300c-12 6-24-6-35 0s-24 6-35 0-24-6-35 0-24 6-35 0z" fill="#ffd166"/><path d="M128 236v300M156 236v300M184 236v300M212 236v300" stroke="#f4b740" stroke-width="6"/></g>
      <rect x="268" y="300" width="50" height="12" rx="6" fill="#3a1f2b"/>
      <g transform="translate(370,150) rotate(4)"><g class="a-strip"><rect width="120" height="356" rx="4" fill="#fff" stroke="#00000014"/>${strip}</g></g>
      ${sparkles(430, 330, 2.6, 6, 180)}${sparkles(172, 460, 4.3, 7, 140)}`;
    return cam('booth', world, `<rect class="a-flash" x="-1400" y="-1400" width="3400" height="3400" fill="#fff"/>`);
  };

  /* 5. Birthday. Camera: close on the candle, over to him puffing his cheeks, IMPACT as it goes out,
        then wide for the confetti */
  S.bday = () => {
    seed = 44;
    let flags = '', conf = '';
    for (let i = 0; i < 9; i++) { const x = 30 + i * 66; flags += `<path d="M${x} 70l22 44 22-44z" fill="${['#ff6f9e', '#ffe28a', '#c9b8ff'][i % 3]}"/>`; }
    for (let i = 0; i < 34; i++) conf += `<rect class="a-fall" x="${(rnd() * 600).toFixed(0)}" y="${(-40 - rnd() * 80).toFixed(0)}" width="7" height="12" rx="2" fill="${['#ff6f9e', '#ffe28a', '#9a85f2', '#7cdcc4'][i % 4]}" style="animation-delay:${(2.4 + rnd() * 1.2).toFixed(1)}s;animation-duration:${(3 + rnd() * 2).toFixed(1)}s"/>`;
    const world = `${sky('#ffe0e9', '#fff0f4', '#f6cfdb', 600)}
      <path d="M0 66Q300 110 600 66" stroke="#7a5236" stroke-width="2.5" fill="none"/>${flags}
      ${at(172, 560, 1.15, girl({ top: '#2b2226', sleeve: '#2b2226', armL: 'clap-l', armLs: d(2.4), armR: 'clap-r', armRs: d(2.4), m2: ['open', 2.4, 3], cls: 'hop2', cs: d(2.6), shine: [2.4, 3] }))}
      ${at(428, 560, 1.15, boy({ zip: 1, shirt: '#6d6f73', long: 1, pants: '#3e4150', hat: 1, headCls: 'blow', headS: d(1.2), puff: [1.4, 1], m2: ['o', 1.4, 1], armR: 'cheer-r', armRs: d(2.6), armL: 'cheer-l', armLs: d(2.6) }))}
      <g class="wind" style="${d(1.5)}"><path d="M372 360q-20-6-40 0M372 376q-24-2-46 6M368 344q-18-8-34-6" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      <rect x="-1400" y="470" width="3400" height="40" fill="#8a5a43"/><rect x="-1400" y="505" width="3400" height="400" fill="#6e4532"/>
      <ellipse cx="300" cy="474" rx="150" ry="22" fill="#fff"/><ellipse cx="300" cy="470" rx="150" ry="22" fill="#fffaf6" stroke="#f3dccf" stroke-width="3"/>
      <text x="352" y="482" text-anchor="middle" font-family="Gaegu, cursive" font-weight="700" font-size="24" fill="#4a2a1d">Birthday</text>
      <path d="M246 400h62l-4 66h-54z" fill="#fff" stroke="#efe2da" stroke-width="3"/><path d="M248 410h58M250 424h54M251 440h52" stroke="#f1e6df" stroke-width="2"/>
      <ellipse cx="277" cy="400" rx="31" ry="9" fill="#d98a3a"/><ellipse cx="277" cy="399" rx="22" ry="5" fill="#f0b25c"/>
      <rect x="273" y="356" width="8" height="38" rx="3" fill="#ffb3cb"/>
      <g transform="translate(277,348)"><circle class="fx-glow" r="26" fill="#ffd76a" style="${d(0)}"/><g class="flame-out" style="${d(2.0)}"><ellipse class="a-flicker" rx="7" ry="12" fill="#ffcf4d"/><ellipse rx="3" ry="6" cy="3" fill="#fff6c9"/></g></g>
      <g transform="translate(277,340)"><g class="puffsmoke" style="${d(2.1)}"><path d="M0 0q-8-12 0-22t0-24" stroke="#d9cfd6" stroke-width="5" fill="none" stroke-linecap="round"/></g></g>
      ${conf}${burst(300, 260, '#ff6f9e', 2.4)}${sparkles(300, 330, 2.5, 9, 360)}`;
    return cam('bday', world, speed(2.15) + `<rect class="fx-impact" style="${d(2.15)}" x="-1400" y="-1400" width="3400" height="3400" fill="#fff"/>`);
  };

  /* 6. School. Camera: a slow push-in while they study; she leans on him and he blushes */
  S.school = () => {
    seed = 55;
    let books = '';
    for (let r = 0; r < 3; r++) for (let i = 0; i < 18; i++) {
      const w = 14 + rnd() * 12, h = 56 + rnd() * 22, x = -120 + i * 46 + rnd() * 6;
      books += `<rect x="${x.toFixed(0)}" y="${(70 + r * 100 + 84 - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" rx="3" fill="${['#ffb3cb', '#c9b8ff', '#ffe28a', '#9ad8c8', '#f6a07a'][(i + r) % 5]}"/>`;
    }
    const world = `${sky('#f6e7ff', '#efe0ff', '#d7c2ef', 600)}
      <rect x="-1400" y="60" width="3400" height="320" fill="#c79a78"/>${books}
      <path d="M-1400 154H2000M-1400 254H2000M-1400 354H2000" stroke="#a87a5a" stroke-width="10"/>
      <g transform="translate(520,40)"><circle r="30" fill="#fff" stroke="#e0447a" stroke-width="5"/><path class="a-clock slow" d="M0 0v-18" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path class="a-clock fast" d="M0 0h16" stroke="#e0447a" stroke-width="3" stroke-linecap="round"/></g>
      ${rays(300, 420, 3.0, '#fff4fb')}
      ${at(338, 568, 1.12, boy({ zip: 1, shirt: '#9a85f2', long: 1, pants: '#3e4150', armR: 'type-r', armL: 'pat-l', armLs: d(3.1), doki: [2.6, 3], shine: [2.6, 3] }))}
      ${at(256, 572, 1.12, girl({ top: '#ffb3cb', sleeve: '#ffb3cb', pants: '#5b6b8c', boots: '', armL: 'type-l', armR: 'type-r', headCls: 'lean', headS: d(2.2), m2: ['yawn', 1.4, 1.1], eyesCls: 'sleepy', eyesS: d(2.4) }))}
      <rect x="-1400" y="470" width="3400" height="30" fill="#f1d4b6"/><rect x="-1400" y="498" width="3400" height="400" fill="#dcb48f"/>
      <path d="M330 470l12-70h96l-12 70z" fill="#d7d9e0"/><path d="M338 462l10-56h82l-10 56z" fill="#bfe6ff" class="a-glow"/><rect x="310" y="466" width="140" height="8" rx="4" fill="#b8bac2"/>
      <rect x="140" y="430" width="110" height="16" rx="3" fill="#9a85f2"/><rect x="150" y="414" width="96" height="16" rx="3" fill="#ffe28a"/><rect x="146" y="398" width="100" height="16" rx="3" fill="#ffb3cb"/>
      <g class="flip"><path d="M196 398l40-10v8l-40 10z" fill="#fff"/></g>
      <rect x="480" y="424" width="34" height="44" rx="6" fill="#fff"/><path d="M514 434q14 2 0 18" stroke="#fff" stroke-width="6" fill="none"/>
      <path class="a-steam" d="M490 414q-8-12 0-24t0-24" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path class="a-steam" style="animation-delay:-.8s" d="M504 414q-8-12 0-24t0-24" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
      <text class="a-zz" style="${d(2.6)}" x="200" y="330" font-family="Gaegu, cursive" font-weight="700" font-size="30" fill="#9a85f2">z z</text>
      ${sparkles(300, 400, 2.8, 8, 200)}${heart(300, 300, 1.1, '#ff6f9e', 'a-pop', d(3.6))}`;
    return cam('school', world, bokeh(8, ['#ffffff', '#ffd3e8', '#e6dbff']));
  };

  /* 7. Her house. Camera: cranes down from the moon to them walking up; the door opens with light */
  S.house = () => {
    seed = 66;
    let lights = '';
    for (let i = 0; i < 12; i++) { const x = 160 + i * 25; lights += `<circle class="a-twinkle" cx="${x}" cy="${(i < 6 ? 302 - i * 20 : 302 - (11 - i) * 20).toFixed(0)}" r="5" fill="${['#ffe28a', '#ff6f9e', '#9ad8ff'][i % 3]}" style="animation-delay:-${(i * .25).toFixed(1)}s"/>`; }
    const world = `${sky('#202a5c', '#5b5d9e', '#f4f2ff', 560)}
      ${stars(30)}
      <circle cx="470" cy="120" r="34" fill="#fff4c9"/><circle cx="470" cy="120" r="60" fill="#fff4c9" opacity=".18"/>
      ${sparkles(470, 130, .3, 6, 200)}
      <ellipse cx="300" cy="566" rx="700" ry="30" fill="#ffffff"/>
      <rect x="370" y="150" width="34" height="90" fill="#a84d62"/><circle class="a-smoke" cx="387" cy="140" r="14" fill="#ffffff88"/><circle class="a-smoke" style="animation-delay:-1.3s" cx="387" cy="140" r="12" fill="#ffffff88"/>
      <rect x="170" y="300" width="260" height="210" fill="#ffd6c2"/><path d="M140 310L300 180 460 310Z" fill="#c25d73"/><path d="M140 310L300 180 460 310l-12 6L300 196 152 316Z" fill="#fff"/>
      ${lights}
      <rect x="196" y="340" width="70" height="66" rx="6" fill="#ffe28a" class="a-glow"/><path d="M231 340v66M196 373h70" stroke="#c25d73" stroke-width="5"/>
      <rect x="334" y="340" width="70" height="66" rx="6" fill="#ffe28a" class="a-glow"/><path d="M369 340v66M334 373h70" stroke="#c25d73" stroke-width="5"/>
      <rect x="276" y="420" width="50" height="90" rx="4" fill="#fff1b8"/>
      ${rays(301, 470, 2.7, '#fff1b8')}
      <g class="door" style="${d(2.5)}"><rect x="276" y="420" width="50" height="90" rx="4" fill="#8a4a5c"/><circle cx="316" cy="468" r="4" fill="#ffe28a"/><circle cx="301" cy="436" r="12" fill="none" stroke="#5aa66e" stroke-width="5"/></g>
      <path class="beam" style="${d(2.7)}" d="M276 510h50l70 60h-190z" fill="#fff1b8" opacity=".55"/>
      ${at(248, 612, 1.05, girl({ top: '#2b2226', sleeve: '#2b2226', pants: '#3a3550', boots: '#7a5236', scarf: '#ff6f9e', beanie: '#ffb3cb', cls: 'walk', armL: 'wave-l', armLs: d(3.1), shine: [3.1, 2.4] }), 'a-walkL')}
      ${at(346, 612, 1.05, boy({ shirt: '#6d6f73', long: 1, pants: '#3e4150', shoe: '#fff', scarf: '#9a85f2', beanie: '#3e4150', cls: 'walk', armR: 'wave-r', armRs: d(3.2), shine: [3.2, 2.3] }), 'a-walkL', 'animation-delay:.12s')}
      ${heart(297, 470, 1.3, '#ff6f9e', 'a-pop', d(3.4))}`;
    return cam('house', world + snow(40));
  };

  /* 8. New Year: fireworks, 2027, and they jump and wave */
  S.finale = () => {
    seed = 77;
    let fw = '';
    [[130, 120, '#ff6f9e', 0], [470, 100, '#ffe28a', .7], [300, 80, '#c9b8ff', 1.4], [540, 250, '#7cdcc4', 2.1], [60, 260, '#ffb3cb', 2.6]].forEach(([x, y, c, dl]) => {
      let rays = '';
      for (let i = 0; i < 14; i++) { const a = i / 14 * 360; rays += `<g transform="rotate(${a})"><line x1="0" y1="12" x2="0" y2="52" stroke="${c}" stroke-width="4" stroke-linecap="round"/><circle cy="60" r="3.5" fill="${c}"/></g>`; }
      fw += `<g transform="translate(${x},${y})"><g class="a-burst" style="animation-delay:${dl}s">${rays}</g></g>`;
    });
    return `${sky('#1a1438', '#4a2a62', '#2c1f48', 590)}
      ${stars(50)}${fw}
      <text class="a-pop" style="animation-delay:.3s" x="300" y="300" text-anchor="middle" font-family="Fredoka, sans-serif" font-weight="600" font-size="96" fill="#ffb3cb">2027</text>
      <ellipse cx="300" cy="600" rx="320" ry="40" fill="#3a2a5c"/>
      ${at(262, 604, 1.1, girl({ top: '#2b2226', sleeve: '#2b2226', mouth: 'open', cls: 'jump', armL: 'cheer-l', armR: 'cheer-r' }))}
      ${at(340, 604, 1.1, boy({ zip: 1, shirt: '#6d6f73', long: 1, pants: '#3e4150', mouth: 'open', cls: 'jump', cs: 'animation-delay:.22s', armL: 'cheer-l', armR: 'cheer-r', armLs: 'animation-delay:.22s', armRs: 'animation-delay:.22s' }))}
      ${heart(300, 452, 1.4, '#ff6f9e', 'a-beat')}`;
  };

  window.SCENES = S;
  window.sceneSVG = (key, cine) => { CINE = !!cine; const out = (S[key] || S.title)(); CINE = false; return out; };
})();
