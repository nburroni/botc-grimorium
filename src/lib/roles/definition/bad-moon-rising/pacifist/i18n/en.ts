const en = {
  name: 'Pacifist',
  description:
    'Executed good players might not die.',
  quote: 'Distrust all in whom the impulse to punish is powerful.',
  lines: [
    { type: 'PASSIVE', text: 'When a good player is about to be executed, the Storyteller may choose to save them.' },
    { type: 'CAVEAT', text: 'This is at the Storyteller\'s discretion.' },
    { type: 'WIN', text: 'Execute the Demon to win.' },
  ],

  info: 'Pacifist',
} as const

export default en
