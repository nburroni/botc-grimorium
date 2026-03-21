const en = {
  name: 'Courtier',
  description:
    'Once per game, at night, choose a character: they are drunk for 3 nights & 3 days.',
  quote: 'I am more afraid of an army of one hundred sheep led by a lion than an army of one hundred lions led by a sheep.',

  lines: [
    { type: 'NIGHT', text: 'Once per game at night, choose a player to poison for 3 days and nights.' },
    { type: 'CAVEAT', text: 'You do not learn if you chose the Demon.' },
    { type: 'WIN', text: 'Execute the Demon to win.' },
  ],

  // NightAction UI
  info: 'Choose a Player to Poison',
  selectPlayer: 'Wake {player} and ask them to point to a player to poison.',

  // History
  history: {
    poisonedPlayer: '{player} chose to poison {target} for 3 rounds',
  },
} as const

export default en
