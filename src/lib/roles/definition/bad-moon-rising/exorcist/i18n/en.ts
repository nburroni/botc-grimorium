const en = {
  name: 'Exorcist',
  description:
    'Each night*, choose a player (different to last night): if they are the Demon, they do not wake tonight.',
  quote: 'By the power vested in me, I banish thee!',
  lines: [
    { type: 'NIGHT', text: 'Each night, choose a player. If they are the Demon, they do not wake tonight.' },
    { type: 'CAVEAT', text: 'You cannot choose the same player two nights in a row.' },
    { type: 'WIN', text: 'Execute the Demon to win.' },
  ],

  // NightAction UI
  info: 'Choose a Player',
  selectPlayerToExorcise: 'Wake {player} and ask them to point to a player to exorcise.',

  // History
  history: {
    exorcisedPlayer: '{player} chose to exorcise {target}',
  },
} as const

export default en
