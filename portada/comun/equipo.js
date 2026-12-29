/* EL EQUIPO
   Cada persona es un dibujo. Para que se parezca a alguien real basta con cambiar estos rasgos.
   'jefe', 'kike', 'mayuli', 'cristiane' y las dos artistas estan dibujados a partir de sus fotos. Los demas son PROVISIONALES.

   piel:    '#f6cfae' muy clara · '#e8b48c' clara · '#c98b62' morena · '#8d5a3b' oscura
   pelo:    color (negro '#1f1a1a', castaño '#5a3826', rubio '#e0b45c', pelirrojo '#b5502b', canoso '#b8b4ae')
   peinado: 'corto' · 'largo' · 'coleta' · 'mono' · 'rizado' · 'tupe' · 'calvo'
   barba:   false · 'completa' · 'perilla' · 'bigote' · 'sombra'
   gafas:   true / false
   ropa:    color del uniforme
*/
window.EQUIPO = {
  cocinero:   { nombre: '', papel: 'Cocina',         piel: '#c98b62', pelo: '#1f1a1a', peinado: 'corto', barba: 'completa', gafas: false, ropa: '#f4f4f4' },
  camarera:   { nombre: '', papel: 'Sala',           piel: '#e8b48c', pelo: '#5a3826', peinado: 'coleta', barba: false,     gafas: false, ropa: '#23232b' },
  camarero:   { nombre: '', papel: 'Barra',          piel: '#e8b48c', pelo: '#1f1a1a', peinado: 'tupe',  barba: 'sombra',   gafas: false, ropa: '#23232b' },
  animador:   { nombre: '', papel: 'Animación',      piel: '#f6cfae', pelo: '#b5502b', peinado: 'rizado', barba: false,     gafas: false, ropa: '#ff5c35' },
  dj:         { nombre: '', papel: 'DJ',             piel: '#8d5a3b', pelo: '#1f1a1a', peinado: 'corto', barba: 'perilla',  gafas: false, ropa: '#2b0080' },
  kike:       { nombre: 'Kike', papel: 'Puerta de la cena show y voz', piel: '#7a4a32', pelo: '#181210', peinado: 'durag', barba: 'poblada', gafas: false, ropa: '#1b1a21' },
  mayuli:     { nombre: 'Mayuli',    papel: 'Sala', piel: '#d69a72', pelo: '#1b1411', peinado: 'afro',  barba: false, gafas: false, ojos: '#4a2c1a', ropa: '#1f1e26' },
  cristiane:  { nombre: 'Cristiane', papel: 'Sala', piel: '#f1c3a2', pelo: '#6b4630', mechas: '#a9764c', peinado: 'largo', barba: false, gafas: false, ojos: '#6f93ab', ropa: '#1f1e26' },
  artistaAzul:  { nombre: '', papel: 'Artista del show', piel: '#efc1a2', pelo: '#f6dc8e', peinado: 'peluca',  barba: false, gafas: false, ojos: '#4a6c8f', ropa: '#2450c8' },
  artistaFuego: { nombre: '', papel: 'Artista del show y fuego', piel: '#dfa781', pelo: '#e6c58c', peinado: 'coletaza', barba: false, gafas: false, ojos: '#6b4a32', ropa: '#17151d' },
  jefe:       { nombre: 'DJ Paul', papel: 'El boss · paellas y DJ', piel: '#d2946c', pelo: '#33261f', canas: '#a39d97', peinado: 'jefe', barba: 'canosa', ojos: '#6f93ab', gafas: false, ropa: '#f2f7ff' }
};
