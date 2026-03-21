const en = {
  name: 'Po',
  description:
    'Each night*, you may choose a player: they die. If you chose no-one last night, choose 3 players tonight: they die.',
  quote: 'Ashes. Ashes. They all fall down.',
  lines: [
    { type: 'NIGHT', text: 'Each night (except the first), choose a player to kill — or choose nobody.' },
    { type: 'KILL', text: 'If you chose nobody last night, you may choose up to 3 players to kill tonight.' },
    { type: 'TEAM', text: 'On the first night, you learn who your Minions are.' },
    { type: 'WIN', text: 'Patience is rewarded with a triple kill.' },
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
  chooseVictimOrSkip: 'Choose a player to kill, or skip to charge',
  chooseUpToThreeVictims: 'Choose up to 3 players to kill (charged)',
  skipKill: 'Skip (Charge Up)',
  charged: 'CHARGED',

  // History
  history: {
    choseToKill: '{player} chose to kill {target}',
    choseToKillMultiple: '{player} chose to kill multiple targets',
    choseToSkip: '{player} (Po) chose to skip their kill — charging up',
    shownMinionsAndBluffs:
      '{player} was shown their Minions and given bluffs: ',
  },
} as const

export default en
