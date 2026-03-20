const es = {
  name: 'Profesor',
  description:
    'Una vez por partida, de noche*, elige un jugador muerto: si es del pueblo, resucita.',
  quote: 'En este brillante informe post-mortem, puedes ver claramente que...',

  lines: [
    { type: 'NIGHT', text: 'Una vez por partida, elige un jugador muerto. Si es del pueblo, resucita.' },
    { type: 'CAVEAT', text: 'Solo puede usarse una vez por partida.' },
    { type: 'WIN', text: 'Ejecuta al Demonio para ganar.' },
  ],

  // NightAction UI
  info: 'Elige un Jugador Muerto',
  selectPlayer: 'Despierta a {player} y pídele que señale a un jugador muerto para resucitar.',

  // History
  history: {
    resurrectedPlayer: '{player} eligió resucitar a {target}',
    resurrectionFailed: '{player} intentó resucitar a {target} pero estaba malfuncionando',
  },
} as const

export default es
