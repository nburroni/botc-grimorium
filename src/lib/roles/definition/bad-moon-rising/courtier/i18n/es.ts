const es = {
  name: 'Cortesano',
  description:
    'Una vez por partida, de noche, elige un jugador: queda envenenado durante 3 días y 3 noches.',
  quote: 'Vino, queso, pastel... ¿hay algo que pueda ofrecerle?',

  lines: [
    { type: 'NIGHT', text: 'Una vez por partida, elige un jugador para envenenar durante 3 días y noches.' },
    { type: 'CAVEAT', text: 'No sabes si elegiste al Demonio.' },
    { type: 'WIN', text: 'Ejecuta al Demonio para ganar.' },
  ],

  // NightAction UI
  info: 'Elige un Jugador para Envenenar',
  selectPlayer: 'Despierta a {player} y pídele que señale a un jugador para envenenar.',

  // History
  history: {
    poisonedPlayer: '{player} eligió envenenar a {target} durante 3 rondas',
  },
} as const

export default es
