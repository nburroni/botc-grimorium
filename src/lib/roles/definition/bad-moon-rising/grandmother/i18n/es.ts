const es = {
  name: 'Abuela',
  description:
    'Empiezas sabiendo un jugador bueno. Si el Demonio lo mata, tú también mueres.',
  quote: 'Ven, siéntate en mi regazo y cuéntame todo sobre tu día.',

  lines: [
    { type: 'INFO', text: 'Empiezas sabiendo un jugador bueno — tu nieto.' },
    { type: 'CAVEAT', text: 'Si el Demonio mata a tu nieto, tú también mueres.' },
    { type: 'WIN', text: 'Ejecuta al Demonio para ganar.' },
  ],

  // SetupAction UI
  setupTitle: 'Configuración de Abuela',
  setupDescription:
    'Elige un jugador bueno para ser el nieto de la Abuela. La Abuela conocerá su identidad durante la revelación de rol.',
  chooseGrandchild: 'Elegir Nieto',

  // Custom RoleReveal
  yourGrandchildIs: 'Tu nieto es',

  // History
  history: {
    grandchildAssigned: 'El nieto de {player} es {grandchild}',
    grandmotherDied: '{player} murió porque su nieto {grandchild} fue asesinado por el Demonio',
  },
} as const

export default es
