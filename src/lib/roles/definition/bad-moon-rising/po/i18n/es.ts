const es = {
  name: 'Po',
  description:
    'Cada noche*, puedes elegir un jugador: muere. Si no elegiste a nadie anoche, elige 3 jugadores esta noche: mueren.',
  quote: 'Cenizas. Cenizas. Todos caen.',
  lines: [
    { type: 'NIGHT', text: 'Cada noche (excepto la primera), elige un jugador para matar — o no elijas a nadie.' },
    { type: 'KILL', text: 'Si no elegiste a nadie anoche, puedes elegir hasta 3 jugadores para matar esta noche.' },
    { type: 'TEAM', text: 'La primera noche, descubres quiénes son tus Secuaces.' },
    { type: 'WIN', text: 'La paciencia se recompensa con un asesinato triple.' },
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
  chooseVictimOrSkip: 'Elige un jugador para matar, o sáltalo para cargar',
  chooseUpToThreeVictims: 'Elige hasta 3 jugadores para matar (cargado)',
  skipKill: 'Saltar (Cargar)',
  charged: 'CARGADO',

  // History
  history: {
    choseToKill: '{player} eligió matar a {target}',
    choseToKillMultiple: '{player} eligió matar a múltiples objetivos',
    choseToSkip: '{player} (Po) eligió saltarse su asesinato — cargando',
    shownMinionsAndBluffs: '{player} vio a sus Secuaces y recibió faroles: ',
  },
} as const

export default es
