const en = {
  name: 'Fool',
  description:
    "The 1st time you die, you don't.",
  quote: "...and the King said 'What?! I've never even owned a pair of rubber pantaloons, let alone a custard cannon!' Ho-ho! Jolly day!",
  lines: [
    { type: 'PASSIVE', text: 'The first time you would die, you survive.' },
    { type: 'CAVEAT', text: 'This protection is consumed on use — you can still die after.' },
    { type: 'WIN', text: 'Execute the Demon to win.' },
  ],

  // RoleReveal UI
  info: 'Fool',
} as const

export default en
