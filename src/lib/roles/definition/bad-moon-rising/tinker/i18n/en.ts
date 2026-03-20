const en = {
  name: 'Tinker',
  description:
    'You might die at any time.',
  quote: 'What does this button do?',
  lines: [
    { type: 'PASSIVE', text: 'The Storyteller may kill you at any time.' },
    { type: 'CAVEAT', text: 'This can happen during the day or at night.' },
    { type: 'WIN', text: 'Execute the Demon to win.' },
  ],

  info: 'Tinker',
} as const

export default en
