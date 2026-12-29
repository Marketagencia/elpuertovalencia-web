/* Palomas de la portada: vuelan y se posan en el edificio, solo de día. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  /* sitios donde posarse, en coordenadas del edificio (donde apoyan las patas) */
  const SITIOS = [
    [195, 212], [338, 212], [467, 212], [858, 212], [988, 212], [1128, 212], [660, 181],   /* azotea */
    [345, 433], [420, 433], [885, 433], [955, 433],                                        /* balcones de piedra */
    [335, 630], [405, 630], [885, 630], [955, 630],                                        /* balcones de hierro */
    [355, 568], [497, 566],                                                                /* farola */
    [235, 942], [560, 942], [1165, 942]                                                    /* acera */
  ];
  const azar = (a, b) => a + Math.random() * (b - a);

  const ala = c => `<path d="M-7,0Q-11,-21 -31,-31Q-9,-35 6,-18Q11,-9 9,0Z" fill="${c}"/>`;
  function dibujo(clara) {
    const cuerpo = clara ? '#cdd3e0' : '#8f99ad', oscuro = clara ? '#a5aec2' : '#646d82';
    return `<g transform="translate(3 -18)"><g class="ala">${ala(oscuro)}</g></g>
      <path class="patas" d="M-3,-6V0h5M6,-6V0h5" stroke="#e0707a" stroke-width="2.4" stroke-linecap="round" fill="none"/>
      <path d="M-12,-19L-33,-15L-31,-8L-12,-8Z" fill="${oscuro}"/>
      <ellipse cy="-14" rx="17" ry="11" fill="${cuerpo}"/>
      <g class="cabeza"><path d="M4,-20Q6,-33 13,-37L20,-28Q19,-18 14,-10Z" fill="${cuerpo}"/><path d="M7,-22Q10,-27 18,-24Q17,-18 14,-15Z" fill="#4f9e8a"/><path d="M8,-17Q12,-20 16,-18L13,-13Z" fill="#8a6aa8"/><circle cx="14" cy="-31" r="7.5" fill="${cuerpo}"/><path d="M20,-33L29,-30L20,-28Z" fill="#f08a3c"/><circle cx="16" cy="-32" r="2.6" fill="#ffb02e"/><circle cx="16.4" cy="-32" r="1.3" fill="#14101c"/></g>
      <g class="plegada"><path d="M-15,-18Q-2,-28 11,-17Q3,-6 -15,-12Z" fill="${oscuro}"/><path d="M-10,-13L-2,-21M-4,-11L4,-19" stroke="#2f3545" stroke-width="2"/></g>
      <g transform="translate(-1 -19)"><g class="ala">${ala(cuerpo)}</g></g>`;
  }

  function crear(capa, tam, clara) {
    const g = document.createElementNS(NS, 'g');
    g.innerHTML = dibujo(clara);
    capa.appendChild(g);
    return { g, tam, x: 0, y: 0, dir: 1, fase: azar(0, 6), alas: [...g.querySelectorAll('.ala')], plegada: g.querySelector('.plegada'), patas: g.querySelector('.patas'), cabeza: g.querySelector('.cabeza') };
  }

  function pintar(p, vuela, t, inclina, flota) {
    p.g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${(p.y + (flota || 0)).toFixed(1)}) scale(${p.dir * p.tam} ${p.tam}) rotate(${(inclina || 0).toFixed(1)} 0 -14)`);
    const batido = (.2 + .85 * Math.sin(t * 17 + p.fase)).toFixed(2);
    p.alas.forEach(a => { a.style.display = vuela ? '' : 'none'; a.setAttribute('transform', `scale(1 ${batido})`); });
    p.plegada.style.display = vuela ? 'none' : '';
    p.patas.style.display = vuela ? 'none' : '';
    const pica = !vuela && Math.sin(t * 1.1 + p.fase) > .8 ? Math.abs(Math.sin(t * 8)) * 36 : 0;
    p.cabeza.setAttribute('transform', `rotate(${pica.toFixed(1)} 7 -16)`);
  }

  function init({ svg, quieto, activo }) {
    const capa = () => { const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'paseo solo-dia palomas'); g.style.pointerEvents = 'none'; return g; };
    /* solo de día */
    const detras = capa();
    svg.insertBefore(detras, svg.querySelector('.ocaso'));

    const ocupados = new Set();
    const libre = () => { let i; do i = Math.floor(Math.random() * SITIOS.length); while (ocupados.has(i)); ocupados.add(i); return i; };
    const bandada = [0, 1, 2, 3, 4].map(n => {
      const p = crear(detras, azar(1, 1.2), n === 2);
      p.sitio = libre();
      [p.x, p.y] = SITIOS[p.sitio];
      p.dir = Math.random() < .5 ? -1 : 1;
      p.hasta = azar(1, 3) + n * 1.6;
      return p;
    });

    if (quieto) { bandada.forEach(p => pintar(p, false, 0)); return; }

    function despegar(p, t) {
      ocupados.delete(p.sitio);
      let destino;
      if (p.sitio !== null && Math.random() < .2) { p.sitio = null; destino = [p.x < 660 ? -320 : 1680, azar(40, 420)]; }   /* se va a dar una vuelta */
      else { p.sitio = libre(); destino = SITIOS[p.sitio]; }
      const lejos = Math.hypot(destino[0] - p.x, destino[1] - p.y);
      p.vuelo = { de: [p.x, p.y], a: destino, c: [(p.x + destino[0]) / 2, Math.min(p.y, destino[1]) - azar(60, 190)], t0: t, dura: Math.max(1.3, lejos / 230) };
      p.dir = destino[0] > p.x ? 1 : -1;
    }

    function moverBandada(p, t) {
      if (!p.vuelo) {
        if (t > p.hasta) despegar(p, t);
        return pintar(p, !!p.vuelo, t);
      }
      const { de, a, c, t0, dura } = p.vuelo, k = Math.min(1, (t - t0) / dura), s = k * k * (3 - 2 * k), r = 1 - s;
      p.x = r * r * de[0] + 2 * r * s * c[0] + s * s * a[0];
      p.y = r * r * de[1] + 2 * r * s * c[1] + s * s * a[1];
      const sube = 2 * r * (c[1] - de[1]) + 2 * s * (a[1] - c[1]), avanza = Math.abs(2 * r * (c[0] - de[0]) + 2 * s * (a[0] - c[0]));
      if (k < 1) return pintar(p, true, t, Math.atan2(sube, avanza + 120) * 30);
      p.vuelo = null;
      if (p.sitio === null) { p.hasta = t + azar(1, 4); p.x = p.x < 660 ? 1680 : -320; p.sitio = null; }   /* vuelve por el otro lado */
      else p.hasta = t + azar(3, 10);
      pintar(p, false, t);
    }

    let antes = performance.now(), reloj = 0;
    (function paso(ahora) {
      requestAnimationFrame(paso);
      const dt = Math.min(.05, Math.max(0, (ahora - antes) / 1000));
      antes = ahora;
      if (!activo()) return;
      reloj += dt;
      bandada.forEach(p => moverBandada(p, reloj));
    })(antes);
  }

  window.PALOMAS = { init };
})();
