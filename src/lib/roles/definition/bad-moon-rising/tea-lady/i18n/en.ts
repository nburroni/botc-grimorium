const en = {
  name: 'Tea Lady',
  description:
    'If both your alive neighbors are good, they cannot die.',
  quote: 'Come now, sit down. Have a cup of tea.',
  lines: [
    { type: 'PASSIVE', text: 'If both your alive neighbors are good, they cannot die.' },
    { type: 'CAVEAT', text: 'If one neighbor is evil, protection is lost.' },
    { type: 'WIN', text: 'Execute the Demon to win.' },
  ],

  info: 'Tea Lady',
} as const

export default en
