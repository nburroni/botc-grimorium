const en = {
  name: 'Tinker',
  description:
    'You might die at any time.',
  quote: 'I think I see the problem. Luckily, I have an idea! This catapult will shoot twice as far with just a minor adjustment...',
  lines: [
    { type: 'PASSIVE', text: 'The Storyteller may kill you at any time.' },
    { type: 'CAVEAT', text: 'This can happen during the day or at night.' },
    { type: 'WIN', text: 'Execute the Demon to win.' },
  ],

  info: 'Tinker',
} as const

export default en
