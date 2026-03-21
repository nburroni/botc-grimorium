const es = {
  name: 'Zombuul',
  description:
    'Cada noche*, elige un jugador: muere. La primera vez que mueres, aparentas morir pero sigues vivo.',
  quote: 'Los muertos caminan entre nosotros.',
  lines: [
    { type: 'NIGHT', text: 'Cada noche (excepto la primera), elige un jugador para matar.' },
    { type: 'KILL', text: 'La primera vez que mueres, aparentas estar muerto pero sigues siendo el Demonio.' },
    { type: 'TEAM', text: 'La primera noche, descubres quiénes son tus Secuaces.' },
    { type: 'WIN', text: 'Debes morir dos veces para morir de verdad.' },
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

  // History
  history: {
    choseToKill: '{player} eligió matar a {target}',
    shownMinionsAndBluffs: '{player} vio a sus Secuaces y recibió faroles: ',
    survivedDeath: '{player} (Zombuul) sobrevivió a la muerte — aparenta estar muerto pero sigue siendo el Demonio',
  },
} as const

export default es
