const en = {
  name: 'Courtier',
  description:
    'Once per game, at night, choose a player: they are poisoned for 3 days and 3 nights.',
  quote: 'Wine, cheese, cake... is there anything I can get for you?',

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
