const en = {
  name: "Devil's Advocate",
  description:
    "Each night, choose a living player (different to last night): if executed tomorrow, they don't die.",
  quote: "My client, should the objection be overruled, pleads innocent by virtue of the prosecution's non-observance of statute 27.B - incorrect or misleading conjugation of a verb. The fact that nine of the jury died last night is simply prima facie, which is, as Wills vs Thule set precedent for, further reason to acquit.",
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
