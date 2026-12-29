/* Geometria del edificio (mismas coordenadas que la foto, 1360 x 1014) y version dibujada. */
(function () {
  /* huecos donde vive cada ambiente: [id, x, y, ancho, alto, arco] */
  const H = [
    ['soltera', 234, 343, 50, 100, 1], ['cumple', 361, 344, 55, 89, 1], ['terraza', 495, 343, 49, 100, 1],
    ['dj', 589, 366, 117, 62, 0],
    ['soltero', 763, 343, 50, 99, 1], ['juegos', 893, 341, 55, 90, 1], ['empresa', 1031, 342, 51, 99, 1],
    ['cocina', 224, 533, 49, 101, 1], ['trompeta', 352, 533, 58, 97, 1], ['bombo', 489, 533, 49, 101, 1],
    ['espectaculo', 585, 546, 118, 79, 0],
    ['baile', 761, 533, 50, 102, 1], ['tardeo', 892, 532, 57, 98, 1], ['barra', 866, 774, 107, 151, 1],
    ['bienvenida', 598, 780, 95, 144, 0]
  ].map(([id, x, y, w, h, arco]) => ({ id, x, y, w, h, arco }));
  /* dos huecos mas, decorados con ambientes repetidos para que no quede ninguna ventana apagada */
  H.push({ id: 'sala', x: 1033, y: 533, w: 49, h: 102, arco: 1 });

  const arco = (x, y, w, h) => { const r = w / 2, a = Math.min(r, h * .3); return `M${x},${y + h}V${y + a}Q${x},${y} ${x + r},${y}Q${x + w},${y} ${x + w},${y + a}V${y + h}Z`; };
  const silueta = h => h.arco ? arco(h.x, h.y, h.w, h.h) : `M${h.x},${h.y}h${h.w}v${h.h}h${-h.w}Z`;

  const barandilla = (x, y, w, h) => {
    let s = `<g stroke="#3b3f49" stroke-width="3" fill="none"><path d="M${x},${y}h${w}M${x},${y + h}h${w}"/>`;
    for (let i = 0; i <= w; i += 11) s += `<path d="M${x + i},${y}v${h}" stroke-width="2"/>`;
    return s + '</g>';
  };
  const balconPiedra = x => `<rect x="${x}" y="433" width="140" height="52" fill="#e9e1cc"/><rect x="${x - 4}" y="482" width="148" height="12" fill="#d8ceb4"/><path d="M${x + 14},494h14l-4,22h-6ZM${x + 112},494h14l-4,22h-6Z" fill="#cfc4a6"/>` + barandilla(x + 49, 434, 42, 35);
  const balconHierro = x => `<rect x="${x - 2}" y="672" width="146" height="14" fill="#d8ceb4"/><path d="M${x + 16},686h12l-3,22h-6ZM${x + 112},686h12l-3,22h-6Z" fill="#cfc4a6"/>` + barandilla(x + 2, 630, 138, 42);

  /* ventanas con reja de la planta baja: [x, y, ancho, alto] */
  const REJAS = [[218, 746, 49, 135], [484, 746, 51, 135], [758, 746, 51, 135], [1031, 746, 51, 135]];

  function fachada() {
    let s = '';
    /* anexo y palmera */
    s += `<rect x="0" y="776" width="160" height="158" fill="#5b626d"/><rect x="30" y="814" width="96" height="120" fill="#1d2027"/><path d="M62,776v-86h88v60M62,706h88" stroke="#6b5b4a" stroke-width="4" fill="none"/>`;
    s += `<rect x="1222" y="892" width="44" height="50" rx="6" fill="#d9dde2"/><path d="M1244,894C1240,860 1242,830 1246,808" stroke="#6b4f32" stroke-width="12" fill="none"/>`;
    [[1212, 782], [1250, 800]].forEach(([cx, cy]) => { s += `<g fill="#3f7d44">`; for (let a = -100; a <= 100; a += 20) s += `<path d="M${cx},${cy}q-7,-24 0,-52q7,28 0,52Z" transform="rotate(${a} ${cx} ${cy})"/>`; s += '</g>'; });
    /* antenas */
    s += `<g stroke="#8a7060" stroke-width="3" fill="none"><path d="M573,215L588,112L604,215M577,190h24M580,165h18M583,140h12M577,190L598,165M601,190L580,165M562,150l40,-14M562,165l40,-14"/><path d="M588,112V40M970,215V135M928,196l42,-8M935,188v14M945,186v14"/></g>`;
    /* cuerpo */
    s += `<defs><pattern id="ladrillo" width="18" height="10" patternUnits="userSpaceOnUse"><rect width="18" height="10" fill="#bfe0f2"/><path d="M0,9.5H18M9,0V9.5" stroke="#a6cde6" stroke-width="1"/></pattern></defs>`;
    s += `<rect x="168" y="262" width="980" height="428" fill="url(#ladrillo)"/><rect x="155" y="690" width="996" height="245" fill="#414a55"/><rect x="150" y="885" width="1001" height="50" fill="#d3d7db"/>`;
    [205, 475, 752, 1028].forEach(x => { s += `<rect x="${x}" y="900" width="58" height="28" fill="#4a4f57"/>`; });
    /* terraza superior */
    s += `<g stroke="#4a4f59" stroke-width="2" fill="none"><path d="M215,222H590M730,218H1115M215,248H590M730,244H1115"/>`;
    for (let x = 220; x < 1110; x += 26) if (x < 580 || x > 735) s += `<path d="M${x},248L${x + 26},222M${x},222L${x + 26},248"/>`;
    s += '</g>';
    [180, 323, 452, 843, 973, 1113].forEach(x => { s += `<rect x="${x}" y="218" width="30" height="40" fill="#e9e1cc"/><rect x="${x - 4}" y="212" width="38" height="10" fill="#f3ecda"/>`; });
    s += `<path d="M584,250V212H612Q614,180 660,180Q706,180 708,212H732V250Z" fill="#efe8d6"/><circle cx="660" cy="220" r="27" fill="#fbf7ea" stroke="#cfc4a6" stroke-width="4"/><g fill="#b9ab88">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse cx="660" cy="206" rx="5" ry="12" transform="rotate(${a} 660 220)"/>`).join('')}</g>`;
    /* cornisa y azulejo */
    s += `<rect x="166" y="248" width="988" height="18" fill="#f3ecda"/><rect x="168" y="266" width="980" height="56" fill="#e9e1cc"/>`;
    for (let x = 175; x < 1150; x += 13) s += `<path d="M${x},264q6,9 12,0" fill="#8d8470"/>`;
    [[206, 110], [300, 70], [422, 76], [548, 36], [604, 30], [680, 26], [728, 34], [818, 76], [948, 80], [1086, 30]].forEach(([x, w]) => {
      s += `<g fill="#2f6fb3">`; for (let i = 0; i < w - 8; i += 16) s += `<path d="M${x + i},308q8,-22 16,0q-8,-7 -16,0Z"/><circle cx="${x + i + 8}" cy="291" r="3"/>`; s += '</g>';
    });
    /* pilastras con azulejo */
    [170, 1118].forEach(x => { s += `<rect x="${x}" y="322" width="28" height="368" fill="#e9e1cc"/><g fill="#2f6fb3">`; for (let y = 362; y < 620; y += 17) s += `<path d="M${x + 14},${y}l9,9l-9,9l-9,-9Z"/>`; s += '</g>'; });
    s += `<rect x="155" y="678" width="996" height="16" fill="#eef0f2"/>`;
    /* marcos de ventanas */
    H.forEach(h => {
      if (h.id === 'dj' || h.id === 'espectaculo') return;
      const planta = h.y > 700 ? 'baja' : 'alta';
      s += `<path d="${arco(h.x - 10, h.y - 12, h.w + 20, h.h + 18)}" fill="${planta === 'baja' ? '#cfd3d8' : '#efe8d6'}"/><path d="${silueta(h)}" fill="#2a2230"/>`;
      if (planta === 'alta') s += `<rect x="${h.x - 14}" y="${h.y + h.h + 2}" width="${h.w + 28}" height="11" fill="#e2d9c2"/><circle cx="${h.x + h.w / 2}" cy="${h.y - 13}" r="7" fill="#d8ceb4"/>`;
    });
    /* bajos: ventanales y puertas sin ambiente */
    REJAS.forEach(([x, y, w, h]) => {
      s += `<path d="${arco(x - 6, y - 7, w + 12, h + 10)}" fill="#d3d7db"/><path d="${arco(x, y, w, h)}" fill="#1f232b"/><g stroke="#e8eaee" stroke-width="3" fill="none">`;
      for (let i = 9; i < w; i += 10) s += `<path d="M${x + i},${y + 28}v${h - 28}"/>`;
      s += `<path d="M${x},${y + 28}h${w}M${x},${y + 80}h${w}"/></g>`;
    });
    /* portones con medio punto */
    [[376, 752, 51], [648, 752, 46], [920, 752, 52]].forEach(([cx, cy, r]) => {
      s += `<path d="M${cx - r - 7},${cy + 26}A${r + 7},${r + 7} 0 0 1 ${cx + r + 7},${cy + 26}Z" fill="#e8eaee"/><g stroke="#9aa1aa" stroke-width="2">`;
      for (let a = 200; a <= 340; a += 20) s += `<path d="M${cx},${cy + 20}L${cx + Math.cos(a * Math.PI / 180) * r},${cy + 20 + Math.sin(a * Math.PI / 180) * r}"/>`;
      s += `</g><circle cx="${cx}" cy="${cy}" r="11" fill="#2a2f38"/>`;
    });
    s += `<rect x="323" y="780" width="106" height="145" fill="#2a2f38"/><g stroke="#e8eaee" stroke-width="3" fill="none"><path d="M331,810h90M331,822h90M331,925V810M421,925V810">`;
    s += `</path>`; for (let x = 340; x < 420; x += 9) s += `<path d="M${x},822v102"/>`; s += '</g>';
    /* mirador de madera */
    s += `<rect x="577" y="311" width="150" height="366" rx="3" fill="#4a3226"/><rect x="570" y="475" width="156" height="15" fill="#d8ceb4"/><rect x="570" y="673" width="156" height="14" fill="#d8ceb4"/>`;
    s += `<g fill="#2c1d16"><rect x="590" y="318" width="34" height="40" rx="14"/><rect x="630" y="318" width="44" height="40" rx="6"/><rect x="680" y="318" width="34" height="40" rx="14"/><rect x="590" y="498" width="30" height="40" rx="14"/><rect x="626" y="498" width="52" height="40" rx="4"/><rect x="684" y="498" width="30" height="40" rx="14"/></g>`;
    s += `<rect x="585" y="362" width="125" height="110" fill="#2a2230"/><rect x="583" y="544" width="122" height="128" fill="#2a2230"/>`;
    s += `<rect x="571" y="309" width="162" height="9" fill="#6b4a37"/>`;
    s += barandilla(857, 630, 130, 0);
    return s;
  }

  const farola = () => `<g stroke="#3a3f48" fill="none"><path d="M437,945V552" stroke-width="7"/><path d="M437,605Q405,590 362,578M437,605Q455,592 486,578" stroke-width="5"/></g><g fill="#4b515c"><path d="M346,575q18,-6 36,4l-6,9q-18,-1 -30,-13Z"/><path d="M497,572q-13,-3 -28,6l5,9q14,-2 23,-15Z"/></g>`;

  /* lo que queda por delante de las ventanas: balcones, barandillas, carpinterias y farola */
  function delante() {
    let s = balconPiedra(310) + balconPiedra(848) + balconHierro(300) + balconHierro(850);
    s += `<g stroke="#4a3226" stroke-width="4" fill="none"><path d="M628,366v62M667,366v62M615,546v79M672,546v79"/></g>`;
    [428, 625].forEach(y => {
      s += `<rect x="582" y="${y}" width="131" height="46" fill="#3a271d"/><g stroke="#8b7260" stroke-width="2.5" fill="none">`;
      for (let x = 588; x < 700; x += 22) s += `<path d="M${x},${y + 24}q5,-16 11,-4q5,10 -3,9M${x + 22},${y + 24}q-5,16 -11,4q-5,-10 3,-9"/>`;
      s += `<path d="M582,${y + 5}h131M582,${y + 41}h131"/></g>`;
    });
    s += farola();
    return s;
  }

  window.EDIFICIO = { H, REJAS, arco, silueta, fachada, delante, farola };
})();
