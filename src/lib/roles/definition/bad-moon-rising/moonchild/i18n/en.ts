const en = {
  name: 'Moonchild',
  description:
    'When you learn that you died, publicly choose 1 alive player. If they are good, they die too.',
  quote: 'The moon is my mother. I am her revenge.',

  lines: [
    { type: 'ON_DEATH', text: 'When you die, publicly choose 1 alive player. If they are good, they die too.' },
    { type: 'INFO', text: 'Your choice is public — everyone sees who you pick.' },
    { type: 'WIN', text: 'Execute the Demon to win.' },
  ],

  // NightAction UI
  info: 'Moonchild Revenge',
  selectPlayer: '{player} has died. They choose a player for revenge.',
  confirmTitle: 'Confirm Kill',
  confirmKill: 'Is {target} good? Should they die?',
  killYes: 'Yes — target dies',
  killNo: 'No — target lives',

  // History
  history: {
    revengeKill: '{player} chose {target} for revenge — they will die.',
    revengeNoKill: '{player} chose {target} for revenge — but they are not good.',
  },
} as const

export default en
