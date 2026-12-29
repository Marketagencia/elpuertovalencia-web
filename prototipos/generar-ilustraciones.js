/* Genera los dibujos de las tarjetas de eventos de la home a partir de los muñecos de la portada.
   Uso, desde la raíz del proyecto:  node prototipos/generar-ilustraciones.js                      */
const fs = require('fs');
global.window = global;
for (const f of ['equipo', 'escenas']) eval(fs.readFileSync(`portada/comun/${f}.js`, 'utf8'));
const P = PV.persona;
const COL = ['#ffd166', '#ff5c8a', '#00c4b4', '#fff', '#ff8c42'];

const fondo = (c1, c2) => `<defs><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="320" height="200" fill="url(#f)"/>`;
const guirnalda = () => {
  let p = 'M0,8', l = '';
  for (let x = 0, i = 0; x < 320; x += 64) {
    p += `Q${x + 32},28 ${x + 64},8`;
    for (let k = 1; k < 4; k++, i++) l += `<circle cx="${x + k * 16}" cy="${k === 2 ? 18 : 15}" r="3.4" fill="${COL[i % 4]}"><animate attributeName="opacity" values="1;.3;1" dur="1.4s" begin="-${(i * .23).toFixed(2)}s" repeatCount="indefinite"/></circle>`;
  }
  return `<path d="${p}" fill="none" stroke="#0005"/>${l}`;
};
const confeti = q => Array.from({ length: q }, (_, i) => {
  const x = (i * 97 + 23) % 320, d = 2.4 + (i % 5) * .4, b = ((i * .37) % 3).toFixed(2);
  return `<g><animateTransform attributeName="transform" type="translate" values="0 -20;${(i % 7) - 3} 220" dur="${d}s" begin="-${b}s" repeatCount="indefinite"/><rect x="${x}" width="4" height="7" rx="1" fill="${COL[i % 5]}" transform="rotate(${(i * 41) % 90} ${x} 0)"/></g>`;
}).join('');
const svg = cuerpo => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" width="320" height="200">${cuerpo}</svg>\n`;

/* ---------- despedidas de soltero/a ---------- */
const despedida = () => fondo('#2b0080', '#c2187a') + guirnalda() +
  `<rect y="176" width="320" height="24" fill="#12003e66"/>` +
  P({ x: 46, y: 191, s: 1, piernas: true, ropa: '#00a896', piel: '#c98b62', pelo: '#1f1a1a', peinado: 'corto', barba: 'completa', a: ['gorro', 'gafassol'], bi: 'saluda', bd: 'brindis', od: 'jarra', ritmo: .95 }) +
  P({ x: 272, y: 191, s: 1, piernas: true, ropa: '#ff5c35', piel: '#f6cfae', pelo: '#b5502b', peinado: 'largo', a: ['vestido', 'gorro'], bi: 'brindis', oi: 'copa', bd: 'arriba', ritmo: 1.05, delay: .4 }) +
  P({ x: 122, y: 193, s: 1.12, piernas: true, ropa: '#ffffff', piel: '#e8b48c', pelo: '#5a3826', peinado: 'largo', a: ['vestido', 'velo', 'tiara', 'banda'], bi: 'cintura', bd: 'brindis', od: 'copa', ritmo: .95, delay: .2 }) +
  P({ x: 200, y: 193, s: 1.12, piernas: true, ropa: '#1b1430', piel: '#e8b48c', pelo: '#1f1a1a', peinado: 'corto', barba: 'sombra', a: ['chistera', 'pajarita', 'banda'], bi: 'brindis', oi: 'copa', bd: 'arriba', ritmo: .95, delay: .6 }) +
  confeti(26);

/* ---------- comidas y cenas de empresa ---------- */
const empresa = () => {
  const lampara = x => `<path d="M${x},0V26" stroke="#ffffff44"/><path d="M${x - 14},36Q${x},18 ${x + 14},36Z" fill="#d9a441"/><ellipse cx="${x}" cy="40" rx="26" ry="10" fill="#ffd16630"/>`;
  const copa = x => `<g transform="translate(${x} 160)"><path d="M-6,-18H6L4,-9Q0,-5 -4,-9Z" fill="#8c1c3a" stroke="#fff" stroke-width="1.2"/><path d="M0,-6V0M-4,0H4" stroke="#fff" stroke-width="1.4"/></g>`;
  const plato = x => `<ellipse cx="${x}" cy="168" rx="19" ry="5" fill="#fff" stroke="#cdd3e3"/><ellipse cx="${x}" cy="167" rx="11" ry="3" fill="#8a4b2d"/><circle cx="${x + 6}" cy="166" r="2.5" fill="#52b788"/>`;
  let s = fondo('#14233f', '#2d4a73');
  for (let x = 14; x < 320; x += 78) s += `<rect x="${x}" y="34" width="62" height="92" rx="4" fill="#ffffff0d" stroke="#ffffff1f"/>`;
  s += lampara(86) + lampara(234);
  const gente = (x, o) => P(Object.assign({ x, y: 160, s: 1.18, ritmo: 1.5 }, o));
  s += gente(44, { ropa: '#27324f', piel: '#e8b48c', pelo: '#5a3826', peinado: 'corto', gafas: true, corbata: '#c1121f', a: ['traje'], bi: 'frente', bd: 'brindis', od: 'copa' });
  s += gente(120, { ropa: '#6d2a4f', piel: '#c98b62', pelo: '#1f1a1a', peinado: 'mono', a: ['traje'], bi: 'brindis', oi: 'copa', bd: 'frente', delay: .3 });
  s += gente(200, { ropa: '#3b3f4a', piel: '#8d5a3b', pelo: '#1f1a1a', peinado: 'corto', barba: 'perilla', corbata: '#d9a441', a: ['traje'], bi: 'frente', bd: 'brindis', od: 'copa', delay: .6 });
  s += gente(276, { ropa: '#1f4e5f', piel: '#f6cfae', pelo: '#e0b45c', peinado: 'coleta', a: ['traje'], bi: 'brindis', oi: 'copa', bd: 'frente', delay: .9 });
  s += `<rect y="156" width="320" height="44" fill="#f4f2fa"/><rect y="176" width="320" height="24" fill="#dcd7ec"/>`;
  for (const x of [44, 120, 200, 276]) s += plato(x) + copa(x + 30);
  return s;
};

/* ---------- cumpleaños ---------- */
const cumple = () => {
  let s = fondo('#7b2cbf', '#ff5c8a') + guirnalda();
  const amigo = (x, giro, o) => `<g transform="rotate(${giro} ${x} 165)">${P(Object.assign({ x, y: 166, s: 1.2, ritmo: 1.3 }, o))}</g>`;
  s += amigo(62, 9, { ropa: '#00a896', piel: '#8d5a3b', pelo: '#1f1a1a', peinado: 'rizado', a: ['gorro', 'sopla'], bi: 'abajo', bd: 'frente', delay: .3 });
  s += amigo(258, -9, { ropa: '#2b59c3', piel: '#f6cfae', pelo: '#5a3826', peinado: 'corto', barba: 'completa', a: ['gorro', 'sopla'], bi: 'frente', bd: 'abajo', delay: .6 });
  s += P({ x: 160, y: 168, s: 1.28, ropa: '#ffd166', piel: '#e8b48c', pelo: '#e0b45c', peinado: 'largo', a: ['vestido', 'corona', 'sopla'], bi: 'saluda', bd: 'saluda', ritmo: 1.3 });
  /* soplidos */
  for (const [x1, y1, x2, y2, d] of [[86, 90, 122, 108, 0], [234, 90, 198, 108, .4], [160, 84, 160, 98, .2]])
    for (const k of [-7, 0, 7]) s += `<path d="M${x1},${y1}Q${(x1 + x2) / 2},${(y1 + y2) / 2 + k} ${x2 + (x1 === x2 ? k : 0)},${y2 + (x1 === x2 ? 0 : k)}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 40"><animate attributeName="stroke-dashoffset" values="46;0" dur=".9s" begin="-${d}s" repeatCount="indefinite"/></path>`;
  /* mesa y tarta */
  s += `<rect y="166" width="320" height="34" fill="#12003e"/><rect y="166" width="320" height="6" fill="#ffffff22"/>`;
  s += `<ellipse cx="160" cy="173" rx="70" ry="8" fill="#eee"/><rect x="104" y="142" width="112" height="31" rx="5" fill="#8a4b2d"/><rect x="120" y="115" width="80" height="29" rx="5" fill="#a86a45"/>`;
  s += `<path d="M104,147q0,-5 5,-5h102q5,0 5,5v5q-7,9 -14,0q-7,9 -14,0q-7,9 -14,0q-7,9 -14,0q-7,9 -14,0q-7,9 -14,0q-7,9 -14,0q-7,9 -14,0z" fill="#ff8ab3"/><path d="M120,120q0,-5 5,-5h70q5,0 5,5v4q-8,9 -16,0q-8,9 -16,0q-8,9 -16,0q-8,9 -16,0q-8,9 -16,0z" fill="#fff4dc"/>`;
  [134, 147, 160, 173, 186].forEach((x, i) => {
    const lado = x < 160 ? 7 : x > 160 ? -7 : 0;   /* la llama se dobla por el soplido */
    s += `<rect x="${x - 2}" y="100" width="4" height="15" fill="${COL[i % 3]}"/><g><animate attributeName="opacity" values="1;1;.15;1" keyTimes="0;.6;.75;1" dur="2.6s" begin="-${i * .12}s" repeatCount="indefinite"/><path d="M${x - 4},99Q${x - 4},92 ${x + lado},86Q${x + 6},95 ${x + 4},99Q${x},103 ${x - 4},99Z" fill="#ffb703"><animate attributeName="d" values="M${x - 4},99Q${x - 4},92 ${x + lado},86Q${x + 6},95 ${x + 4},99Q${x},103 ${x - 4},99Z;M${x - 4},99Q${x - 3},93 ${x + lado * 1.6},90Q${x + 6},96 ${x + 4},99Q${x},103 ${x - 4},99Z;M${x - 4},99Q${x - 4},92 ${x + lado},86Q${x + 6},95 ${x + 4},99Q${x},103 ${x - 4},99Z" dur=".35s" repeatCount="indefinite"/></path></g>`;
  });
  return s + confeti(20);
};

/* ---------- alquiler de espacio ---------- */
const baile = () => {
  let s = fondo('#12003e', '#5a189a');
  [[60, '#ffd166', -24, 10], [160, '#ff5c8a', 20, -20], [262, '#00c4b4', -10, 26]].forEach(([x, c, a, b], i) => {
    s += `<g><animateTransform attributeName="transform" type="rotate" values="${a} ${x} 0;${b} ${x} 0;${a} ${x} 0" dur="3.4s" begin="-${i}s" repeatCount="indefinite"/><path d="M${x - 3},0L${x - 34},186H${x + 34}L${x + 3},0Z" fill="${c}" opacity=".18"/></g>`;
  });
  s += `<g transform="translate(160 24)"><path d="M0,-24V-14" stroke="#aaa"/><circle r="14" fill="#cfd8ea"/><g stroke="#8b97b5" fill="none"><ellipse rx="6" ry="14"/><path d="M-14,0H14M-12,-7H12M-12,7H12"/></g>${[[-30, 8], [28, -6], [-18, 26], [24, 24]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="2.4" fill="#fff"><animate attributeName="opacity" values="0;1;0" dur="1s" begin="-${i * .23}s" repeatCount="indefinite"/></circle>`).join('')}</g>`;
  s += `<path d="M24,172H296L320,200H0Z" fill="#ffffff14"/>`;
  const baila = (x, giro, o) => `<g><animateTransform attributeName="transform" type="rotate" values="${-giro} ${x} 190;${giro} ${x} 190;${-giro} ${x} 190" dur="1s" begin="-${o.delay || 0}s" repeatCount="indefinite"/>${P(Object.assign({ x, y: 190, s: 1.02, piernas: true, ritmo: .5 }, o))}</g>`;
  s += baila(40, 7, { ropa: '#ffd166', piel: '#c98b62', pelo: '#1f1a1a', peinado: 'mono', a: ['vestido'], bi: 'arriba', bd: 'cintura' });
  s += baila(100, 8, { ropa: '#2a9d8f', piel: '#f6cfae', pelo: '#5a3826', peinado: 'tupe', barba: 'sombra', a: [], bi: 'cintura', bd: 'arriba', delay: .5 });
  s += baila(162, 6, { ropa: '#e91e8c', piel: '#8d5a3b', pelo: '#1f1a1a', peinado: 'rizado', a: ['vestido'], bi: 'arriba', bd: 'arriba', delay: .25 });
  s += baila(222, 8, { ropa: '#f4f4f4', piel: '#e8b48c', pelo: '#1f1a1a', peinado: 'corto', barba: 'completa', a: ['gafassol'], bi: 'arriba', bd: 'saluda', delay: .75 });
  s += baila(282, 7, { ropa: '#ff5c35', piel: '#e8b48c', pelo: '#e0b45c', peinado: 'coleta', a: ['vestido'], bi: 'saluda', bd: 'arriba', delay: .1 });
  for (let i = 0; i < 4; i++) s += `<g opacity="0"><animate attributeName="opacity" values="0;1;0" dur="2s" begin="-${i * .5}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;${i % 2 ? 12 : -12} -28" dur="2s" begin="-${i * .5}s" repeatCount="indefinite"/><g transform="translate(${[18, 130, 196, 302][i]} 70)" fill="${COL[i % 3]}"><circle r="4"/><rect x="2.5" y="-14" width="2" height="14"/><path d="M4.5,-14q8,2 5.5,10q0,-5 -5.5,-5.5z"/></g></g>`;
  return s + confeti(14);
};

for (const [nombre, dibujo] of Object.entries({ despedida, empresa, cumpleanos: cumple, baile }))
  fs.writeFileSync(`ilustraciones/${nombre}.svg`, svg(dibujo()));
