/* Cabecera, ficha emergente, etiqueta flotante y lista de ambientes. */
(function () {
  const $ = s => document.querySelector(s);
  const el = (tag, html, clase) => { const e = document.createElement(tag); e.innerHTML = html; if (clase) e.className = clase; return e; };
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let actual, velo, globito, volverA;

  function abrir(id) {
    actual = id;
    const i = PV.info(id);
    $('.ficha .escena').innerHTML = PV.escena(id, 320);
    $('.ficha h3').textContent = i.titulo;
    $('.ficha p').textContent = i.texto;
    const a = $('.ficha .cta'); a.textContent = i.cta; a.href = i.enlace;
    $('.ficha .wa').href = 'https://wa.me/34644044860?text=' + encodeURIComponent('Hola, quiero información sobre: ' + i.titulo);
    if (!velo.classList.contains('abierto')) { volverA = document.activeElement; velo.classList.add('abierto'); $('.ficha .cerrar').focus(); }
    globito.style.display = 'none';
  }
  const cerrar = () => { velo.classList.remove('abierto'); if (volverA && volverA.focus) volverA.focus(); };
  const paso = d => { const l = PV.ids; abrir(l[(l.indexOf(actual) + d + l.length) % l.length]); };

  /* convierte un elemento SVG en una ventana pulsable */
  function ventana(nodo, id, alPulsar) {
    const t = PV.info(id).titulo;
    nodo.classList.add('hueco');
    nodo.setAttribute('tabindex', '0'); nodo.setAttribute('role', 'button'); nodo.setAttribute('aria-label', t);
    nodo.addEventListener('click', () => (alPulsar || abrir)(id));
    nodo.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); (alPulsar || abrir)(id); } });
    nodo.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; globito.textContent = t; Object.assign(globito.style, { display: 'block', left: e.clientX + 'px', top: e.clientY + 'px' }); });
    nodo.addEventListener('pointerleave', () => globito.style.display = 'none');
  }

  function init(prueba, opciones = {}) {
    const n = ['1-foto-viva.html', '2-cuento.html', '3-casa-abierta.html'], t = ['Foto viva', 'Cuento', 'Casa abierta'];
    document.body.prepend(el('header', `<a href="${prueba ? 'index.html' : '../'}"><img src="../logo.png" alt="El Puerto Valencia"></a><nav class="pruebas">${!prueba ? '' : n.map((h, i) => `<a href="${h}"${i + 1 === prueba ? ' aria-current="page"' : ''}>${i + 1}<span class="nombre"> · ${t[i]}</span></a>`).join('')}</nav><a class="boton" href="../#contacto">Reservar</a>`, 'barra-sup'));
    const lista = el('section', '<h2>¿Qué venís a celebrar?</h2>', 'ambientes');
    (opciones.chips || PV.ids.map(id => [PV.info(id).titulo, () => abrir(id)])).forEach(([texto, accion]) => { const b = el('button', texto); b.onclick = accion; lista.append(b); });
    document.body.append(lista);
    velo = el('div', `<div class="ficha" role="dialog" aria-modal="true"><svg class="escena" viewBox="0 0 320 160"></svg><button class="paso ant" aria-label="Anterior">‹</button><button class="paso sig" aria-label="Siguiente">›</button><button class="cerrar" aria-label="Cerrar">✕</button><div class="texto"><h3></h3><p></p><div class="acciones"><a class="boton cta" href="#"></a><a class="boton wa" target="_blank" rel="noopener" href="#">WhatsApp</a></div></div></div>`, 'velo');
    globito = el('div', '', 'globito');
    document.body.append(velo, globito);
    velo.addEventListener('click', e => { if (e.target === velo) cerrar(); });
    $('.ficha .cerrar').onclick = cerrar;
    $('.ficha .ant').onclick = () => paso(-1);
    $('.ficha .sig').onclick = () => paso(1);
    addEventListener('keydown', e => { if (!velo.classList.contains('abierto')) return; if (e.key === 'Escape') cerrar(); if (e.key === 'ArrowLeft') paso(-1); if (e.key === 'ArrowRight') paso(1); });
    if (quieto) document.querySelectorAll('svg').forEach(s => s.pauseAnimations && s.pauseAnimations());
  }

  /* en el movil el edificio se desplaza de lado: empezar centrado */
  const centrar = () => { const e = $('.escenario'); if (e) e.scrollLeft = (e.scrollWidth - e.clientWidth) / 2; };
  addEventListener('load', centrar);

  window.UI = { init, abrir, ventana, quieto, centrar };
})();
