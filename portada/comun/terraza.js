/* La terraza: comida con charanga y DJ. Escena de 1600 x 900. */
(function () {
  function azar(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  const B = .476;   /* un golpe de la charanga, en segundos */
  function svg() {
    const r = azar(20), uno = l => l[Math.floor(r() * l.length)], P = PV.persona;
    const PIEL = ['#f6cfae', '#e8b48c', '#e8b48c', '#c98b62', '#8d5a3b'], PELO = ['#1f1a1a', '#5a3826', '#5a3826', '#e0b45c', '#b5502b', '#b8b4ae'];
    const ROPA = ['#e91e8c', '#ff5c35', '#00a896', '#ffd166', '#2b59c3', '#8338ec', '#ffffff', '#e63946', '#2a9d8f', '#1d3557'];
    function comensal(x, y, s, extra) {
      const chica = r() < .5, a = [];
      if (chica) a.push('vestido'); if (r() < .22) a.push('gafassol'); if (r() < .08) a.push('gorro');
      const gesto = uno([['arriba', 'brindis', 'jarra'], ['arriba', 'arriba', null], ['abajo', 'brindis', 'copa'], ['arriba', 'arriba', 'servilleta'], ['cintura', 'saluda', null], ['abajo', 'brindis', 'jarra']]);
      return P(Object.assign({ x, y, s, ropa: uno(ROPA), piel: uno(PIEL), pelo: uno(PELO), peinado: chica ? uno(['largo', 'coleta', 'mono', 'rizado']) : uno(['corto', 'corto', 'tupe', 'rizado', 'calvo']), barba: !chica && r() < .3 ? uno(['completa', 'sombra', 'perilla']) : false, a, bi: gesto[0], bd: gesto[1], od: gesto[2], ritmo: B * uno([1, 1, 2]), delay: r() }, extra || {}));
    }
    const paella = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse rx="34" ry="9" fill="#333"/><ellipse cy="-1.5" rx="29" ry="6.5" fill="#f3b61f"/><g fill="#e4572e"><ellipse cx="-13" cy="-2" rx="6" ry="2.2"/><ellipse cx="10" rx="6" ry="2.2"/></g><g fill="#3a7d44"><circle cx="-1" cy="-3" r="2.3"/><circle cx="17" cy="-3" r="2.3"/></g><path d="M-33,0h-8M33,0h8" stroke="#333" stroke-width="4" stroke-linecap="round"/></g>`;
    const jarraS = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-9,0L-11,-24H11L9,0Z" fill="#a4133c" stroke="#fff" stroke-width="2"/><path d="M10,-19q10,2 -1,13" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="-3" cy="-17" r="3.5" fill="#ff9f1c"/><circle cx="4" cy="-9" r="3" fill="#ffd166"/></g>`;
    const ensalada = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-17,-6q17,18 34,0z" fill="#fff"/><g fill="#52b788"><circle cx="-8" cy="-7" r="6"/><circle cx="4" cy="-9" r="7"/></g><circle cx="10" cy="-7" r="4" fill="#e63946"/></g>`;
    const cana = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-5,0L-7,-19H7L5,0Z" fill="#f2a81d" stroke="#fff" stroke-width="1.5"/><rect x="-7" y="-22" width="14" height="5" rx="2" fill="#fff"/></g>`;

    function mesa(x, ancho, y, s) {
      let s1 = '', s2 = '';
      const hueco = 66 * s, n = Math.floor(ancho / hueco);
      for (let i = 0; i < n; i++) {
        const px = x + hueco * (i + .5) + (r() - .5) * 8;
        const subido = r() < .14;   /* los que se ponen de pie en la silla */
        s1 += comensal(px, subido ? y - 2 : y + 8, s, subido ? { piernas: true, bi: 'arriba', bd: 'arriba', od: 'servilleta', ritmo: B } : null);
      }
      s2 += `<g fill="#6b4a2b"><rect x="${x + 16}" y="${y + 10}" width="${9 * s}" height="${60 * s}"/><rect x="${x + ancho - 24}" y="${y + 10}" width="${9 * s}" height="${60 * s}"/></g>`;
      s2 += `<rect x="${x}" y="${y}" width="${ancho}" height="${13 * s}" rx="4" fill="#fff"/><path d="M${x + 3},${y + 13 * s}h${ancho - 6}l-6,${36 * s}${Array.from({ length: Math.floor((ancho - 18) / 34) }, () => `q-17,${11 * s} -34,0`).join('')}z" fill="#f1ecfb"/>`;
      for (let px = x + 46 * s, i = 0; px < x + ancho - 40 * s; px += 54 * s, i++) {
        const c = i % 4;
        s2 += c === 0 ? paella(px, y + 3, s) : c === 1 ? jarraS(px, y + 3, s) + cana(px + 20 * s, y + 4, s) : c === 2 ? ensalada(px, y + 4, s) : cana(px - 10, y + 4, s) + cana(px + 12, y + 5, s);
      }
      return s1 + s2;
    }

    const salta = (dy, d, b) => `<animateTransform attributeName="transform" type="translate" values="0 0;0 ${dy};0 0" dur="${d}s" begin="-${b || 0}s" repeatCount="indefinite"/>`;
    const altavoz = x => `<g transform="translate(${x} 575)"><g>${salta(-3, B)}<rect x="-30" y="-112" width="60" height="112" rx="6" fill="#1b1b22"/>${[[-82, 14], [-36, 22]].map(([y, rr]) => `<circle cy="${y}" r="${rr}" fill="#000" stroke="#666" stroke-width="3"><animate attributeName="r" values="${rr};${rr * .82};${rr}" dur="${B}s" repeatCount="indefinite"/></circle><circle cy="${y}" r="${rr / 3}" fill="#444"/>`).join('')}</g></g>`;

    /* fondo: el mural del local (la barraca y el mar) y el suelo */
    let s = `<image href="comun/mural.jpg" x="0" y="0" width="1600" height="501" preserveAspectRatio="none"/>`;
    s += `<rect y="501" width="1600" height="399" fill="#d49a62"/>`;
    for (let i = -10; i <= 26; i++) s += `<path d="M${800 + (i * 100 - 800) * .55},501L${800 + (i * 100 - 800) * 1.6},900" stroke="#b77f4a" stroke-width="2"/>`;
    s += `<rect y="495" width="1600" height="10" fill="#e9d9c3"/><rect y="505" width="1600" height="5" fill="#00000022"/>`;

    /* palmeras */
    [[14, 560, 1.15], [1545, 560, 1.25]].forEach(([x, y, k]) => { s += `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0,0C-6,-90 2,-170 12,-240" stroke="#7a5a36" stroke-width="20" fill="none"/><g transform="translate(12 -240)" fill="#2f8f5b"><g><animateTransform attributeName="transform" type="rotate" values="-3;4;-3" dur="4s" repeatCount="indefinite"/>${[-150, -105, -62, -20, 25, 68, 112, 155].map(a => `<path d="M0,0q50,-34 108,4q-56,-12 -108,-4z" transform="rotate(${a})"/>`).join('')}</g></g></g>`; });

    /* DJ sobre su tarima */
    s += `<rect x="1010" y="556" width="420" height="30" rx="4" fill="#4a2f6b"/>` + altavoz(1050) + altavoz(1388);
    s += P(Object.assign({}, window.EQUIPO.jefe, { x: 1218, y: 545, s: 1.4, a: ['camisa', 'cascos'], bi: 'frente', bd: 'arriba', ritmo: B }));
    s += `<g><rect x="1110" y="508" width="216" height="62" rx="8" fill="#23232b" stroke="#e91e8c" stroke-width="3"/>${[1148, 1288].map(x => `<g transform="translate(${x} 539)"><circle r="23" fill="#000"/><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="1.4s" repeatCount="indefinite"/><path d="M0,0V-21" stroke="#ffd166" stroke-width="3"/></g><circle r="6" fill="#e91e8c"/></g>`).join('')}<text x="1218" y="547" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="27" fill="#fff">DJ PAUL</text></g>`;

    /* el boss con la paella gigante */
    const llama = (x, d) => `<path d="M${x - 11},590Q${x - 14},572 ${x},552Q${x + 14},572 ${x + 11},590Z" fill="#ff8c1a"><animate attributeName="opacity" values="1;.55;1" dur=".35s" begin="-${d}s" repeatCount="indefinite"/></path><path d="M${x - 5},590Q${x - 6},578 ${x},566Q${x + 6},578 ${x + 5},590Z" fill="#ffd166"/>`;
    s += P(Object.assign({}, window.EQUIPO.jefe, { x: 872, y: 540, s: 1.45, a: ['camisa', 'delantal'], bi: 'cintura', bd: 'frente', od: 'rasera', ritmo: B * 2 }));
    s += `<g><path d="M800,562L786,622M944,562L958,622" stroke="#3a3a44" stroke-width="7" stroke-linecap="round"/>${[830, 856, 882, 908].map((x, i) => llama(x, i * .09)).join('')}<ellipse cx="872" cy="550" rx="104" ry="27" fill="#2e2e36"/><ellipse cx="872" cy="546" rx="92" ry="21" fill="#f3b61f"/><g fill="#e4572e">${[[828, 545], [862, 555], [905, 548], [884, 536], [846, 535]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="4.5"/>`).join('')}</g><g fill="#3a7d44">${[[812, 548], [848, 549], [878, 547], [924, 543], [896, 557], [866, 531]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5"/>`).join('')}</g><path d="M768,550h-20M976,550h20" stroke="#2e2e36" stroke-width="9" stroke-linecap="round"/></g>`;
    s += `<g fill="#fff">${[836, 872, 910].map((x, i) => `<circle cx="${x}" cy="520" r="10" opacity="0"><animate attributeName="cy" values="536;420" dur="2.4s" begin="-${i * .8}s" repeatCount="indefinite"/><animate attributeName="r" values="7;20" dur="2.4s" begin="-${i * .8}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.5;0" dur="2.4s" begin="-${i * .8}s" repeatCount="indefinite"/></circle>`).join('')}</g>`;

    /* la charanga */
    const musico = (x, o) => P(Object.assign({ x, y: 578, s: 1.18, piernas: true, ropa: '#ffffff', ritmo: B }, o));
    s += musico(215, { piel: '#c98b62', pelo: '#1f1a1a', barba: 'bigote', a: ['pajarita', 'trompeta'], bi: 'boca', bd: 'boca' });
    s += musico(345, { piel: '#f6cfae', pelo: '#b5502b', peinado: 'rizado', a: ['pajarita', 'trombon'], bi: 'boca', bd: 'boca', delay: .2 });
    s += musico(482, { piel: '#e8b48c', pelo: '#5a3826', peinado: 'tupe', a: ['pajarita', 'bombo'], bi: 'frente', bd: 'saluda', od: 'baqueta', delay: .1 });
    s += musico(612, { piel: '#8d5a3b', pelo: '#1f1a1a', a: ['pajarita', 'saxo'], bi: 'boca', bd: 'frente', delay: .3 });
    s += musico(730, { piel: '#f6cfae', pelo: '#e0b45c', peinado: 'coleta', a: ['pajarita', 'caja'], bi: 'frente', bd: 'frente', delay: .15 });
    for (let i = 0; i < 9; i++) { const x = 190 + i * 72, d = i * .27; s += `<g opacity="0"><animate attributeName="opacity" values="0;1;0" dur="2.2s" begin="-${d}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;${i % 2 ? 16 : -12} -80" dur="2.2s" begin="-${d}s" repeatCount="indefinite"/><g transform="translate(${x} 450)" fill="${['#ffd166', '#e91e8c', '#ffffff'][i % 3]}"><circle r="9"/><rect x="6" y="-32" width="4.5" height="32"/><path d="M10,-32q18,4 12,22q0,-12 -12,-12z"/></g></g>`; }

    /* mesas llenas */
    s += mesa(70, 585, 684, .95) + mesa(945, 585, 684, .95);
    /* Kike cantando y la novia, en el pasillo */
    s += P(Object.assign({}, window.EQUIPO.kike, { x: 742, y: 765, s: 1.5, piernas: true, a: ['camiseta', 'cruz', 'canta'], bi: 'arriba', bd: 'boca', od: 'micro', ritmo: B }));
    for (let i = 0; i < 4; i++) s += `<g opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.9s" begin="-${i * .47}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;${i % 2 ? 26 : -30} -70" dur="1.9s" begin="-${i * .47}s" repeatCount="indefinite"/><g transform="translate(${i % 2 ? 790 : 696} 640)" fill="${i % 2 ? '#e91e8c' : '#12003e'}"><circle r="8"/><rect x="5" y="-28" width="4" height="28"/><path d="M9,-28q16,4 11,20q0,-10 -11,-10z"/></g></g>`;
    s += P({ x: 862, y: 772, s: 1.28, piernas: true, ropa: '#ffffff', piel: '#e8b48c', pelo: '#5a3826', peinado: 'largo', a: ['velo', 'tiara', 'banda', 'vestido'], bi: 'arriba', bd: 'arriba', od: 'servilleta', ritmo: B, delay: .2 });
    s += mesa(-30, 700, 838, 1.32) + mesa(930, 700, 838, 1.32);
    s += P(Object.assign({}, window.EQUIPO.mayuli, { x: 716, y: 908, s: 1.5, a: ['delantal', 'aros', 'sonrisa'], bi: 'arriba', bd: 'cintura', ritmo: B * 2 }));
    s += P(Object.assign({}, window.EQUIPO.cristiane, { x: 884, y: 912, s: 1.5, a: ['delantal', 'sonrisa'], bi: 'cintura', bd: 'saluda', ritmo: B * 2, delay: .4 }));

    /* guirnaldas de luces y confeti */
    [[0, 800, 22], [800, 1600, 22], [200, 1400, 58]].forEach(([a, b, y], k) => {
      s += `<path d="M${a},${y}Q${(a + b) / 2},${y + 120} ${b},${y}" fill="none" stroke="#3a2a4d" stroke-width="2"/>`;
      for (let i = 1; i < 16; i++) { const t = i / 16, x = a + (b - a) * t, yy = y + 240 * t * (1 - t); s += `<circle cx="${x}" cy="${yy + 6}" r="7" fill="${['#ffd166', '#ff5c8a', '#00c4b4', '#fff'][(i + k) % 4]}"><animate attributeName="opacity" values="1;.35;1" dur="${B * 2}s" begin="-${(i % 2) * B}s" repeatCount="indefinite"/></circle>`; }
    });
    for (let i = 0; i < 90; i++) { const x = r() * 1600, d = 3 + r() * 4, b = r() * 7; s += `<g><animateTransform attributeName="transform" type="translate" values="0 -30;${r() * 60 - 30} 950" dur="${d}s" begin="-${b}s" repeatCount="indefinite"/><rect x="${x}" width="7" height="12" rx="2" fill="${uno(['#ffd166', '#ff5c8a', '#00c4b4', '#fff', '#ff8c42'])}" transform="rotate(${r() * 90} ${x} 0)"/></g>`; }
    return s;
  }
  window.TERRAZA = { svg };
})();
