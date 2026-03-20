const es = {
  name: 'Exorcista',
  description:
    'Cada noche*, elige un jugador (diferente a la noche anterior): si es el Demonio, no despierta esta noche.',
  quote: '¡Por el poder que me ha sido otorgado, te destierro!',
  lines: [
    { type: 'NIGHT', text: 'Cada noche, elige un jugador. Si es el Demonio, no despierta esta noche.' },
    { type: 'CAVEAT', text: 'No puedes elegir al mismo jugador dos noches seguidas.' },
    { type: 'WIN', text: 'Ejecuta al Demonio para ganar.' },
  ],

  // NightAction UI
  info: 'Elige un Jugador',
  selectPlayerToExorcise: 'Despierta a {player} y pídele que señale a un jugador para exorcizar.',

  // History
  history: {
    exorcisedPlayer: '{player} eligió exorcizar a {target}',
  },
} as const

export default es
