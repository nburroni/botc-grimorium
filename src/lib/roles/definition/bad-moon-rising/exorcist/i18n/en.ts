const en = {
  name: 'Exorcist',
  description:
    "Each night*, choose a player (different to last night): the Demon, if chosen, learns who you are then doesn't wake tonight.",
  quote: 'We cast you out, every unclean spirit, every satanic power, every onslaught of the infernal adversary, every legion, every diabolical group and sect, in the name and by the power of Our Lord Jesus Christ. We command you, begone and fly far from the Church of God, from the souls made by God in His image and redeemed by the precious blood of the divine Lamb.',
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
