const es = {
  name: 'Marinero',
  description:
    'Cada noche, elige un jugador vivo: tú o ellos están borrachos hasta el anochecer. No puedes morir.',
  quote: 'Un trago para mí y un trago para ti... esto es de lo bueno.',
  lines: [
    { type: 'NIGHT', text: 'Cada noche, elige un jugador. Uno de ustedes se emborracha hasta el anochecer.' },
    { type: 'PROTECT', text: 'No puedes morir.' },
    { type: 'WIN', text: 'Ejecuta al Demonio para ganar.' },
  ],

  // NightAction UI
  info: 'Elige un Jugador',
  selectPlayerToDrunk: 'Despierta a {player} y pídele que señale a un jugador para emborrachar.',

  // History
  history: {
    madePlayerDrunk: '{player} eligió a {target} para emborracharse',
    survivedKill: '{player} intentó matar a {target}, pero el Marinero sobrevivió',
  },
} as const

export default es
