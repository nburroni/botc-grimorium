const en = {
  name: 'Tea Lady',
  description:
    "If both your alive neighbors are good, they can't die.",
  quote: 'If you are cold, tea will warm you. If you are too heated, tea will cool you. If you are depressed, tea will cheer you. If you are excited, tea will calm you.',
  lines: [
    { type: 'PASSIVE', text: 'If both your alive neighbors are good, they cannot die.' },
    { type: 'CAVEAT', text: 'If one neighbor is evil, protection is lost.' },
    { type: 'WIN', text: 'Execute the Demon to win.' },
  ],

  info: 'Tea Lady',
} as const

export default en
