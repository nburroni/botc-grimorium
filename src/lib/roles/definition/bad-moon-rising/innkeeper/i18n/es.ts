const es = {
  name: 'Posadero',
  description:
    'Cada noche*, elige 2 jugadores: no pueden morir esta noche, pero 1 está borracho hasta el anochecer.',
  quote: '¡Pasa! Siéntate, pon los pies en alto. ¿Qué te puedo servir?',
  lines: [
    { type: 'NIGHT', text: 'Cada noche, elige 2 jugadores para proteger. Uno de ellos se emborracha.' },
    { type: 'CAVEAT', text: 'No despiertas en la primera noche.' },
    { type: 'WIN', text: 'Ejecuta al Demonio para ganar.' },
  ],

  // NightAction UI
  info: 'Elige Dos Jugadores',
  selectPlayersToProtect: 'Despierta a {player} y pídele que señale a dos jugadores para proteger.',
  chooseDrunkPlayer: 'Elige cuál de los dos jugadores protegidos se emborracha hasta el anochecer.',

  // History
  history: {
    protectedPlayers: '{player} protegió a {target1} y {target2}, y emborrachó a {drunk}',
  },
} as const

export default es
