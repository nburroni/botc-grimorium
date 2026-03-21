const en = {
  name: 'Goon',
  description:
    'Each night, the 1st player to choose you with their ability is drunk until dusk. You become their alignment.',
  quote: "Yes boss. I explained fings real good to dat geezer. He don't want me explain it again. Nah boss, I don't need no doctor - it's only a knife wound. Be right come mornin'",

  lines: [
    { type: 'NIGHT', text: 'Each night, the 1st player to choose you with their ability is drunk until dusk.' },
    { type: 'INFO', text: 'You become the alignment of the player who targeted you.' },
    { type: 'WIN', text: 'Your win condition depends on your current alignment.' },
  ],

  // NightAction UI
  info: 'Goon Targeted',
  selectTargeter: 'Who chose {player} with their ability tonight?',
  noOneTargeted: 'No one targeted the Goon',
  alignmentTitle: 'Goon Alignment',
  chooseAlignment: '{targeter} targeted the Goon. What alignment does the Goon become?',
  alignGood: 'Becomes Good',
  alignEvil: 'Becomes Evil',

  // History
  history: {
    targeted: '{player} was targeted by {targeter} — becoming {alignment}.',
    noTarget: '{player} was not targeted by anyone tonight.',
  },
} as const

export default en
