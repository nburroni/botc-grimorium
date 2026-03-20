const en = {
  name: 'Grandmother',
  description:
    'You start knowing a good player. If the Demon kills them, you die too.',
  quote: 'Come now, sit on my knee and tell me all about your day.',

  lines: [
    { type: 'INFO', text: 'You start knowing a good player — your grandchild.' },
    { type: 'CAVEAT', text: 'If the Demon kills your grandchild, you die too.' },
    { type: 'WIN', text: 'Execute the Demon to win.' },
  ],

  // SetupAction UI
  setupTitle: 'Grandmother Setup',
  setupDescription:
    'Choose a good player to be the Grandmother\'s grandchild. The Grandmother will learn their identity during role reveal.',
  chooseGrandchild: 'Choose Grandchild',

  // Custom RoleReveal
  yourGrandchildIs: 'Your grandchild is',

  // History
  history: {
    grandchildAssigned: '{player}\'s grandchild is {grandchild}',
    grandmotherDied: '{player} died because their grandchild {grandchild} was killed by the Demon',
  },
} as const

export default en
