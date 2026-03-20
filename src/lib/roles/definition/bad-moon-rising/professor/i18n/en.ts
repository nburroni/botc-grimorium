const en = {
  name: 'Professor',
  description:
    'Once per game, at night*, choose a dead player: if they are a Townsfolk, they are resurrected.',
  quote: 'In this brilliant post-mortem report, you can clearly see that...',

  lines: [
    { type: 'NIGHT', text: 'Once per game at night, choose a dead player. If they are a Townsfolk, they are resurrected.' },
    { type: 'CAVEAT', text: 'Can only be used once per game.' },
    { type: 'WIN', text: 'Execute the Demon to win.' },
  ],

  // NightAction UI
  info: 'Choose a Dead Player',
  selectPlayer: 'Wake {player} and ask them to point to a dead player to resurrect.',

  // History
  history: {
    resurrectedPlayer: '{player} chose to resurrect {target}',
    resurrectionFailed: '{player} tried to resurrect {target} but was malfunctioning',
  },
} as const

export default en
