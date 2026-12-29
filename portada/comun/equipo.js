/* EL EQUIPO
   Cada persona es un dibujo. Para que se parezca a alguien real basta con cambiar estos rasgos.
   'jefe' es el propietario (dibujado a partir de su foto). Los demas son PROVISIONALES.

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
  jefe:       { nombre: 'DJ Paul', papel: 'El boss · paellas y DJ', piel: '#d2946c', pelo: '#33261f', canas: '#a39d97', peinado: 'jefe', barba: 'canosa', ojos: '#6f93ab', gafas: false, ropa: '#f2f7ff' }
};
