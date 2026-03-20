const es = {
  name: 'Abogado del Diablo',
  description:
    'Cada noche, elige un jugador (diferente a la noche anterior): si es ejecutado mañana, no muere.',
  quote: 'Mi cliente no es culpable. Me aseguraré de ello.',
  lines: [
    { type: 'NIGHT', text: 'Cada noche, elige un jugador para proteger de la ejecución mañana.' },
    { type: 'CAVEAT', text: 'No puedes elegir al mismo jugador dos noches seguidas.' },
    { type: 'WIN', text: 'Protege al Demonio y ayuda al mal a ganar.' },
  ],

  // NightAction UI
  info: 'Elige un Jugador',
  selectPlayerToProtect: 'Despierta a {player} y pídele que señale a un jugador para proteger de la ejecución.',

  // History
  history: {
    protectedPlayer: '{player} eligió proteger a {target} de la ejecución de mañana',
  },
} as const

export default es
