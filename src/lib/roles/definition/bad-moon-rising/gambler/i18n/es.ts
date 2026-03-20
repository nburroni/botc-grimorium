const es = {
  name: 'Apostador',
  description:
    'Cada noche*, elige un jugador y adivina su rol: si adivinas mal, mueres.',
  quote: 'Veamos qué tiene la suerte preparado para mí esta noche...',
  lines: [
    { type: 'NIGHT', text: 'Cada noche, elige un jugador y adivina su rol.' },
    { type: 'CAVEAT', text: 'Si adivinas mal, mueres.' },
    { type: 'WIN', text: 'Ejecuta al Demonio para ganar.' },
  ],

  // NightAction UI
  info: 'Elige un Jugador',
  selectPlayerToGuess: 'Despierta a {player} y pídele que señale a un jugador y un rol en su hoja de personaje.',
  guessRole: 'Adivinar Rol',
  selectRoleGuess: 'Selecciona el rol que {player} está adivinando para {target}.',
  narratorDecision: '¿Es Correcta la Adivinanza?',
  narratorDecisionDescription: '{player} adivinó que {target} es el/la {role}. ¿Es correcto?',
  correct: 'Correcto',
  wrong: 'Incorrecto',

  // History
  history: {
    guessedCorrectly: '{player} adivinó correctamente que {target} es el/la {role}',
    guessedWrong: '{player} adivinó incorrectamente que {target} es el/la {role}',
  },
} as const

export default es
