const en = {
  name: 'Fool',
  description:
    'The first time you die, you do not.',
  quote: 'Death? How amusing!',
  lines: [
    { type: 'PASSIVE', text: 'The first time you would die, you survive.' },
    { type: 'CAVEAT', text: 'This protection is consumed on use — you can still die after.' },
    { type: 'WIN', text: 'Execute the Demon to win.' },
  ],

  // RoleReveal UI
  info: 'Fool',
} as const

export default en
