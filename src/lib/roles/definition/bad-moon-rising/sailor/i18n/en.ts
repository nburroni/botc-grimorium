const en = {
  name: 'Sailor',
  description:
    "Each night, choose an alive player: either you or they are drunk until dusk. You can't die.",
  quote: "I'll drink any one of yer under the table! You! The chatterbox! Reckon you can take me? No? Howza 'bout you, Grandma? You ever tried Old McKillys Extra Spiced Rum before? Guaranteed to put hairs on yer chest! Step aboard, aye!",
  lines: [
    { type: 'NIGHT', text: 'Each night, choose a player. One of you becomes drunk until dusk.' },
    { type: 'PROTECT', text: 'You cannot die.' },
    { type: 'WIN', text: 'Execute the Demon to win.' },
  ],

  // NightAction UI
  info: 'Choose a Player',
  selectPlayerToDrunk: 'Wake {player} and ask them to point to a player to make drunk.',

  // History
  history: {
    madePlayerDrunk: '{player} chose {target} to become drunk',
    survivedKill: '{player} tried to kill {target}, but the Sailor survived',
  },
} as const

export default en
