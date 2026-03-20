const es = {
  name: 'Camarera',
  description:
    'Cada noche, elige 2 jugadores vivos (no tú): aprendes cuántos despertaron esta noche por su habilidad.',
  quote: 'He trabajado aquí durante muchos años, y no pienso parar pronto.',

  lines: [
    { type: 'NIGHT', text: 'Cada noche, elige 2 jugadores. Aprende cuántos de ellos despertaron esta noche por su habilidad.' },
    { type: 'CAVEAT', text: 'No puedes elegirte a ti misma.' },
    { type: 'WIN', text: 'Ejecuta al Demonio para ganar.' },
  ],

  // NightAction UI
  info: 'Elige 2 Jugadores',
  selectPlayers: 'Despierta a {player} y pídele que señale a 2 jugadores.',
  inputCount: '¿Cuántos de los jugadores elegidos despertaron esta noche?',
  wokeCount: '{count} despertaron',

  // History
  history: {
    checkedPlayers: '{player} verificó a {target1} y {target2}: {count} despertaron',
  },
} as const

export default es
