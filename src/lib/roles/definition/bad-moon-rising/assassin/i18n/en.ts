const en = {
  name: 'Assassin',
  description:
    'Once per game, at night*, choose a player: they die, even if for some reason they could not.',
  quote: 'A poison most foul, and a blade most sharp.',

  lines: [
    { type: 'NIGHT', text: 'Once per game at night, choose a player. They die, bypassing all protection.' },
    { type: 'CAVEAT', text: 'Can only be used once per game.' },
    { type: 'WIN', text: 'Your team wins if the Demon survives.' },
  ],

  // NightAction UI
  info: 'Choose a Player to Kill',
  selectPlayer: '{player} chooses a player to assassinate.',

  // History
  history: {
    assassinatedPlayer: '{player} chose to assassinate {target}',
  },
} as const

export default en
