/* Charanga original generada en el navegador (sin grabaciones ni derechos de terceros). */
(function () {
  const BPM = 126, T = 60 / BPM, COR = T / 2;
  /* 8 compases de 8 corcheas; 0 = silencio */
  const MELODIA = [
    72,0,76,79,0,76,72,0,  76,77,79,0,84,0,79,0,  77,0,74,71,0,74,77,0,  79,77,74,0,71,0,74,0,
    71,0,74,77,0,74,71,0,  74,76,77,0,81,0,79,77,  76,0,72,67,0,72,76,0,  79,76,72,0,72,0,0,0];
  const ACORDES = [[36,[60,64,67]], [36,[60,64,67]], [43,[59,62,65]], [43,[59,62,65]], [43,[59,62,65]], [43,[59,62,65]], [36,[60,64,67]], [36,[60,64,67]]];
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  let estilo = 'dia', ctx, salida, filtro, ruido, reloj, paso = 0, cuando = 0, inicio = 0, activa = false, dentro = false;

  function nota(m, t, dur, tipo, vol) {
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = tipo; o.frequency.value = hz(m);
    f.type = 'lowpass'; f.frequency.setValueAtTime(900, t); f.frequency.linearRampToValueAtTime(3400, t + .03); f.frequency.linearRampToValueAtTime(1500, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .018); g.gain.setValueAtTime(vol * .7, t + dur * .7); g.gain.linearRampToValueAtTime(0, t + dur);
    o.connect(f).connect(g).connect(filtro); o.start(t); o.stop(t + dur + .02);
  }
  function golpe(t, frec, dur, vol, tipo) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = ruido; f.type = tipo; f.frequency.value = frec;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
    s.connect(f).connect(g).connect(filtro); s.start(t); s.stop(t + dur);
  }
  function bombo(t) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(45, t + .14);
    g.gain.setValueAtTime(.9, t); g.gain.exponentialRampToValueAtTime(.001, t + .2);
    o.connect(g).connect(filtro); o.start(t); o.stop(t + .22);
  }
  const NOCHE = [[33,[57,60,64]], [29,[57,60,65]], [36,[55,60,64]], [31,[55,59,62]]];   /* la menor, fa, do, sol */
  const ARPEGIO = [0,1,2,1,0,2,1,2];
  function tocarNoche(i, t) {
    const [bajo, ac] = NOCHE[Math.floor(i / 8) % 4];
    if (i % 2 === 0) { bombo(t); if (i % 4 === 2) golpe(t, 1600, .16, .34, 'bandpass'); }
    else { golpe(t, 9000, .12, .16, 'highpass'); ac.forEach(m => nota(m, t, COR * .7, 'sawtooth', .045)); }
    nota(i % 2 ? bajo + 12 : bajo, t, COR * .85, 'square', .12);
    if (i % 64 >= 32) { nota(ac[ARPEGIO[i % 8]] + 12, t, COR * .45, 'sawtooth', .08); nota(ac[ARPEGIO[(i + 3) % 8]] + 24, t + COR / 2, COR * .4, 'triangle', .07); }
    if (i % 32 === 0) golpe(t, 5000, .7, .2, 'highpass');
  }
  function tocar(i, t) {
    if (estilo === 'noche') return tocarNoche(i, t);
    const [bajo, acorde] = ACORDES[Math.floor(i / 8) % 8];
    if (i % 2 === 0) { bombo(t); nota(i % 4 === 0 ? bajo : bajo + 7, t, COR * .9, 'square', .16); golpe(t, 8000, .04, .12, 'highpass'); }
    else { acorde.forEach(m => nota(m, t, COR * .55, 'sawtooth', .05)); golpe(t, 1900, .11, .32, 'bandpass'); }
    if (i % 32 === 0) golpe(t, 5000, .6, .22, 'highpass');
    const m = MELODIA[i % MELODIA.length];
    if (m) { nota(m, t, COR * .95, 'sawtooth', .13); nota(m - 12, t, COR * .95, 'square', .05); }
  }
  function ambiente() {
    if (!ctx) return;
    /* desde la calle suena apagada, pero sin quitar los medios: el altavoz de un movil no da graves */
    filtro.frequency.setTargetAtTime(dentro ? 14000 : 2200, ctx.currentTime, .25);
    salida.gain.setTargetAtTime(dentro ? 1 : .7, ctx.currentTime, .25);
  }
  function encender() {
    /* iPhone: sin esto, el interruptor de silencio deja muda la musica generada */
    if (navigator.audioSession) navigator.audioSession.type = 'playback';
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
      ctx = new AC();
      salida = ctx.createGain(); salida.gain.value = .7;
      const tope = ctx.createDynamicsCompressor(); salida.connect(tope); tope.connect(ctx.destination);   /* que no sature al subir el volumen */
      filtro = ctx.createBiquadFilter(); filtro.type = 'lowpass'; filtro.connect(salida);
      ruido = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    ctx.resume(); ambiente();
    if (activa) return true;
    activa = true; paso = 0; cuando = inicio = ctx.currentTime + .06;
    reloj = setInterval(() => { while (cuando < ctx.currentTime + .15) { tocar(paso, cuando); paso++; cuando += COR; } }, 30);
    return true;
  }
  function apagar() { activa = false; clearInterval(reloj); if (ctx) ctx.suspend(); }
  document.addEventListener('visibilitychange', () => { if (ctx && activa) document.hidden ? ctx.suspend() : ctx.resume(); });

  window.MUSICA = {
    T, encender, apagar,
    estilo(v) { estilo = v; },
    get activa() { return activa; },
    dentro(v) { dentro = v; ambiente(); },
    /* numero de golpe y fase 0..1, con o sin sonido */
    pulso() { const t = activa ? Math.max(0, ctx.currentTime - inicio) : performance.now() / 1000; return { n: Math.floor(t / T), fase: (t % T) / T }; }
  };
})();
