/* Personajes y ambientes (SVG). Comun a las tres pruebas. */
(function () {
  const PI2 = Math.PI * 2;
  const n = v => Math.round(v * 10) / 10;
  function azar(semilla) { let s = semilla; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

  const giro = (cx, cy, a, b, dur, delay) =>
    `<animateTransform attributeName="transform" type="rotate" values="${a} ${cx} ${cy};${b} ${cx} ${cy};${a} ${cx} ${cy}" dur="${dur}s" begin="-${delay || 0}s" repeatCount="indefinite"/>`;
  const salto = (dx, dy, dur, delay) =>
    `<animateTransform attributeName="transform" type="translate" values="0 0;${dx} ${dy};0 0" dur="${dur}s" begin="-${delay || 0}s" repeatCount="indefinite"/>`;
  const parpadeo = (v, dur, delay) =>
    `<animate attributeName="opacity" values="${v}" dur="${dur}s" begin="-${delay || 0}s" repeatCount="indefinite"/>`;

  /* ---------- objetos en la mano ---------- */
  const OBJ = {
    copa: (x, y) => `<g transform="translate(${x} ${y})"><path d="M-7,-18H7L5,-7Q0,-2 -5,-7Z" fill="#f7d774" stroke="#fff" stroke-width="1.5"/><path d="M0,-4V5M-4,6H4" stroke="#fff" stroke-width="1.8"/></g>`,
    jarra: (x, y) => `<g transform="translate(${x} ${y})"><rect x="-7" y="-16" width="14" height="18" rx="2" fill="#f2a81d" stroke="#fff" stroke-width="1.4"/><path d="M7,-11q7,1 0,8" fill="none" stroke="#fff" stroke-width="2"/><path d="M-8,-16q3,-7 8,-3q5,-6 8,3Z" fill="#fff"/></g>`,
    coctel: (x, y) => `<g transform="translate(${x} ${y})"><path d="M-10,-18H10L0,-6Z" fill="#ff5c8a" stroke="#fff" stroke-width="1.4"/><path d="M0,-6V5M-5,6H5" stroke="#fff" stroke-width="1.8"/><path d="M3,-13L11,-27" stroke="#00c4b4" stroke-width="2"/><circle cx="-7" cy="-19" r="4" fill="#ffb703"/></g>`,
    micro: (x, y) => `<g transform="translate(${x} ${y}) rotate(-20)"><rect x="-2.5" y="-4" width="5" height="15" rx="2" fill="#333"/><circle cy="-8" r="6" fill="#aab" stroke="#333" stroke-width="1.5"/></g>`,
    baqueta: (x, y) => `<g transform="translate(${x} ${y})"><path d="M0,0L-11,9" stroke="#d9a86c" stroke-width="3"/><circle cx="-12" cy="10" r="4.5" fill="#fff"/></g>`,
    servilleta: (x, y) => `<g transform="translate(${x} ${y})"><g>${giro(0, 0, -30, 40, .48)}<path d="M0,0L-13,-16L-2,-21L6,-24L12,-9Z" fill="#fff"/></g></g>`,
    rasera: (x, y) => `<g transform="translate(${x} ${y})"><g>${giro(0, 0, -12, 12, .9)}<path d="M0,0L-22,26" stroke="#c9ced6" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="-24" cy="28" rx="8" ry="5" fill="#c9ced6" stroke="#7d8a96" transform="rotate(40 -24 28)"/></g></g>`,
    abanico: (x, y) => {
      let v = '', f = '';
      [-62, -37, -12, 13, 38, 63].forEach((ang, i) => {
        const t = ang * Math.PI / 180, px = n(Math.sin(t) * 34), py = n(-Math.cos(t) * 34), d = .34 + (i % 3) * .07;
        v += `<path d="M0,0L${px},${py}" stroke="#d9a441" stroke-width="1.8"/>`;
        f += `<g transform="translate(${px} ${py})"><circle r="11" fill="#ff9f1c" opacity=".28">${parpadeo('.18;.4;.18', d, i * .09)}</circle><path d="M-6,0Q-9,-10 0,-24Q2,-13 7,-10Q10,0 0,4Q-6,4 -6,0Z" fill="#ff6a00"><animate attributeName="d" values="M-6,0Q-9,-10 0,-24Q2,-13 7,-10Q10,0 0,4Q-6,4 -6,0Z;M-6,0Q-7,-12 5,-28Q3,-14 8,-8Q10,0 0,4Q-6,4 -6,0Z;M-6,0Q-9,-10 0,-24Q2,-13 7,-10Q10,0 0,4Q-6,4 -6,0Z" dur="${d}s" repeatCount="indefinite"/></path><path d="M-3,1Q-4,-6 1,-13Q6,-4 3,1Q0,4 -3,1Z" fill="#ffe066"/><circle cy="2" r="2.6" fill="#7ec8ff"/></g>`;
      });
      return `<g transform="translate(${x} ${y}) rotate(34) scale(1.5)"><path d="M-29,-16Q0,-44 29,-16M-18,-10Q0,-28 18,-10" fill="none" stroke="#d9a441" stroke-width="1.6"/>${v}<circle r="7" fill="none" stroke="#d9a441" stroke-width="2.5"/>${f}</g>`;
    },
    coctelera: (x, y) => `<g transform="translate(${x} ${y}) rotate(25)"><path d="M-6,-16H6L5,6H-5Z" fill="#cfd6dd" stroke="#7d8a96"/><rect x="-4" y="-22" width="8" height="6" fill="#9aa5b0"/></g>`
  };

  /* ---------- persona ---------- */
  function brazo(lado, pose, ropa, piel, objeto, dur, delay) {
    const P = {
      abajo:   [33, -28, 26, -4],
      arriba:  [46, -52, 37, -92],
      brindis: [42, -30, 34, -62],
      frente:  [32, -16, 10, -24],
      boca:    [40, -36, 14, -62],
      cintura: [44, -30, 20, -14],
      saluda:  [46, -40, 42, -78]
    }[pose] || [33, -28, 26, -4];
    const [cx, cy, x, y] = P, sx = 18 * lado;
    let anim = '';
    if (pose === 'arriba') anim = giro(sx, -46, -7 * lado, 9 * lado, dur * .9, delay);
    else if (pose === 'saluda') anim = giro(sx, -46, -14 * lado, 16 * lado, .8, delay);
    else if (pose === 'brindis') anim = giro(sx, -46, 0, -9 * lado, dur * 1.6, delay);
    else if (pose === 'boca' || pose === 'frente') anim = giro(sx, -46, -3, 3, dur, delay);
    return `<g>${anim}<path d="M${sx},-46Q${cx * lado},${cy} ${x * lado},${y}" fill="none" stroke="${ropa}" stroke-width="11" stroke-linecap="round"/><circle cx="${x * lado}" cy="${y}" r="6" fill="${piel}"/>${objeto ? OBJ[objeto](x * lado, y) : ''}</g>`;
  }

  function cabeza(o) {
    const { piel, pelo, peinado = 'corto', barba, gafas, a = [] } = o;
    let detras = '', delante = '';
    if (peinado === 'largo') detras += `<path d="M-23,-88Q-28,-54 -19,-48H19Q28,-54 23,-88Q18,-108 0,-108Q-18,-108 -23,-88Z" fill="${pelo}"/>`;
    if (peinado === 'coleta') detras += `<path d="M14,-100Q38,-100 30,-62Q24,-80 12,-86Z" fill="${pelo}"/>`;
    if (peinado === 'mono') detras += `<circle cy="-108" r="10" fill="${pelo}"/>`;
    if (peinado === 'rizado') for (let i = 0; i < 9; i++) { const t = Math.PI * (.95 + i * .1375); detras += `<circle cx="${n(Math.cos(t) * 20)}" cy="${n(-85 + Math.sin(t) * 20)}" r="9" fill="${pelo}"/>`; }
    const rizos = lista => lista.map(([cx, cy, rr]) => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${pelo}" stroke="#d9b45a" stroke-width="1"/>`).join('');
    if (peinado === 'peluca') detras += rizos([[-27, -94, 14], [-18, -109, 14], [-2, -116, 15], [15, -112, 14], [27, -99, 14], [32, -83, 13], [-33, -80, 13], [-31, -65, 12], [30, -67, 12], [-22, -55, 10], [22, -56, 10]]);
    if (peinado === 'coletaza') detras += `<path d="M-4,-106Q-40,-112 -36,-72Q-32,-48 -42,-14Q-24,-28 -22,-56Q-18,-84 -6,-94Z" fill="${pelo}"/><path d="M-28,-96Q-36,-70 -30,-48M-32,-44L-37,-24" stroke="#c9a268" stroke-width="1.6" fill="none"/>`;
    if (peinado === 'afro') detras += [[-24, -92, 12], [-16, -106, 12], [-3, -112, 13], [11, -110, 12], [22, -101, 12], [28, -88, 12], [-29, -79, 12], [-28, -65, 11], [28, -73, 12], [26, -59, 11], [-23, -54, 9], [21, -49, 8]].map(([cx, cy, rr]) => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${pelo}"/>`).join('');
    if (a.includes('velo')) detras += `<path d="M-14,-102Q-48,-84 -38,-24L-16,-40ZM14,-102Q48,-84 38,-24L16,-40Z" fill="#fff" opacity=".88"/>`;

    if (peinado === 'afro') delante += [[-18, -92, 6], [-13, -100, 7.5], [-4, -103, 7.5], [6, -103, 7.5], [14, -99, 7], [19, -91, 5.5]].map(([cx, cy, rr]) => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${pelo}"/>`).join('') + `<path d="M-12,-104q4,-3 7,1M3,-106q4,-3 7,1" stroke="#4a3a34" stroke-width="1.4" fill="none"/>`;
    else if (peinado === 'peluca') delante += rizos([[-19, -94, 8], [-11, -104, 10], [2, -107, 11], [14, -102, 9], [20, -93, 6]]) + `<path d="M-14,-100Q0,-112 14,-99Q2,-104 -6,-92Q-3,-100 -14,-100Z" fill="#fdeeb8"/>`;
    else if (peinado === 'coletaza') delante += `<path d="M-20,-83Q-23,-106 0,-106Q23,-106 20,-83Q16,-99 0,-99Q-16,-99 -20,-83Z" fill="${pelo}"/><path d="M-13,-100Q0,-106 13,-100" stroke="#c9a268" stroke-width="1.4" fill="none"/><circle cx="-10" cy="-106" r="5.5" fill="#e63963"/>`;
    else if (peinado === 'durag') delante += `<path d="M-21,-85Q-24,-109 0,-109Q24,-109 21,-85Q12,-95 0,-95Q-12,-95 -21,-85Z" fill="#17151a"/><path d="M-19,-92Q0,-103 19,-92M-2,-108Q3,-103 2,-96" stroke="#3b3742" stroke-width="1.5" fill="none"/>`;
    else if (peinado === 'jefe') {
      const canas = o.canas || pelo;
      delante += `<path d="M-20,-82Q-23,-103 -12,-107H12Q23,-103 20,-82L17,-94Q9,-99 0,-97Q-9,-99 -17,-94Z" fill="${pelo}"/>` +
        [[-17, -101, 5.5], [-11, -106, 6.5], [-3, -109, 7], [6, -109.5, 7], [13, -106, 6], [18, -100, 4.5]].map(([cx, cy, rr]) => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${pelo}"/>`).join('') +
        `<path d="M-20,-81Q-23,-95 -17,-100L-16,-86ZM20,-81Q23,-95 17,-100L16,-86Z" fill="${canas}"/><path d="M-8,-110q3,-3 6,0M5,-111q3,-2 5,1" stroke="${canas}" stroke-width="1.4" fill="none"/>`;
    }
    else if (peinado === 'tupe') delante += `<path d="M-20,-86Q-22,-108 0,-106Q4,-118 22,-106Q26,-96 20,-86Q14,-99 -2,-98Q-16,-97 -20,-86Z" fill="${pelo}"/>`;
    else if (peinado !== 'calvo') delante += `<path d="M-20,-83Q-23,-105 0,-105Q23,-105 20,-83Q14,-96 4,-97Q-6,-88 -20,-83Z" fill="${pelo}"/>`;

    let cara = `<g fill="#2a1c18"><ellipse cx="-7" cy="-83" rx="2.6" ry="3.2"/><ellipse cx="7" cy="-83" rx="2.6" ry="3.2"/></g>` +
      `<g fill="#ff7a7a" opacity=".35"><circle cx="-11" cy="-75" r="3.6"/><circle cx="11" cy="-75" r="3.6"/></g>` +
      `<path d="M-7,-74Q0,-66 7,-74Z" fill="#7a2230"/>`;
    if (o.ojos) cara += `<g fill="${o.ojos}"><circle cx="-7" cy="-83" r="2.3"/><circle cx="7" cy="-83" r="2.3"/></g><g fill="#14202a"><circle cx="-7" cy="-83" r="1.1"/><circle cx="7" cy="-83" r="1.1"/></g><path d="M-12,-89q5,-2.5 9,0M3,-89q4,-2.5 9,0" stroke="${pelo}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    if (barba === 'canosa') cara = `<path d="M-19,-80Q-17,-60 0,-58Q17,-60 19,-80Q13,-70 8,-74Q0,-79 -8,-74Q-13,-70 -19,-80Z" fill="${o.canas || pelo}" opacity=".85"/>` + cara + `<path d="M-9,-74Q-4,-78 0,-76Q4,-78 9,-74" stroke="${o.canas || pelo}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    if (barba === 'poblada') cara = `<path d="M-19,-83Q-20,-56 0,-52Q20,-56 19,-83Q14,-72 9,-77Q0,-81 -9,-77Q-14,-72 -19,-83Z" fill="${pelo}"/>` + cara + `<path d="M-10,-75Q-5,-79 0,-77Q5,-79 10,-75" stroke="${pelo}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    if (a.includes('maquillaje')) cara += `<path d="M-12,-87q5,-4 10,0M2,-87q5,-4 10,0" stroke="${o.sombra || '#8a5a86'}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-6,-73Q-3,-76 0,-74Q3,-76 6,-73Q0,-65 -6,-73Z" fill="#c8102e"/>`;
    if (a.includes('sopla')) cara += `<ellipse cy="-71" rx="9" ry="6" fill="${barba ? pelo : piel}"/><ellipse cy="-71" rx="3.4" ry="4" fill="#7a2230" stroke="#c96a6a" stroke-width="1.2"/><g fill="#ff7a7a" opacity=".45"><circle cx="-11" cy="-74" r="5.5"/><circle cx="11" cy="-74" r="5.5"/></g>`;
    if (a.includes('aros')) cara += `<g fill="none" stroke="#e9b21e" stroke-width="2.4"><circle cx="-20" cy="-72" r="5"/><circle cx="20" cy="-72" r="5"/></g>`;
    if (o.mechas) delante += `<path d="M-19,-88Q-24,-70 -18,-52M19,-88Q24,-70 18,-52M-15,-95Q-20,-90 -21,-80" stroke="${o.mechas}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    if (a.includes('sonrisa')) cara += `<path d="M-8,-74Q0,-64 8,-74Z" fill="#7a2230"/><path d="M-7,-73.5H7Q4,-70 0,-70Q-4,-70 -7,-73.5Z" fill="#fff"/>`;
    if (a.includes('canta')) cara += `<ellipse cy="-70" rx="5.5" ry="6" fill="#4a1420" stroke="#c96a6a" stroke-width="1.2"><animate attributeName="ry" values="6.5;2.5;5;3;6.5" dur=".95s" repeatCount="indefinite"/></ellipse><path d="M-4,-74Q0,-72 4,-74" stroke="#fff" stroke-width="2" fill="none"/>`;
    if (barba === 'completa') cara = `<path d="M-19,-82Q-18,-58 0,-57Q18,-58 19,-82Q14,-72 8,-76Q0,-80 -8,-76Q-14,-72 -19,-82Z" fill="${pelo}"/>` + cara;
    if (barba === 'sombra') cara = `<path d="M-18,-78Q-16,-60 0,-59Q16,-60 18,-78Q8,-66 0,-68Q-8,-66 -18,-78Z" fill="${pelo}" opacity=".28"/>` + cara;
    if (barba === 'perilla') cara += `<path d="M-6,-67Q0,-58 6,-67Q0,-63 -6,-67Z" fill="${pelo}" stroke="${pelo}" stroke-width="3"/>`;
    if (barba === 'bigote') cara += `<path d="M-10,-73Q-5,-80 0,-76Q5,-80 10,-73Q4,-74 0,-73Q-4,-74 -10,-73Z" fill="${pelo}"/>`;
    if (gafas) cara += `<g fill="none" stroke="#2a1c18" stroke-width="1.8"><circle cx="-7.5" cy="-83" r="6"/><circle cx="7.5" cy="-83" r="6"/><path d="M-1.5,-83h3"/></g>`;
    if (a.includes('gafassol')) cara += `<g fill="#111"><rect x="-15" y="-88" width="13" height="9" rx="4"/><rect x="2" y="-88" width="13" height="9" rx="4"/><rect x="-3" y="-86" width="6" height="2"/></g>`;

    let arriba = '';
    if (a.includes('gorro')) arriba += `<path d="M-13,-100L13,-100L3,-132Z" fill="#e91e8c"/><path d="M-8,-108L10,-109M-3,-119L7,-119" stroke="#ffd166" stroke-width="3"/><circle cx="3" cy="-133" r="5" fill="#ffd166"/>`;
    if (a.includes('corona')) arriba += `<path d="M-15,-101L-18,-120L-8,-111L0,-124L8,-111L18,-120L15,-101Z" fill="#ffc83d" stroke="#b77d00"/>`;
    if (a.includes('tiara')) arriba += `<path d="M-13,-102L-8,-110L-4,-104L0,-113L4,-104L8,-110L13,-102Z" fill="#ffe58a"/>`;
    if (a.includes('chef')) arriba += `<g fill="#fff" stroke="#d5d5d5"><circle cx="-12" cy="-115" r="10"/><circle cx="12" cy="-115" r="10"/><circle cy="-120" r="13"/><rect x="-16" y="-111" width="32" height="12" rx="2"/></g>`;
    if (a.includes('cascos')) arriba += `<path d="M-23,-84Q-24,-112 0,-111Q24,-112 23,-84" fill="none" stroke="#222" stroke-width="5"/><rect x="-28" y="-91" width="10" height="17" rx="4" fill="#e91e8c"/><rect x="18" y="-91" width="10" height="17" rx="4" fill="#e91e8c"/>`;
    if (a.includes('chistera')) arriba += `<rect x="-14" y="-130" width="28" height="29" fill="#1b1430"/><rect x="-22" y="-103" width="44" height="6" rx="3" fill="#1b1430"/><rect x="-14" y="-110" width="28" height="6" fill="#ff5c35"/>`;
    if (a.includes('plumas')) for (let i = -3; i <= 3; i++) arriba += `<g transform="rotate(${i * 22} 0 -92)"><ellipse cy="-124" rx="7" ry="20" fill="${['#e91e8c', '#ff8c42', '#00c4b4', '#ffd166'][Math.abs(i)]}"/></g>`;
    if (a.includes('plumas')) arriba += `<rect x="-19" y="-106" width="38" height="7" rx="3" fill="#ffd166"/>`;

    if (o.espaldas) return detras + `<rect x="-6" y="-68" width="12" height="13" fill="${piel}"/><g fill="${piel}"><circle cx="-20" cy="-81" r="4.5"/><circle cx="20" cy="-81" r="4.5"/><circle cy="-82" r="20"/></g>` + (peinado === 'calvo' ? '' : `<ellipse cy="-86" rx="21" ry="19" fill="${pelo}"/>`) + arriba;

    return detras +
      `<rect x="-6" y="-68" width="12" height="13" fill="${piel}"/>` +
      `<g fill="${piel}"><circle cx="-20" cy="-81" r="4.5"/><circle cx="20" cy="-81" r="4.5"/><circle cy="-82" r="20"/></g>` +
      cara + delante + arriba;
  }

  function persona(o) {
    const { x, y, s = 1, ropa = '#2b0080', piel = '#e8b48c', pelo = '#3a2418', a = [], bi = 'abajo', bd = 'abajo', oi, od, piernas, delay = 0, ritmo = 1.2 } = o;
    let torso = `<path d="M-22,2L-21,-42Q-19,-59 0,-59Q19,-59 21,-42L22,2Z" fill="${ropa}"/>`;
    if (a.includes('vestido')) torso += `<path d="M-9,-59Q0,-44 9,-59Z" fill="${piel}"/>`;
    if (a.includes('corbata')) torso += `<path d="M-9,-59L0,-48L9,-59Z" fill="#fff"/><path d="M-3,-50H3L6,-20L0,-13L-6,-20Z" fill="#e91e8c"/>`;
    if (a.includes('pajarita')) torso += `<path d="M-9,-59L0,-46L9,-59Z" fill="#fff"/><path d="M-9,-58L0,-53L9,-58V-49L0,-53L-9,-49Z" fill="#c1121f"/>`;
    if (a.includes('camisa')) torso += `<path d="M-8,-59L0,-44L8,-59Z" fill="${piel}"/><path d="M-9,-60L-13,-49L-3,-47L0,-44ZM9,-60L13,-49L3,-47L0,-44Z" fill="#fff" stroke="#c3d0e4" stroke-width="1.2"/><path d="M0,-44V2" stroke="#c3d0e4" stroke-width="1.2"/><g fill="#b4c2da"><circle cx="3" cy="-33" r="1.5"/><circle cx="3" cy="-20" r="1.5"/><circle cx="3" cy="-7" r="1.5"/></g>`;
    if (a.includes('camiseta')) torso += `<path d="M-9,-59Q0,-49 9,-59Z" fill="${piel}"/><path d="M-10,-59Q0,-47 10,-59" fill="none" stroke="#3d3a48" stroke-width="2"/>`;
    if (a.includes('traje')) torso += `<path d="M-10,-59L0,-28L10,-59Z" fill="#fff"/>` +
      (o.corbata ? `<path d="M-3,-55h6l-1.5,5l3,15l-4.5,6l-4.5,-6l3,-15z" fill="${o.corbata}"/>` : `<path d="M-6,-59L0,-46L6,-59Z" fill="${piel}"/>`) +
      `<path d="M-10,-59L-15,-45L-9,-43L0,-28ZM10,-59L15,-45L9,-43L0,-28Z" fill="#00000040" stroke="#ffffff55" stroke-width="1"/><circle cy="-19" r="2" fill="#ffffffaa"/><circle cy="-9" r="2" fill="#ffffffaa"/>`;
    if (a.includes('cruz')) torso += `<path d="M-7,-56L0,-45L7,-56" fill="none" stroke="#c9d0dc" stroke-width="1.2"/><path d="M0,-45V-37M-3,-42.5H3" stroke="#e6ebf3" stroke-width="2.3" stroke-linecap="round"/>`;
    if (a.includes('delantal')) torso += `<path d="M-13,-38H13L17,2H-17Z" fill="#c1121f"/><path d="M-13,-38L-7,-57M13,-38L7,-57" stroke="#c1121f" stroke-width="2.5"/>`;
    if (a.includes('chef')) torso += `<g fill="#999"><circle cx="-6" cy="-36" r="2"/><circle cx="6" cy="-36" r="2"/><circle cx="-6" cy="-22" r="2"/><circle cx="6" cy="-22" r="2"/></g>`;
    if (a.includes('banda')) torso += `<path d="M-20,-48L-10,-56L22,-10V4L14,2Z" fill="#ff3d9a"/><path d="M-15,-52L18,-4" stroke="#ffd166" stroke-width="1.5" stroke-dasharray="3 3"/>`;

    const flecos = a.includes('flecos');
    if (flecos) {
      torso = `<path d="M-22,2L-21,-42Q-19,-59 0,-59Q19,-59 21,-42L22,2Z" fill="${piel}"/><path d="M-22,2L-19,-38Q-9,-42 -6,-59Q0,-50 6,-59Q9,-42 19,-38L22,2Z" fill="${ropa}"/>`;
      let tiras = '';
      for (let i = 0, fx = -23; fx <= 23; fx += 3.2, i++) tiras += `<path d="M${n(fx)},-8L${n(fx * 1.14)},${13 + (i % 2) * 5}" stroke="${ropa}" stroke-width="2.4" stroke-linecap="round"/>`;
      for (let i = 0, fx = -18; fx <= 18; fx += 4, i++) tiras += `<path d="M${fx},-27L${n(fx * 1.08)},${-13 + (i % 2) * 3}" stroke="#ffffff" stroke-opacity=".28" stroke-width="1.2"/>`;
      torso += `<g>${giro(0, -12, -3, 3, ritmo, delay)}${tiras}</g>`;
      [[-9, -34], [6, -40], [13, -24], [-14, -18], [1, -20], [9, -8], [-6, -46]].forEach(([cx, cy], i) => { torso += `<circle cx="${cx}" cy="${cy}" r="1.3" fill="#fff">${parpadeo('1;.15;1', .9, i * .13)}</circle>`; });
    }
    let delante = '';
    if (a.includes('gargantilla')) delante += `<path d="M-7,-61Q0,-57 7,-61" fill="none" stroke="#e6ebf3" stroke-width="3.5" stroke-linecap="round"/>`;
    if (a.includes('trompeta')) delante += `<g transform="translate(2 -71) rotate(-12)"><path d="M0,-2H30Q36,-4 42,-12V14Q36,6 30,4H0Z" fill="#ffc83d" stroke="#a87400"/><path d="M10,4v8h14V4" fill="none" stroke="#c99200" stroke-width="3"/><path d="M13,-2v-7M19,-2v-7M25,-2v-7" stroke="#a87400" stroke-width="3"/></g>`;
    if (a.includes('bombo')) delante += `<g>${salto(0, 2, .5, delay)}<circle cy="-20" r="28" fill="#c1121f"/><circle cy="-20" r="21" fill="#fff4dc"/><path d="M-20,-40L20,0M20,-40L-20,0" stroke="#e0b45c" stroke-width="1.5"/></g>`;
    if (a.includes('tarta')) {
      delante += `<g transform="translate(0 -16)"><ellipse cy="4" rx="27" ry="5" fill="#eee"/><rect x="-22" y="-14" width="44" height="18" rx="3" fill="#7a4326"/><rect x="-22" y="-16" width="44" height="7" rx="3" fill="#ff8ab3"/>`;
      for (let i = -2; i <= 2; i++) delante += `<rect x="${i * 8 - 1.5}" y="-27" width="3" height="11" fill="#fff"/><ellipse cx="${i * 8}" cy="-31" rx="2.8" ry="5" fill="#ffb703">${parpadeo('1;.55;1', .35, i * .07 + .2)}</ellipse>`;
      delante += `</g>`;
    }
    if (a.includes('paella')) delante += `<g transform="translate(4 -20)"><g>${giro(0, 0, -5, 5, .9, delay)}<ellipse rx="36" ry="10" fill="#333"/><ellipse cy="-2" rx="31" ry="7.5" fill="#f3b61f"/><g fill="#e4572e"><ellipse cx="-14" cy="-3" rx="6" ry="2.5"/><ellipse cx="9" cy="0" rx="6" ry="2.5"/></g><g fill="#3a7d44"><circle cx="-2" cy="-4" r="2.5"/><circle cx="17" cy="-4" r="2.5"/><circle cx="-22" cy="0" r="2"/></g><path d="M36,0h15" stroke="#333" stroke-width="5" stroke-linecap="round"/></g></g>`;

    if (a.includes('trombon')) delante += `<g transform="translate(2 -71) rotate(6)" fill="none" stroke="#ffc83d" stroke-width="3.5"><path d="M0,0H46q9,0 9,8t-9,8H12M0,0h-6M22,0v-14h-22"/><path d="M-2,-14l-16,-8v18z" fill="#ffc83d"/></g>`;
    if (a.includes('saxo')) delante += `<g transform="translate(3 -70)"><path d="M0,0Q12,4 12,18V34Q12,48 24,46Q34,42 30,28" fill="none" stroke="#e9b21e" stroke-width="7" stroke-linecap="round"/><ellipse cx="30" cy="25" rx="9" ry="5" fill="#ffd866" stroke="#a87400"/></g>`;
    if (a.includes('caja')) delante += `<g transform="translate(0 -14)"><rect x="-22" y="-10" width="44" height="22" rx="3" fill="#1d3557"/><ellipse cy="-10" rx="22" ry="6" fill="#fff4dc"/><path d="M-20,-6L-10,10L0,-4L10,10L20,-6" stroke="#ffd166" fill="none" stroke-width="1.5"/><g stroke="#e9c48c" stroke-width="3" stroke-linecap="round"><path d="M-26,-30L-6,-11">${giro(-26, -30, -14, 14, .24)}</path><path d="M26,-30L6,-11">${giro(26, -30, 14, -14, .24)}</path></g></g>`;

    let pez = '';
    if (a.includes('pez')) pez = `<g transform="translate(-3 -40)"><g>${giro(0, 0, -4, 4, 1.6, delay)}<g fill="#ff6a1a" stroke="#ffc928" stroke-width="2.5" stroke-linejoin="round"><path d="M-14,0Q-30,-20 -36,-14Q-29,-7 -33,0Q-29,7 -36,14Q-30,20 -14,4Z"/><path d="M-10,-10Q-12,-27 2,-22Q10,-25 12,-12Z"/></g><ellipse cx="3" cy="0" rx="22" ry="15" fill="#ff7a1a"/><circle cx="14" cy="-3" r="8" fill="#e8331a"/><circle cx="14" cy="-3" r="5" fill="#fff"/><circle cx="15" cy="-3" r="2.8" fill="#111"/><path d="M-2,11Q2,22 11,13Z" fill="#ff6a1a" stroke="#ffc928" stroke-width="2.5"/></g></g><g fill="${piel}"><circle cx="-12" cy="-30" r="5.5"/><circle cx="9" cy="-27" r="5.5"/></g>`;
    const cuerpo = `<g transform="translate(0 ${piernas ? -34 : 0})">${torso}${cabeza(Object.assign({}, o, { piel, pelo }))}${brazo(-1, bi, flecos ? piel : ropa, piel, oi, ritmo, delay)}${delante}${brazo(1, bd, flecos ? piel : ropa, piel, od, ritmo, delay + .3)}${pez}</g>`;
    let abajo = '';
    if (piernas) abajo = `<path d="M-10,-36L-12,-3M10,-36L12,-3" stroke="${a.includes('vestido') || flecos ? piel : '#26233a'}" stroke-width="12" stroke-linecap="round"/>` +
      (a.includes('vestido') ? `<path d="M-21,-36H21L30,-8H-30Z" fill="${ropa}"/>` : '') +
      `<g fill="#17131f"><ellipse cx="-15" cy="0" rx="9" ry="4.5"/><ellipse cx="15" cy="0" rx="9" ry="4.5"/></g>`;
    return `<g transform="translate(${n(x)} ${n(y)}) scale(${s})">${abajo}<g>${salto(0, -4, ritmo, delay)}${cuerpo}</g></g>`;
  }

  /* persona del equipo: rasgos de equipo.js + puesta en escena */
  const del = (quien, escena) => persona(Object.assign({}, window.EQUIPO[quien], escena, { a: escena.a || [] }));

  /* ---------- decorado ---------- */
  const pared = (W, c1, c2) => `<rect width="${W}" height="160" fill="${c1}"/><rect y="104" width="${W}" height="56" fill="${c2}"/>`;
  function guirnalda(W, y = 8) {
    const col = ['#ffd166', '#ff5c8a', '#00c4b4', '#fff'];
    let p = `M0,${y}`, l = '';
    for (let x = 0, i = 0; x < W; x += 40) {
      p += `Q${x + 20},${y + 16} ${x + 40},${y}`;
      for (let k = 1; k < 4; k++, i++) l += `<circle cx="${x + k * 10}" cy="${y + (k === 2 ? 11 : 8)}" r="3.4" fill="${col[i % 4]}">${parpadeo('1;.35;1', 1.4, i * .23)}</circle>`;
    }
    return `<path d="${p}" fill="none" stroke="#00000055" stroke-width="1"/>${l}`;
  }
  function confeti(W, q, semilla) {
    const r = azar(semilla), col = ['#ffd166', '#ff5c8a', '#00c4b4', '#fff', '#ff8c42'];
    let s = '';
    for (let i = 0; i < q; i++) {
      const x = n(r() * W), d = n(2 + r() * 2.5), b = n(r() * 4);
      s += `<g><animateTransform attributeName="transform" type="translate" values="0 -20;${n(r() * 16 - 8)} 180" dur="${d}s" begin="-${b}s" repeatCount="indefinite"/><rect x="${x}" width="4" height="7" rx="1" fill="${col[i % 5]}" transform="rotate(${n(r() * 90)} ${x} 0)"/></g>`;
    }
    return s;
  }
  const globo = (x, y, c, d) => `<g>${salto(0, -6, 2.6, d)}<path d="M${x},${y + 13}q-6,18 2,36" fill="none" stroke="#ffffffaa"/><ellipse cx="${x}" cy="${y}" rx="11" ry="13.5" fill="${c}"/><ellipse cx="${x - 4}" cy="${y - 5}" rx="2.5" ry="4" fill="#fff" opacity=".55"/></g>`;
  const nota = (x, y, c, d) => `<g opacity="0"><animate attributeName="opacity" values="0;1;0" dur="2s" begin="-${d}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;6 -34" dur="2s" begin="-${d}s" repeatCount="indefinite"/><g transform="translate(${x} ${y})" fill="${c}"><circle r="4.5"/><rect x="3" y="-16" width="2.2" height="16"/><path d="M5,-16q9,2 6,11q0,-6 -6,-6z"/></g></g>`;
  const foco = (x, c, a, b, d) => `<g style="mix-blend-mode:screen">${giro(x, -6, a, b, 3, d)}<path d="M${x - 4},-6L${x - 30},175H${x + 30}L${x + 4},-6Z" fill="${c}" opacity=".28"/></g>`;
  const mar = W => `<rect width="${W}" height="160" fill="#ff9e6d"/><rect width="${W}" height="55" fill="#8f6bb5"/><circle cx="${W * .72}" cy="84" r="20" fill="#ffd166"/><rect y="90" width="${W}" height="70" fill="#1f6f9c"/><g stroke="#ffd16699" stroke-width="2">${[98, 108, 120].map((y, i) => `<path d="M${W * .72 - 20 + i * 4},${y}h${40 - i * 8}">${parpadeo('1;.3;1', 1.6, i * .4)}</path>`).join('')}</g><g transform="translate(${W * .2} 92)"><g>${salto(3, 1, 3)}<path d="M-9,0H11L7,5H-6Z" fill="#fff"/><path d="M0,-1V-20L10,-3Z" fill="#fff"/></g></g>`;
  const mesa = W => `<rect x="${W * .06}" y="140" width="${W * .88}" height="8" rx="3" fill="#fff"/><path d="M${W * .08},147H${W * .92}L${W * .9},160H${W * .1}Z" fill="#e8e2f5"/>`;
  function eq(W) { const r = azar(9); let s = ''; for (let x = 4; x < W - 4; x += 11) s += `<rect x="${x}" width="7" y="60" height="40" rx="2" fill="${x % 22 < 11 ? '#00c4b4' : '#e91e8c'}" opacity=".55"><animate attributeName="height" values="${n(10 + r() * 20)};${n(30 + r() * 30)};${n(10 + r() * 20)}" dur="${n(.45 + r() * .5)}s" repeatCount="indefinite"/><animate attributeName="y" values="90;60;90" dur="${n(.45 + r() * .5)}s" repeatCount="indefinite"/></rect>`; return s; }

  /* reparto: protagonista en el centro y, si hay sitio, acompanantes a los lados */
  function reparto(W, o, principal, extras) {
    const y = o.sala ? 152 : 162, s = o.sala ? .82 : 1, piernas = !!o.sala;
    let out = '';
    if (W >= 130) {
      const huecos = W >= 220 ? [.18, .82, .34, .66] : [.19, .81];
      huecos.forEach((h, i) => { let e = extras[i % extras.length];
        /* sin gemelos: a partir de aqui cambian pelo, piel, ropa y peinado */
        if (i >= extras.length) e = Object.assign({}, e, [
          { pelo: '#b5502b', piel: '#f6cfae', ropa: '#8338ec', peinado: 'rizado', barba: false, gafas: false },
          { pelo: '#1f1a1a', piel: '#c98b62', ropa: '#2a9d8f', peinado: 'corto', barba: 'sombra', gafas: true },
          { pelo: '#e0b45c', piel: '#e8b48c', ropa: '#f4a261', peinado: 'mono', barba: false, gafas: true }
        ][(i + Math.round(W / 40)) % 3]);
        out += persona(Object.assign({ x: W * h, y: y - (i > 1 ? 6 : 0), s: s * (i > 1 ? .78 : .88), piernas, delay: .4 + i * .3 }, e)); });
    }
    return out + principal({ x: W / 2, y, s, piernas });
  }

  const G = {
    chica: (ropa, pelo, peinado, piel = '#f6cfae', extra = {}) => Object.assign({ ropa, pelo, peinado, piel, a: ['vestido'], bi: 'arriba', od: 'copa', bd: 'brindis' }, extra),
    chico: (ropa, pelo, peinado = 'corto', piel = '#e8b48c', extra = {}) => Object.assign({ ropa, pelo, peinado, piel, bi: 'arriba', od: 'jarra', bd: 'brindis' }, extra)
  };

  const E = {
    soltera: (W, o) => pared(W, '#ff7eb6', '#d6408a') + guirnalda(W) + globo(W * .14, 44, '#fff', 0) + globo(W * .88, 56, '#ffd166', 1.1) +
      reparto(W, o, p => persona(Object.assign(p, { ropa: '#fff', pelo: '#5a3826', peinado: 'largo', piel: '#e8b48c', a: ['velo', 'tiara', 'banda', 'vestido'], bi: 'arriba', bd: 'brindis', od: 'copa' })),
        [G.chica('#2b0080', '#e0b45c', 'coleta'), G.chica('#00c4b4', '#1f1a1a', 'mono', '#c98b62')]) + confeti(W, W / 7, 3),

    cumple: (W, o) => pared(W, '#6d4aff', '#4a2bc4') + guirnalda(W) + globo(W * .12, 48, '#ff5c8a', .3) + globo(W * .9, 40, '#00c4b4', 1.4) + globo(W * .82, 66, '#ffd166', .8) +
      reparto(W, o, p => persona(Object.assign(p, { ropa: '#ff8c42', pelo: '#1f1a1a', peinado: 'rizado', piel: '#c98b62', a: ['gorro', 'tarta'], bi: 'frente', bd: 'frente' })),
        [G.chico('#00c4b4', '#5a3826', 'tupe', '#f6cfae', { a: ['gorro'] }), G.chica('#ff5c8a', '#b5502b', 'largo', '#e8b48c', { a: ['gorro', 'vestido'] })]) + confeti(W, W / 9, 11),

    terraza: (W, o) => mar(W) + guirnalda(W) +
      reparto(W, o, p => del('camarera', Object.assign(p, { bi: 'cintura', bd: 'brindis', od: 'coctel' })),
        [G.chica('#fff', '#1f1a1a', 'largo', '#8d5a3b'), G.chico('#ff5c35', '#e0b45c', 'corto', '#f6cfae')]) +
      `<path d="M0,134H${W}M0,160" stroke="#3a2a4d" stroke-width="4"/>` + Array.from({ length: Math.ceil(W / 13) }, (_, i) => `<path d="M${i * 13 + 4},134v30" stroke="#3a2a4d" stroke-width="2"/>`).join(''),

    dj: (W, o) => pared(W, '#170a3d', '#0d0526') + eq(W) + foco(W * .25, '#e91e8c', -18, 22, 0) + foco(W * .75, '#00c4b4', 20, -16, 1) +
      reparto(W, o, p => del('dj', Object.assign(p, { a: ['cascos'], bi: 'frente', bd: 'arriba', ritmo: .55 })),
        [G.chica('#e91e8c', '#e0b45c', 'largo', '#f6cfae', { bd: 'arriba', ritmo: .6 }), G.chico('#00c4b4', '#1f1a1a', 'rizado', '#c98b62', { bd: 'arriba', od: null, ritmo: .6 })]) +
      `<g><rect x="${W / 2 - 38}" y="${o.sala ? 108 : 134}" width="76" height="${o.sala ? 52 : 30}" rx="4" fill="#23232b" stroke="#e91e8c" stroke-width="2"/>${[-19, 19].map(d => `<g transform="translate(${W / 2 + d} ${o.sala ? 124 : 148})"><circle r="11" fill="#000"/><g>${giro(0, 0, 0, 180, 1)}<path d="M0,0L0,-10" stroke="#ffd166" stroke-width="2"/></g><circle r="3" fill="#e91e8c"/></g>`).join('')}</g>`,

    soltero: (W, o) => pared(W, '#0e6f8f', '#0a4d66') + guirnalda(W) + globo(W * .13, 46, '#ffd166', .2) + globo(W * .87, 54, '#ff5c35', 1.2) +
      reparto(W, o, p => persona(Object.assign(p, { ropa: '#ff5c35', pelo: '#5a3826', peinado: 'tupe', piel: '#e8b48c', barba: 'sombra', a: ['corona', 'banda'], bi: 'arriba', bd: 'brindis', od: 'jarra' })),
        [G.chico('#12003e', '#1f1a1a', 'corto', '#8d5a3b'), G.chico('#f4f4f4', '#e0b45c', 'rizado', '#f6cfae', { barba: 'completa' })]) + confeti(W, W / 9, 21),

    juegos: (W, o) => pared(W, '#ffb703', '#f08c00') + guirnalda(W) +
      `<g transform="translate(${W * .8} 46)"><g>${giro(0, 0, 0, 180, 3)}<circle r="17" fill="#fff"/><path d="M0,0L17,0A17,17 0 0 1 8.5,14.7ZM0,0L-8.5,14.7A17,17 0 0 1 -17,0ZM0,0L-8.5,-14.7A17,17 0 0 1 8.5,-14.7Z" fill="#e91e8c"/></g></g>` +
      reparto(W, o, p => del('animador', Object.assign(p, { bi: 'arriba', bd: 'boca', od: 'micro' })),
        [G.chico('#2b0080', '#1f1a1a', 'corto', '#c98b62', { bd: 'arriba', od: null }), G.chica('#e91e8c', '#5a3826', 'coleta', '#f6cfae', { bd: 'arriba', od: null })]),

    empresa: (W, o) => pared(W, '#2f6f62', '#214f46') + guirnalda(W) +
      reparto(W, o, p => persona(Object.assign(p, { ropa: '#1d3557', pelo: '#b8b4ae', peinado: 'corto', piel: '#f6cfae', gafas: true, a: ['corbata'], bd: 'brindis', od: 'copa', bi: 'cintura' })),
        [{ ropa: '#7b2d43', pelo: '#1f1a1a', peinado: 'mono', piel: '#8d5a3b', bd: 'brindis', od: 'copa' }, { ropa: '#3a3a4a', pelo: '#5a3826', peinado: 'corto', piel: '#e8b48c', a: ['corbata'], bd: 'brindis', od: 'copa' }]) +
      (W >= 130 ? mesa(W) : ''),

    cocina: (W, o) => pared(W, '#f4e9d8', '#c8553d') + `<g stroke="#00000014" stroke-width="1">${Array.from({ length: 6 }, (_, i) => `<path d="M0,${i * 18 + 14}H${W}"/>`).join('')}${Array.from({ length: Math.ceil(W / 18) }, (_, i) => `<path d="M${i * 18},0V104"/>`).join('')}</g>` +
      `<g fill="#fff">${[0, 1, 2].map(i => `<circle cx="${W / 2 + 16 + i * 7}" cy="104" r="${5 + i}" opacity="0"><animate attributeName="cy" values="126;60" dur="2.2s" begin="-${i * .7}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.8;0" dur="2.2s" begin="-${i * .7}s" repeatCount="indefinite"/></circle>`).join('')}</g>` +
      reparto(W, o, p => del('cocinero', Object.assign(p, { a: ['chef', 'paella'], bi: 'frente', bd: 'frente' })),
        [Object.assign({}, window.EQUIPO.camarera, { bd: 'brindis', od: 'copa', a: ['delantal'] }), { ropa: '#f4f4f4', pelo: '#5a3826', peinado: 'mono', piel: '#f6cfae', a: ['chef'], bd: 'saluda' }]),

    trompeta: (W, o) => pared(W, '#e63946', '#a4161a') + guirnalda(W) + nota(W * .72, 70, '#ffd166', 0) + nota(W * .84, 96, '#fff', .7) + nota(W * .16, 80, '#fff', 1.3) +
      reparto(W, o, p => persona(Object.assign(p, { x: p.x - 8, ropa: '#fff', pelo: '#1f1a1a', peinado: 'corto', piel: '#c98b62', barba: 'bigote', a: ['pajarita', 'trompeta'], bi: 'boca', bd: 'boca', ritmo: .5 })),
        [G.chica('#ffd166', '#1f1a1a', 'largo', '#f6cfae', { bd: 'arriba', od: null, ritmo: .55 }), G.chico('#12003e', '#b5502b', 'corto', '#f6cfae', { ritmo: .55 })]) + confeti(W, W / 11, 31),

    bombo: (W, o) => pared(W, '#e63946', '#a4161a') + guirnalda(W) + nota(W * .2, 66, '#fff', .2) + nota(W * .8, 74, '#ffd166', 1) +
      reparto(W, o, p => persona(Object.assign(p, { ropa: '#fff', pelo: '#5a3826', peinado: 'rizado', piel: '#f6cfae', a: ['pajarita', 'bombo'], bi: 'frente', bd: 'saluda', od: 'baqueta', ritmo: .5 })),
        [{ ropa: '#fff', pelo: '#1f1a1a', peinado: 'tupe', piel: '#e8b48c', a: ['pajarita', 'trompeta'], bi: 'boca', bd: 'boca', ritmo: .5 }, G.chica('#00c4b4', '#e0b45c', 'coleta', '#f6cfae', { bd: 'arriba', od: null, ritmo: .55 })]) + confeti(W, W / 11, 41),

    espectaculo: (W, o) => pared(W, '#3b0764', '#1e0338') + `<path d="M0,0H${W * .16}Q${W * .02},80 ${W * .14},160H0ZM${W},0H${W * .84}Q${W * .98},80 ${W * .86},160H${W}Z" fill="#b5123b"/>` +
      foco(W * .2, '#ffd166', -26, 8, 0) + foco(W * .8, '#ff5c8a', 26, -8, 1.2) +
      reparto(W, o, p => persona(Object.assign(p, { ropa: '#e91e8c', pelo: '#1f1a1a', peinado: 'mono', piel: '#c98b62', a: ['plumas', 'vestido'], bi: 'arriba', bd: 'arriba', ritmo: .7 })),
        [{ ropa: '#ffd166', pelo: '#e0b45c', peinado: 'largo', piel: '#f6cfae', a: ['vestido', 'tiara'], bi: 'saluda', bd: 'cintura', ritmo: .7 }, { ropa: '#12003e', pelo: '#1f1a1a', peinado: 'corto', piel: '#e8b48c', a: ['chistera', 'pajarita'], bi: 'cintura', bd: 'saluda', ritmo: .7 }]) + confeti(W, W / 10, 51),

    tardeo: (W, o) => mar(W) + nota(W * .84, 70, '#fff', .4) + nota(W * .14, 58, '#fff', 1.4) +
      reparto(W, o, p => persona(Object.assign(p, { ropa: '#00c4b4', pelo: '#e0b45c', peinado: 'largo', piel: '#e8b48c', a: ['gafassol', 'vestido'], bi: 'arriba', bd: 'brindis', od: 'coctel' })),
        [G.chico('#ff5c8a', '#1f1a1a', 'tupe', '#c98b62', { od: 'coctel', a: ['gafassol'] }), G.chica('#ffd166', '#b5502b', 'rizado', '#f6cfae', { od: 'coctel' })]),

    baile: (W, o) => pared(W, '#2b0080', '#12003e') + `<g transform="translate(${W / 2} 22)"><path d="M0,-22V-10" stroke="#aaa"/><circle r="13" fill="#cfd8ea"/><g stroke="#8b97b5" stroke-width="1" fill="none"><ellipse rx="6" ry="13"/><path d="M-13,0H13M-11,-7H11M-11,7H11"/></g>${[[-28, 6], [30, -4], [-20, 30], [24, 28]].map((c, i) => `<circle cx="${c[0]}" cy="${c[1]}" r="2.5" fill="#fff">${parpadeo('0;1;0', 1.1, i * .27)}</circle>`).join('')}</g>` +
      foco(W * .15, '#00c4b4', -30, 10, .5) + foco(W * .85, '#e91e8c', 30, -10, 0) +
      reparto(W, o, p => persona(Object.assign(p, { ropa: '#ffd166', pelo: '#1f1a1a', peinado: 'rizado', piel: '#8d5a3b', a: ['vestido'], bi: 'arriba', bd: 'arriba', ritmo: .55 })),
        [G.chico('#e91e8c', '#5a3826', 'tupe', '#f6cfae', { bd: 'arriba', od: null, ritmo: .5 }), G.chica('#00c4b4', '#e0b45c', 'coleta', '#e8b48c', { bd: 'saluda', od: null, ritmo: .65 })]),

    barra: (W, o) => pared(W, '#5b2a1e', '#3a1a12') + `<g>${[38, 66].map((y, r) => `<rect y="${y}" width="${W}" height="3" fill="#c99a5b"/>` + Array.from({ length: Math.floor(W / 14) }, (_, i) => `<path d="M${i * 14 + 6},${y}v-13h2v-7h4v7h2v13z" fill="${['#00c4b4', '#ffd166', '#e91e8c', '#8ecae6'][(i + r) % 4]}" opacity=".85"/>`).join('')).join('')}</g>` +
      reparto(W, o, p => del('camarero', Object.assign(p, { a: ['pajarita'], bi: 'cintura', bd: 'saluda', od: 'coctelera', ritmo: .9 })),
        [G.chica('#e91e8c', '#e0b45c', 'largo'), G.chico('#00c4b4', '#1f1a1a', 'corto', '#c98b62')]) +
      `<rect y="142" width="${W}" height="6" fill="#e9c48c"/><rect y="148" width="${W}" height="12" fill="#8a4b2d"/>`,

    sala: (W, o) => pared(W, '#ff8c42', '#b5502b') + guirnalda(W) +
      reparto(W, o, p => del('camarera', Object.assign(p, { a: ['delantal'], bi: 'cintura', bd: 'arriba', od: 'coctel', ritmo: .9 })),
        [Object.assign({}, window.EQUIPO.camarero, { bd: 'saluda', a: ['pajarita'] }), G.chico('#00c4b4', '#5a3826')]),

    /* Kike en el porton de la cena show */
    puerta: (W, o) => pared(W, '#e0569b', '#a9368a') + guirnalda(W) +
      del('kike', { x: W / 2, y: 162, a: ['camiseta', 'cruz', 'sonrisa'], bi: 'cintura', bd: 'saluda', ritmo: 1.3 }),

    bienvenida: (W, o) => pared(W, '#ffcf8a', '#8a4b2d') + guirnalda(W) +
      reparto(W, o, p => del('jefe', Object.assign(p, { a: ['camisa', 'pez'], bi: 'frente', bd: 'frente', ritmo: 1.4 })),
        [Object.assign({}, window.EQUIPO.camarera, { bd: 'brindis', od: 'copa', a: ['delantal'] }), Object.assign({}, window.EQUIPO.camarero, { bd: 'saluda', a: ['pajarita'] })])
  };

  const COMIDA = '../restaurante-despedidas-comida/', CENA = '../restaurante-despedidas-cena-espectaculo-valencia/';
  const INFO = {
    soltera:     ['Despedida de soltera', 'Velo, banda y brindis: la novia manda y nosotros ponemos la fiesta.', 'Ver despedidas de soltera', '../despedida-de-soltera-valencia/'],
    soltero:     ['Despedida de soltero', 'La última gran juerga del novio, con su corona y todo su grupo.', 'Ver despedidas de soltero', '../despedida-de-soltero-valencia/'],
    cumple:      ['Cumpleaños para adultos', 'Sopla las velas a lo grande. La tarta la traéis o la ponemos nosotros.', 'Ver cumpleaños', '../cumpleanos-adultos-valencia/'],
    terraza:     ['La terraza', 'Brindis junto a la Marina de Valencia.', 'Reservar fecha', '../#contacto'],
    dj:          ['DJ', 'La música sigue cuando se recogen los platos.', 'Ver cena con espectáculo', CENA],
    juegos:      ['Juegos y animación', 'Nadie se queda sentado: juegos, baile y mucha guasa.', 'Ver cena con espectáculo', CENA],
    empresa:     ['Comidas y cenas de empresa', 'El equipo alrededor de la mesa, y después lo que surja.', 'Ver eventos de empresa', '../comidas-de-empresa/'],
    cocina:      ['La cocina', 'De aquí salen los menús que se comparten en el centro de la mesa.', 'Ver comida con charanga', COMIDA],
    trompeta:    ['Charanga en directo', 'Comida con charanga y tardeo, 36€ por persona.', 'Ver comida con charanga', COMIDA],
    bombo:       ['¡Que suene el bombo!', 'La charanga se mete entre las mesas y se acabó estar sentado.', 'Ver comida con charanga', COMIDA],
    espectaculo: ['Cena con espectáculo', 'Show de música, juegos y baile mientras cenáis. 39€ por persona.', 'Ver cena con espectáculo', CENA],
    tardeo:      ['Tardeo', 'Copas, música y el sol cayendo sobre el puerto.', 'Ver comida con charanga', COMIDA],
    baile:       ['La pista', 'Aquí se viene a bailar.', 'Reservar fecha', '../#contacto'],
    barra:       ['La barra', 'Barra libre hasta el postre y bono copas después.', 'Reservar fecha', '../#contacto'],
    sala:        ['Nuestro equipo de sala', 'Los que hacen que no os falte de nada.', 'Reservar fecha', '../#contacto'],
    bienvenida:  ['Pasad, pasad', 'Os recibe el boss. Cuéntame qué quieres celebrar y cuántas personas sois.', 'Reservar fecha', '../#contacto']
  };

  window.PV = {
    persona,
    ids: Object.keys(INFO),
    info(id) { const [titulo, texto, cta, enlace] = INFO[id]; return { titulo, texto, cta, enlace }; },
    /* contenido de una escena: alto 160, ancho W */
    escena(id, W, opciones) { return E[id](Math.round(W), opciones || {}); },
    /* escena encajada en un hueco de la fachada */
    hueco(id, x, y, w, h, opciones) {
      const W = Math.round(160 * w / h);
      return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${W} 160" preserveAspectRatio="xMidYMid slice">${this.escena(id, W, opciones)}</svg>`;
    }
  };
})();
