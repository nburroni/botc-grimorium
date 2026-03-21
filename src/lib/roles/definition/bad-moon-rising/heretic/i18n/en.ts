const en = {
  name: 'Heretic',
  description:
    'If the game ends and you are alive, your team loses. You must be executed.',
  quote: 'The truth is a dangerous thing. Sometimes it must be silenced.',
  lines: [
    { type: 'PASSIVE', text: 'If the game ends while you are alive, your team loses.' },
    { type: 'ADVICE', text: 'Convince the town to execute you — but make sure the Demon dies too.' },
    { type: 'WIN', text: 'Your team must win while you are dead.' },
  ],
} as const

export default en
