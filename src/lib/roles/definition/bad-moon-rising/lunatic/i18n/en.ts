const en = {
  name: 'Lunatic',
  description:
    'You think you are a Demon, but you are not. The Demon knows who you are & who you choose at night.',
  quote: 'I am the night... I think.',
  lines: [
    { type: 'NIGHT', text: 'Each night, you "choose" a player to kill, but nothing happens.' },
    { type: 'INFO', text: 'On the first night, the Storyteller shows you fake Minions and bluffs.' },
    { type: 'CAVEAT', text: 'You do not know you are the Lunatic. You believe you are the Demon.' },
    { type: 'WIN', text: 'Execute the Demon to win.' },
  ],

  // Setup action: choose demon token
  lunaticSetupTitle: 'Lunatic Setup',
  lunaticSetupDescription:
    'Choose which Demon token the Lunatic will see during role revelation. The Lunatic believes they are this Demon.',
  chooseDemonToken: 'Choose Demon token to show',

  // First night: fake minions (narrator setup)
  selectFakeMinionsTitle: 'Select Fake Minions',
  selectFakeMinionsDescription:
    'Choose which players to show the Lunatic as their "Minions". These are fake — the Lunatic is not the Demon.',
  selectPlayersAsFakeMinions: 'Select players to show as Minions',

  // First night: show fake minions (player-facing, looks identical to Imp)
  demonMinionsTitle: 'Your Minions',
  demonMinionsDescription: 'These players are on your evil team.',
  theseAreYourMinions: 'These are your Minions:',

  // First night: bluffs (same as Imp)
  selectBluffsTitle: 'Select Bluffs',
  selectBluffsDescription:
    'Choose 3 good roles not in play. These will be shown to the Lunatic as safe bluffs.',
  selectThreeBluffs: 'Select 3 roles as bluffs',
  bluffsSelected: '{count} of 3 selected',
  demonBluffsTitle: 'Your Bluffs',
  demonBluffsDescription:
    'These good roles are NOT in play. You may bluff as one of them.',
  theseAreYourBluffs: 'These roles are not in play:',

  // History
  history: {
    choseToKill: '{player} (Lunatic) chose to "kill" {target}',
    shownFakeInfo: '{player} (Lunatic) was shown fake demon information: ',
  },
} as const

export default en
