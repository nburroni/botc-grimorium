const es = {
  name: 'Lunático',
  description:
    'Crees que eres un Demonio, pero no lo eres. El Demonio sabe quién eres y a quién eliges por la noche.',
  quote: 'Estoy seguro de ello. ¡Me persiguen! ¡Yo soy quien manda!',
  lines: [
    { type: 'NIGHT', text: 'Cada noche, "eliges" un jugador para matar, pero no pasa nada.' },
    { type: 'INFO', text: 'La primera noche, el Narrador te muestra Secuaces y faroles falsos.' },
    { type: 'CAVEAT', text: 'No sabes que eres el Lunático. Crees que eres el Demonio.' },
    { type: 'WIN', text: 'Ejecuta al Demonio para ganar.' },
  ],

  // Setup action: choose demon token
  lunaticSetupTitle: 'Configuración del Lunático',
  lunaticSetupDescription:
    'Elige qué ficha de Demonio verá el Lunático durante la revelación de roles. El Lunático cree que es este Demonio.',
  chooseDemonToken: 'Elegir ficha de Demonio a mostrar',

  // First night: fake minions (narrator setup)
  selectFakeMinionsTitle: 'Seleccionar Secuaces Falsos',
  selectFakeMinionsDescription:
    'Elige qué jugadores mostrar al Lunático como sus "Secuaces". Son falsos — el Lunático no es el Demonio.',
  selectPlayersAsFakeMinions: 'Selecciona jugadores para mostrar como Secuaces',

  // First night: show fake minions (player-facing, looks identical to Imp)
  demonMinionsTitle: 'Tus Secuaces',
  demonMinionsDescription: 'Estos jugadores están en tu equipo malvado.',
  theseAreYourMinions: 'Estos son tus Secuaces:',

  // First night: bluffs (same as Imp)
  selectBluffsTitle: 'Seleccionar Faroles',
  selectBluffsDescription:
    'Elige 3 roles buenos que no están en juego. Estos se mostrarán al Lunático como faroles seguros.',
  selectThreeBluffs: 'Selecciona 3 roles como faroles',
  bluffsSelected: '{count} de 3 seleccionados',
  demonBluffsTitle: 'Tus Faroles',
  demonBluffsDescription:
    'Estos roles buenos NO están en juego. Puedes fingir ser uno de ellos.',
  theseAreYourBluffs: 'Estos roles no están en juego:',

  // History
  history: {
    choseToKill: '{player} (Lunático) eligió "matar" a {target}',
    shownFakeInfo: '{player} (Lunático) recibió información falsa de demonio: ',
  },
} as const

export default es
