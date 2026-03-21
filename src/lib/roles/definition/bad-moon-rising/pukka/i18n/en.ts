const en = {
  name: 'Pukka',
  description:
    'Each night, choose a player: they are poisoned. The previously poisoned player dies then becomes healthy.',
  quote: 'You truly have been kind welcoming me into your beautiful home. I am so sorry I accidentally scratched you. A little thing. No matter. But please, take this golden toothpick as a humble token of my regret.',
  lines: [
    { type: 'NIGHT', text: 'Each night, choose a player to poison.' },
    { type: 'KILL', text: 'The previously poisoned player dies when you choose a new target.' },
    { type: 'TEAM', text: 'On the first night, you learn who your Minions are.' },
    { type: 'WIN', text: 'Your poison is insidious — abilities malfunction before death.' },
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
  choosePoisonTarget: 'Choose a player to poison',

  // History
  history: {
    choseToPoisonAndKill: '{player} chose to poison {target}',
    previousTargetDied: 'Previous Pukka target {target} dies',
    shownMinionsAndBluffs:
      '{player} was shown their Minions and given bluffs: ',
  },
} as const

export default en
