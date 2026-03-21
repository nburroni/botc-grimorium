const es = {
  name: 'Matón',
  description:
    'Cada noche, el primer jugador que te elija con su habilidad está borracho hasta el anochecer. Te conviertes en su alineamiento.',
  quote: 'No soy lo que parezco. Tú tampoco.',

  lines: [
    { type: 'NIGHT', text: 'Cada noche, el primer jugador que te elija con su habilidad está borracho hasta el anochecer.' },
    { type: 'INFO', text: 'Te conviertes en el alineamiento del jugador que te eligió.' },
    { type: 'WIN', text: 'Tu condición de victoria depende de tu alineamiento actual.' },
  ],

  // NightAction UI
  info: 'Matón Elegido',
  selectTargeter: '¿Quién eligió a {player} con su habilidad esta noche?',
  noOneTargeted: 'Nadie eligió al Matón',
  alignmentTitle: 'Alineamiento del Matón',
  chooseAlignment: '{targeter} eligió al Matón. ¿En qué alineamiento se convierte el Matón?',
  alignGood: 'Se convierte en Bueno',
  alignEvil: 'Se convierte en Malo',

  // History
  history: {
    targeted: '{player} fue elegido por {targeter} — se convierte en {alignment}.',
    noTarget: '{player} no fue elegido por nadie esta noche.',
  },
} as const

export default es
