/* La cena con espectaculo, de noche y dentro. Escena de 1600 x 900. */
(function () {
  function azar(s) { return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  const B = .476;
  function svg() {
    const r = azar(77), uno = l => l[Math.floor(r() * l.length)], P = PV.persona, E = window.EQUIPO;
    const PIEL = ['#f6cfae', '#e8b48c', '#e8b48c', '#c98b62', '#8d5a3b'], PELO = ['#1f1a1a', '#5a3826', '#5a3826', '#e0b45c', '#b5502b', '#b8b4ae'];
    const ROPA = ['#e91e8c', '#ff5c35', '#00a896', '#ffd166', '#2b59c3', '#8338ec', '#f4f4f4', '#e63946', '#2a9d8f'];
    function gente(x, y, s, extra) {
      const chica = r() < .5, a = [];
      if (chica) a.push('vestido'); if (r() < .1) a.push('gorro');
      const g = uno([['abajo', 'brindis', 'copa'], ['arriba', 'arriba', null], ['cintura', 'saluda', null], ['abajo', 'brindis', 'jarra'], ['arriba', 'brindis', 'copa']]);
      return P(Object.assign({ x, y, s, ropa: uno(ROPA), piel: uno(PIEL), pelo: uno(PELO), peinado: chica ? uno(['largo', 'coleta', 'mono', 'rizado']) : uno(['corto', 'corto', 'tupe', 'rizado', 'calvo']), barba: !chica && r() < .3 ? uno(['completa', 'sombra']) : false, a, bi: g[0], bd: g[1], od: g[2], ritmo: B * uno([1, 2, 2]), delay: r() }, extra || {}));
    }
    const vela = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><circle cy="-22" r="20" fill="#ffb347" opacity=".22"><animate attributeName="r" values="17;23;17" dur="${.7 + r()}s" repeatCount="indefinite"/></circle><rect x="-3" y="-17" width="6" height="17" fill="#fff4dc"/><ellipse cy="-22" rx="3" ry="6" fill="#ffd166"><animate attributeName="ry" values="6;4;6" dur=".4s" repeatCount="indefinite"/></ellipse></g>`;
    const plato = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse rx="25" ry="7" fill="#fff"/><ellipse cy="-1" rx="17" ry="4.5" fill="#e9e4f7"/><ellipse cx="-4" cy="-3" rx="9" ry="3.5" fill="#8a4b2d"/><circle cx="8" cy="-3" r="3.5" fill="#52b788"/></g>`;
    const jarra = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-9,0L-11,-24H11L9,0Z" fill="#a4133c" stroke="#fff" stroke-width="2"/><path d="M10,-19q10,2 -1,13" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="-2" cy="-16" r="3.5" fill="#ff9f1c"/></g>`;
    const cana = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-5,0L-7,-19H7L5,0Z" fill="#f2a81d" stroke="#fff" stroke-width="1.5"/><rect x="-7" y="-22" width="14" height="5" rx="2" fill="#fff"/></g>`;
    function mesa(x, ancho, y, s) {
      let p = '', m = '';
      const hueco = 68 * s, n = Math.floor(ancho / hueco);
      for (let i = 0; i < n; i++) p += gente(x + hueco * (i + .5) + (r() - .5) * 8, y + 8, s);
      m += `<rect x="${x}" y="${y}" width="${ancho}" height="${13 * s}" rx="4" fill="#7b2cbf"/><path d="M${x + 3},${y + 13 * s}h${ancho - 6}l-6,${38 * s}h${-(ancho - 18)}z" fill="#5a189a"/>`;
      for (let px = x + 40 * s, i = 0; px < x + ancho - 36 * s; px += 50 * s, i++) m += [vela(px, y + 4, s), plato(px, y + 5, s), jarra(px, y + 4, s) + cana(px + 20 * s, y + 5, s), plato(px, y + 5, s)][i % 4];
      return p + m;
    }
    const salta = (dy, d) => `<animateTransform attributeName="transform" type="translate" values="0 0;0 ${dy};0 0" dur="${d}s" repeatCount="indefinite"/>`;
    const altavoz = x => `<g transform="translate(${x} 548)"><g>${salta(-3, B)}<rect x="-34" y="-128" width="68" height="128" rx="6" fill="#0d0d12"/>${[[-94, 16], [-42, 25]].map(([y, rr]) => `<circle cy="${y}" r="${rr}" fill="#000" stroke="#777" stroke-width="3"><animate attributeName="r" values="${rr};${rr * .82};${rr}" dur="${B}s" repeatCount="indefinite"/></circle><circle cy="${y}" r="${rr / 3}" fill="#444"/>`).join('')}</g></g>`;

    /* sala y telon */
    let s = `<defs><linearGradient id="sp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14062e"/><stop offset="1" stop-color="#3a1066"/></linearGradient></defs><rect width="1600" height="900" fill="url(#sp)"/>`;
    for (let x = 0; x < 1600; x += 100) s += `<rect x="${x + 8}" y="150" width="84" height="380" rx="42" fill="#ffffff08"/>`;
    s += `<rect x="290" y="96" width="1020" height="444" fill="#9d0b36"/>`;
    for (let x = 290; x < 1310; x += 60) s += `<path d="M${x},96q22,230 0,444h30q22,-214 0,-444z" fill="#7a0629"/>`;
    s += `<path d="M290,96h150q-20,200 -150,290zM1310,96h-150q20,200 150,290z" fill="#c1124a"/><path d="M270,70h1060v40q-44,44 -88,0q-44,44 -88,0q-44,44 -88,0q-44,44 -88,0q-44,44 -88,0q-44,44 -88,0q-44,44 -88,0q-44,44 -88,0q-44,44 -88,0q-44,44 -88,0q-44,44 -88,0q-44,44 -92,0z" fill="#c1124a"/>`;
    /* rotulo de bombillas */
    s += `<rect x="556" y="22" width="488" height="84" rx="18" fill="#12003e" stroke="#ffd166" stroke-width="4"/><text x="800" y="79" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="50" letter-spacing="3" fill="#fff">CENA Y ESPECTÁCULO</text>`;
    for (let i = 0; i < 46; i++) { const arriba = i < 23, x = 572 + (i % 23) * 20.7; s += `<circle cx="${x}" cy="${arriba ? 22 : 106}" r="5" fill="#ffd166"><animate attributeName="opacity" values="1;.2;1" dur="${B * 2}s" begin="-${(i % 2) * B}s" repeatCount="indefinite"/></circle>`; }
    /* escenario */
    s += `<path d="M300,520H1300L1370,585H230Z" fill="#c98b4a"/><rect x="230" y="585" width="1140" height="30" fill="#5a2d14"/>`;
    for (let x = 260; x < 1360; x += 46) s += `<circle cx="${x}" cy="600" r="7" fill="${['#ffd166', '#ff5c8a', '#00c4b4'][Math.floor(x / 46) % 3]}"><animate attributeName="opacity" values="1;.25;1" dur="${B}s" begin="-${(x % 92) / 92}s" repeatCount="indefinite"/></circle>`;
    /* focos */
    [[360, '#ffd166', -30, 8, 0], [620, '#ff5c8a', 24, -16, 1], [980, '#00c4b4', -22, 20, .5], [1240, '#c77dff', 30, -8, 1.6]].forEach(([x, c, a, b, d]) => { s += `<g><animateTransform attributeName="transform" type="rotate" values="${a} ${x} 100;${b} ${x} 100;${a} ${x} 100" dur="3.8s" begin="-${d}s" repeatCount="indefinite"/><path d="M${x - 7},100L${x - 80},570H${x + 80}L${x + 7},100Z" fill="${c}" opacity=".2"/></g><circle cx="${x}" cy="100" r="13" fill="${c}"/>`; });
    s += `<g transform="translate(800 165)"><path d="M0,-59V-30" stroke="#aaa" stroke-width="2"/><circle r="30" fill="#cfd8ea"/><g stroke="#8b97b5" stroke-width="2" fill="none"><ellipse rx="13" ry="30"/><path d="M-30,0H30M-25,-16H25M-25,16H25"/></g>${[[-70, 14], [64, -8], [-44, 62], [52, 58], [-100, -20], [100, 34]].map((c, i) => `<circle cx="${c[0]}" cy="${c[1]}" r="4" fill="#fff"><animate attributeName="opacity" values="0;1;0" dur="1.1s" begin="-${i * .19}s" repeatCount="indefinite"/></circle>`).join('')}</g>`;

    /* DJ y altavoces */
    s += altavoz(176) + altavoz(1554);
    s += P(Object.assign({}, E.jefe, { x: 1400, y: 524, s: 1.5, a: ['camisa', 'cascos'], bi: 'frente', bd: 'arriba', ritmo: B }));
    s += `<rect x="1318" y="486" width="190" height="62" rx="8" fill="#23232b" stroke="#00c4b4" stroke-width="3"/><text x="1413" y="527" text-anchor="middle" font-family="'Bebas Neue',sans-serif" font-size="30" fill="#fff">DJ PAUL</text>`;

    /* el show: bailarines, presentador y juegos con el publico */
    const artista = (x, o) => P(Object.assign({ x, y: 560, s: 1.4, piernas: true, ritmo: B }, o));
    s += artista(430, { ropa: '#12003e', piel: '#e8b48c', pelo: '#1f1a1a', a: ['chistera', 'pajarita'], bi: 'cintura', bd: 'saluda' });
    s += artista(590, { ropa: '#ffd166', piel: '#f6cfae', pelo: '#e0b45c', peinado: 'largo', a: ['vestido', 'tiara'], bi: 'arriba', bd: 'cintura', delay: .2 });
    s += artista(790, { y: 556, s: 1.7, ropa: '#e91e8c', piel: '#c98b62', pelo: '#1f1a1a', peinado: 'mono', a: ['plumas', 'vestido'], bi: 'arriba', bd: 'arriba' });
    s += artista(985, { ropa: '#00c4b4', piel: '#8d5a3b', pelo: '#1f1a1a', peinado: 'rizado', a: ['vestido', 'tiara'], bi: 'cintura', bd: 'arriba', delay: .35 });
    s += P(Object.assign({}, E.kike, { x: 1140, y: 562, s: 1.55, piernas: true, a: ['camiseta', 'cruz', 'canta'], bi: 'arriba', bd: 'boca', od: 'micro', ritmo: B }));
    for (let i = 0; i < 4; i++) s += `<g opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.9s" begin="-${i * .47}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;${i % 2 ? 26 : -30} -70" dur="1.9s" begin="-${i * .47}s" repeatCount="indefinite"/><g transform="translate(${i % 2 ? 1196 : 1084} 420)" fill="${i % 2 ? '#ffd166' : '#fff'}"><circle r="8"/><rect x="5" y="-28" width="4" height="28"/><path d="M9,-28q16,4 11,20q0,-10 -11,-10z"/></g></g>`;

    /* sala: mesas, camareros y publico */
    s += mesa(560, 480, 716, .92);
    s += mesa(-30, 530, 758, 1.22) + mesa(1100, 530, 758, 1.22);
    s += P(Object.assign({}, E.mayuli, { x: 535, y: 818, s: 1.45, piernas: true, a: ['delantal', 'aros', 'sonrisa'], bi: 'cintura', bd: 'arriba', ritmo: B * 2 }));
    s += P(Object.assign({}, E.cristiane, { x: 1068, y: 818, s: 1.45, piernas: true, a: ['delantal', 'sonrisa'], bi: 'arriba', bd: 'cintura', ritmo: B * 2 }));
    for (let i = 0; i < 9; i++) {
      const x = 70 + i * 185 + (r() - .5) * 40;
      s += gente(x, 985 + r() * 25, 1.75, { espaldas: true, bi: uno(['arriba', 'abajo']), bd: 'arriba', od: uno(['copa', null, 'servilleta']), oi: null });
    }
    for (let i = 0; i < 80; i++) { const x = r() * 1600, d = 3.5 + r() * 4, b = r() * 7; s += `<g><animateTransform attributeName="transform" type="translate" values="0 -30;${r() * 60 - 30} 950" dur="${d}s" begin="-${b}s" repeatCount="indefinite"/><rect x="${x}" width="7" height="12" rx="2" fill="${uno(['#ffd166', '#ff5c8a', '#00c4b4', '#fff', '#c77dff'])}" transform="rotate(${r() * 90} ${x} 0)"/></g>`; }
    return s;
  }
  window.SALON = { svg };
})();
