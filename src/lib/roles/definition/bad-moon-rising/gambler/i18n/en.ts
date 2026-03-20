const en = {
  name: 'Gambler',
  description:
    'Each night*, choose a player & guess their role: if you guess wrong, you die.',
  quote: "Let's see what lady luck has in store for me tonight...",
  lines: [
    { type: 'NIGHT', text: 'Each night, choose a player and guess their role.' },
    { type: 'CAVEAT', text: 'If you guess wrong, you die.' },
    { type: 'WIN', text: 'Execute the Demon to win.' },
  ],

  // NightAction UI
  info: 'Choose a Player',
  selectPlayerToGuess: 'Wake {player} and ask them to point to a player and a role on their character sheet.',
  guessRole: 'Guess Role',
  selectRoleGuess: 'Select the role that {player} is guessing for {target}.',
  narratorDecision: 'Is the Guess Correct?',
  narratorDecisionDescription: '{player} guessed that {target} is the {role}. Is this correct?',
  correct: 'Correct',
  wrong: 'Wrong',

  // History
  history: {
    guessedCorrectly: '{player} correctly guessed that {target} is the {role}',
    guessedWrong: '{player} incorrectly guessed that {target} is the {role}',
  },
} as const

export default en
