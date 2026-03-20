const es = {
  name: 'Asesino',
  description:
    'Una vez por partida, de noche*, elige un jugador: muere, incluso si por alguna razón no podría.',
  quote: 'Un veneno de lo más vil, y una hoja de lo más afilada.',

  lines: [
    { type: 'NIGHT', text: 'Una vez por partida, elige un jugador. Muere, ignorando toda protección.' },
    { type: 'CAVEAT', text: 'Solo puede usarse una vez por partida.' },
    { type: 'WIN', text: 'Tu equipo gana si el Demonio sobrevive.' },
  ],

  // NightAction UI
  info: 'Elige un Jugador para Matar',
  selectPlayer: '{player} elige a un jugador para asesinar.',

  // History
  history: {
    assassinatedPlayer: '{player} eligió asesinar a {target}',
  },
} as const

export default es
