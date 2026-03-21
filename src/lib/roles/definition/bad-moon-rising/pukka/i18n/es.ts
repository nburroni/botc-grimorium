const es = {
  name: 'Pukka',
  description:
    'Cada noche, elige un jugador: está envenenado. El jugador previamente envenenado muere y se cura.',
  quote: 'Ven, siéntate. Come. Bebe. Sé feliz.',
  lines: [
    { type: 'NIGHT', text: 'Cada noche, elige un jugador para envenenar.' },
    { type: 'KILL', text: 'El jugador previamente envenenado muere cuando eliges un nuevo objetivo.' },
    { type: 'TEAM', text: 'La primera noche, descubres quiénes son tus Secuaces.' },
    { type: 'WIN', text: 'Tu veneno es insidioso — las habilidades fallan antes de la muerte.' },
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
  choosePoisonTarget: 'Elige un jugador para envenenar',

  // History
  history: {
    choseToPoisonAndKill: '{player} eligió envenenar a {target}',
    previousTargetDied: 'El objetivo anterior del Pukka, {target}, muere',
    shownMinionsAndBluffs: '{player} vio a sus Secuaces y recibió faroles: ',
  },
} as const

export default es
