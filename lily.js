/* Lilies: the opening bouquet and the little lily stickers used around the site. */
(function () {
  const PETAL = 'M0 0C-15-16-17-42-2-64C2-68 6-66 5-60C16-40 13-15 0 0Z';
  let gid = 0;
  function lily(x, y, s, rot, delay, tone) {
    const id = 'lg' + (++gid);
    const pink = tone === 'white' ? '#ffd3e0' : '#ff7fa8';
    let petals = '';
    for (let i = 0; i < 6; i++) {
      const a = i * 60 + (i % 2 ? 30 : 0) * 0;
      const sc = i % 2 ? .86 : 1;
      petals += `<g transform="rotate(${a + 30 * (i % 2)})"><g transform="scale(${sc})"><path d="${PETAL}" fill="url(#${id})" stroke="#f2a9bf" stroke-width="1.2"/><path d="M0-4C-1-24 0-44 1-58" stroke="${pink}" stroke-width="1.6" fill="none" opacity=".7"/>
        <circle cx="-3" cy="-18" r="1.3" fill="#c9305e"/><circle cx="3" cy="-24" r="1.1" fill="#c9305e"/><circle cx="-2" cy="-30" r="1" fill="#c9305e"/></g></g>`;
    }
    let st = '';
    for (let i = 0; i < 6; i++) st += `<g transform="rotate(${i * 60 + 15})"><path d="M0 0L0-30" stroke="#9fc76a" stroke-width="1.6"/><ellipse cx="0" cy="-32" rx="2.6" ry="5" fill="#d9772f"/></g>`;
    return `<defs><radialGradient id="${id}" cx="0" cy="0" r="66" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${pink}"/><stop offset=".55" stop-color="${tone === 'white' ? '#fff6f8' : '#ffd0de'}"/><stop offset="1" stop-color="#fffdfb"/></radialGradient></defs>
      <g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><g class="lbloom" style="animation-delay:${delay}s">${petals}${st}<circle r="4" fill="#b7d77e"/></g></g>`;
  }
  function bud(x, y, s, rot) {
    return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M0 0C-10-14-9-44 0-66C9-44 10-14 0 0Z" fill="#fbe3ea" stroke="#e9a3b8" stroke-width="1.2"/><path d="M0-6C-2-26 0-46 0-60" stroke="#9fc76a" stroke-width="1.5" fill="none"/></g>`;
  }
  /* the bouquet held up by two hands, in a 600 x 800 box */
  window.lilyBouquet = function () {
    gid = 0;
    const stems = [[300, 300], [228, 330], [372, 320], [262, 236], [346, 244], [300, 210]]
      .map(([x, y]) => `<path d="M${x} ${y}Q${(x + 300) / 2} ${(y + 600) / 2} 300 640" stroke="#5f8f45" stroke-width="5" fill="none"/>`).join('');
    const leaves = `<path d="M300 600C250 520 200 470 150 450C190 500 230 560 296 610Z" fill="#78a659"/><path d="M300 600C350 520 410 480 452 462C414 512 370 566 304 612Z" fill="#6c9a4f"/><path d="M300 560C270 470 266 410 280 360C296 420 304 490 304 566Z" fill="#88b86a"/>`;
    const flowers = lily(228, 330, 1.05, -22, .9, 'pink') + lily(372, 320, 1.05, 20, 1.05, 'white') + lily(300, 300, 1.25, 0, .7, 'pink')
      + lily(262, 236, .9, -10, 1.25, 'white') + lily(346, 244, .9, 12, 1.4, 'pink') + bud(300, 210, 1, 4) + bud(200, 268, .8, -34) + bud(404, 262, .8, 32);
    const wrap = `<path d="M170 470L300 760L430 470Q300 520 170 470Z" fill="#fbf1e4" stroke="#e3cdb8" stroke-width="2"/><path d="M170 470L240 650L300 760Z" fill="#f4e4d2"/><path d="M200 470Q300 505 400 470L380 520Q300 548 220 520Z" fill="#f4d6db" opacity=".9"/>`;
    const ribbon = `<path d="M262 600Q300 616 338 600L334 618Q300 632 266 618Z" fill="#e48fa5"/><path d="M300 610C270 590 244 586 240 600C238 614 266 620 300 612Z" fill="#f2b8c6" stroke="#c97a8c" stroke-width="1.5"/><path d="M300 610C330 590 356 586 360 600C362 614 334 620 300 612Z" fill="#f2b8c6" stroke="#c97a8c" stroke-width="1.5"/><path d="M296 612L280 660L290 656L298 664ZM304 612L320 660L310 656L302 664Z" fill="#eaa3b5"/><circle cx="300" cy="610" r="7" fill="#e48fa5"/>`;
    const tag = `<g transform="translate(382,612)"><g class="ltag"><path d="M0 0L8 46" stroke="#a5785f" stroke-width="2"/><g transform="translate(8,46) rotate(8)"><rect x="-38" y="0" width="86" height="44" rx="6" fill="#fffcf6" stroke="#c9a891" stroke-width="2"/><circle cx="-28" cy="10" r="3.5" fill="none" stroke="#c9a891" stroke-width="2"/><text x="6" y="30" text-anchor="middle" font-family="Pinyon Script, cursive" font-size="24" fill="#b8324f">for Yerin</text></g></g></g>`;
    const hands = `<g class="lhand"><path d="M200 720C206 690 228 676 250 680L272 690C282 696 280 710 268 712L250 712L258 730C230 744 206 740 200 720Z" fill="#f8d6c0"/><path d="M190 800L200 716L246 726L238 800Z" fill="#f4d6db"/></g>
      <g class="lhand r"><path d="M400 720C394 690 372 676 350 680L328 690C318 696 320 710 332 712L350 712L342 730C370 744 394 740 400 720Z" fill="#f8d6c0"/><path d="M410 800L400 716L354 726L362 800Z" fill="#f4d6db"/></g>`;
    return `<g class="lbq"><g transform="translate(300,650) scale(1.3) translate(-300,-600)">${stems}${leaves}${flowers}${wrap}${ribbon}${hands}${tag}</g></g>`;
  };
  /* petals that burst toward the camera */
  window.lilyPetals = function (n) {
    let h = '', s = 9;
    const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let i = 0; i < n; i++) {
      const a = r() * 360, dist = 500 + r() * 700, sc = 1 + r() * 2.4, spin = (r() - .5) * 720;
      const dx = Math.cos(a * Math.PI / 180) * dist, dy = Math.sin(a * Math.PI / 180) * dist;
      h += `<g transform="translate(300,400)"><path class="lpetal" d="${PETAL}" fill="${i % 3 ? '#fffaf7' : '#ffc6d8'}" stroke="#f2a9bf" stroke-width="1" style="--dx:${dx.toFixed(0)}px;--dy:${dy.toFixed(0)}px;--sc:${sc.toFixed(2)};--sp:${spin.toFixed(0)}deg;animation-delay:${(r() * .25).toFixed(2)}s"/></g>`;
    }
    return h;
  };
  /* a small lily sticker for the site */
  window.lilySticker = '<svg class="rose lilyst" viewBox="0 0 60 80" aria-hidden="true"><path d="M30 40C30 56 28 66 26 78" stroke="#5f8f45" stroke-width="3" fill="none"/><path d="M28 62c-12-6-18-2-20 2 8 2 15 2 20-2z" fill="#78a659"/>'
    + [0, 60, 120, 180, 240, 300].map((a, i) => `<g transform="translate(30,30) rotate(${a + 30 * (i % 2)}) scale(${i % 2 ? .3 : .34})"><path d="${PETAL}" fill="${i % 2 ? '#fff6f8' : '#ffd0de'}" stroke="#e98fae" stroke-width="3"/></g>`).join('')
    + '<circle cx="30" cy="30" r="3" fill="#d9772f"/></svg>';
})();
