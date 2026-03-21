const en = {
  name: 'Chambermaid',
  description:
    'Each night, choose 2 alive players (not yourself): you learn how many woke tonight due to their ability.',
  quote: "I aint seen nothin' untoward, Milady. Begging your pardon, but if I did see somethin', it certainly weren't the master o' the house sneaking into the professor's laboratory 'round eleven o'clock and mixing up fancy potions, just like you said, Miss.",

  lines: [
    { type: 'NIGHT', text: 'Each night, choose 2 players. Learn how many of them woke tonight due to their ability.' },
    { type: 'CAVEAT', text: 'You cannot choose yourself.' },
    { type: 'WIN', text: 'Execute the Demon to win.' },
  ],

  // NightAction UI
  info: 'Choose 2 Players',
  selectPlayers: 'Wake {player} and ask them to point to 2 players.',
  inputCount: 'How many of the chosen players woke tonight?',
  wokeCount: '{count} woke',

  // History
  history: {
    checkedPlayers: '{player} checked {target1} and {target2}: {count} woke',
  },
} as const

export default en
