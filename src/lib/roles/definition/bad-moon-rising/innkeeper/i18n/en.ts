const en = {
  name: 'Innkeeper',
  description:
    "Each night*, choose 2 players: they can't die tonight, but 1 is drunk until dusk.",
  quote: 'Come inside, fair traveller, and rest your weary bones. Drink and be merry, for the legions of the Dark One shall not harass thee tonight.',
  lines: [
    { type: 'NIGHT', text: 'Each night, choose 2 players to protect. One of them becomes drunk.' },
    { type: 'CAVEAT', text: 'You do not wake on the first night.' },
    { type: 'WIN', text: 'Execute the Demon to win.' },
  ],

  // NightAction UI
  info: 'Choose Two Players',
  selectPlayersToProtect: 'Wake {player} and ask them to point to two players to protect.',
  chooseDrunkPlayer: 'Choose which of the two protected players becomes drunk until dusk.',

  // History
  history: {
    protectedPlayers: '{player} protected {target1} and {target2}, and made {drunk} drunk',
  },
} as const

export default en
