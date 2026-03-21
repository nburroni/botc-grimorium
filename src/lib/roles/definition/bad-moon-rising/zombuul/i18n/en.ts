const en = {
  name: 'Zombuul',
  description:
    "Each night*, if no-one died today, choose a player: they die. The 1st time you die, you live but register as dead.",
  quote: 'I do not. Understand. Your ways. Fellow human. Show me. The dirt. Where the holy. Lay. Sleeping. I too. Must sleep. Soon.',
  lines: [
    { type: 'NIGHT', text: 'Each night (except the first), choose a player to kill.' },
    { type: 'KILL', text: 'The first time you die, you appear dead but are still the Demon.' },
    { type: 'TEAM', text: 'On the first night, you learn who your Minions are.' },
    { type: 'WIN', text: 'You must die twice to truly die.' },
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

  // History
  history: {
    choseToKill: '{player} chose to kill {target}',
    shownMinionsAndBluffs:
      '{player} was shown their Minions and given bluffs: ',
    survivedDeath: '{player} (Zombuul) survived death — appeared dead but is still the Demon',
  },
} as const

export default en
