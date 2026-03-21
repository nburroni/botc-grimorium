const en = {
  name: 'Professor',
  description:
    'Once per game, at night*, choose a dead player: if they are a Townsfolk, they are resurrected.',
  quote: "The process is simple. Attach the hydraulic confabulator to the modified chi matrix amplifier, add 20 CCs of pseudodorafine, keep his Z levels above 20%, and your husband will be fine. Now, all we need is a lightning strike.",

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
