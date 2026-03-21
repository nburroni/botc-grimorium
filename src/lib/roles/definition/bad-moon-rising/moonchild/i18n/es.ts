const es = {
  name: 'Hijo de la Luna',
  description:
    'Cuando descubres que moriste, elige públicamente 1 jugador vivo. Si es bueno, también muere.',
  quote: 'La luna es mi madre. Yo soy su venganza.',

  lines: [
    { type: 'ON_DEATH', text: 'Cuando mueras, elige públicamente 1 jugador vivo. Si es bueno, también muere.' },
    { type: 'INFO', text: 'Tu elección es pública — todos ven a quién eliges.' },
    { type: 'WIN', text: 'Ejecuta al Demonio para ganar.' },
  ],

  // NightAction UI
  info: 'Venganza del Hijo de la Luna',
  selectPlayer: '{player} ha muerto. Elige un jugador para la venganza.',
  confirmTitle: 'Confirmar Muerte',
  confirmKill: '¿Es {target} bueno? ¿Debería morir?',
  killYes: 'Sí — el objetivo muere',
  killNo: 'No — el objetivo vive',

  // History
  history: {
    revengeKill: '{player} eligió a {target} para venganza — morirá.',
    revengeNoKill: '{player} eligió a {target} para venganza — pero no es bueno.',
  },
} as const

export default es
