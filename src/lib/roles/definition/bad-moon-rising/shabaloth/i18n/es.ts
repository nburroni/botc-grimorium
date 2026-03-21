const es = {
  name: 'Shabaloth',
  description:
    'Cada noche*, elige 2 jugadores: mueren. Un jugador muerto que elegiste podría ser regurgitado.',
  quote: 'Devora sin hambre, consume sin necesidad.',
  lines: [
    { type: 'NIGHT', text: 'Cada noche (excepto la primera), elige 2 jugadores para matar.' },
    { type: 'KILL', text: 'Un jugador previamente asesinado podría volver a la vida (gestionado por el narrador).' },
    { type: 'TEAM', text: 'La primera noche, descubres quiénes son tus Secuaces.' },
    { type: 'WIN', text: 'Los asesinatos dobles acaban rápido con el pueblo.' },
  ],

  // First night: minions
  demonMinionsTitle: 'Tus Secuaces',
  demonMinionsDescription: 'Estos jugadores están en tu equipo malvado.',
  theseAreYourMinions: 'Estos son tus Secuaces:',

  // First night: bluffs
  selectBluffsTitle: 'Seleccionar Faroles',
  selectBluffsDescription:
    'Elige 3 roles buenos que no están en juego. Estos se mostrarán al Demonio como faroles seguros.',
  selectThreeBluffs: 'Selecciona 3 roles como faroles',
  demonBluffsTitle: 'Tus Faroles',
  demonBluffsDescription:
    'Estos roles buenos NO están en juego. Puedes fingir ser uno de ellos.',
  theseAreYourBluffs: 'Estos roles no están en juego:',

  // Subsequent nights
  chooseTwoVictims: 'Elige 2 jugadores para matar',

  // History
  history: {
    choseToKill: '{player} eligió matar a {target1} y {target2}',
    shownMinionsAndBluffs: '{player} vio a sus Secuaces y recibió faroles: ',
  },
} as const

export default es
