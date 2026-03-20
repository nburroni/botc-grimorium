const en = {
  name: "Devil's Advocate",
  description:
    'Each night, choose a player (different to last night): if they are executed tomorrow, they do not die.',
  quote: 'My client is not guilty. I will make sure of it.',
  lines: [
    { type: 'NIGHT', text: 'Each night, choose a player to protect from execution tomorrow.' },
    { type: 'CAVEAT', text: 'You cannot choose the same player two nights in a row.' },
    { type: 'WIN', text: 'Protect the Demon and help evil win.' },
  ],

  // NightAction UI
  info: 'Choose a Player',
  selectPlayerToProtect: 'Wake {player} and ask them to point to a player to protect from execution.',

  // History
  history: {
    protectedPlayer: "{player} chose to protect {target} from tomorrow's execution",
  },
} as const

export default en
