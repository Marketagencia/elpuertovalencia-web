/* Medición de contactos para Google Ads: WhatsApp, teléfono y formulario. */
(function () {
  var ID = 'AW-16708029936/';
  var ETIQUETA = {
    whatsapp: ID + '4TNbCJuAgNkZEPCbgZ8-',
    telefono: ID + 'z6cWCOvTsdQZEPCbgZ8-',
    formulario: ID + 'UhoiCOKOgNgdEPCbgZ8-'
  };

  function medir(tipo) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', 'conversion', { send_to: ETIQUETA[tipo] });
  }

  // Clics en cualquier enlace de WhatsApp o teléfono de la página.
  function alPulsar(e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (/^(https?:)?\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) medir('whatsapp');
    else if (/^tel:/i.test(href)) medir('telefono');
  }
  document.addEventListener('click', alPulsar, true);

  // La portada de la home va en un iframe propio con sus botones de WhatsApp.
  function vigilarMarco(marco) {
    try {
      var d = marco.contentDocument;
      if (d && !d.medicionActiva) { d.medicionActiva = true; d.addEventListener('click', alPulsar, true); }
    } catch (err) { /* iframe de otro dominio: no se mide */ }
  }
  document.querySelectorAll('iframe').forEach(function (m) {
    m.addEventListener('load', function () { vigilarMarco(m); });
    vigilarMarco(m);
  });

  // La llama el formulario cuando el envío se ha completado.
  window.medirFormulario = function (respuesta) {
    if (respuesta && String(respuesta.success) === 'true') medir('formulario');
  };

  // La llaman los botones del aviso de cookies.
  window.actualizarConsentimiento = function (aceptado) {
    if (typeof window.gtag !== 'function') return;
    var v = aceptado ? 'granted' : 'denied';
    window.gtag('consent', 'update', { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
  };
})();
