const en = {
  name: 'Shabaloth',
  description:
    'Each night*, choose 2 players: they die. A dead player you chose last night might be regurgitated.',
  quote: "Blarg f'taag nm mataan! No sho gumtha m'sik na yuuu. Fluuuuuuuuurg h-sikkkh.",
  lines: [
    { type: 'NIGHT', text: 'Each night (except the first), choose 2 players to kill.' },
    { type: 'KILL', text: 'A previously killed player might come back to life (narrator-managed).' },
    { type: 'TEAM', text: 'On the first night, you learn who your Minions are.' },
    { type: 'WIN', text: 'Double kills make short work of the town.' },
  ],

  // First night: minions
  demonMinionsTitle: 'Your Minions',
  demonMinionsDescription: 'These players are on your evil team.',
  theseAreYourMinions: 'These are your Minions:',

  // First night: bluffs
  selectBluffsTitle: 'Select Bluffs',
  selectBluffsDescription:
    'Choose 3 good roles not in play. These will be shown to the Demon as safe bluffs.',
  selectThreeBluffs: 'Select 3 roles as bluffs',
  demonBluffsTitle: 'Your Bluffs',
  demonBluffsDescription:
    'These good roles are NOT in play. You may bluff as one of them.',
  theseAreYourBluffs: 'These roles are not in play:',

  // Subsequent nights
  chooseTwoVictims: 'Choose 2 players to kill',

  // History
  history: {
    choseToKill: '{player} chose to kill {target1} and {target2}',
    shownMinionsAndBluffs:
      '{player} was shown their Minions and given bluffs: ',
  },
} as const

export default en
