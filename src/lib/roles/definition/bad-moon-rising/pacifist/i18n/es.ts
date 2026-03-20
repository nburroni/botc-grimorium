const es = {
  name: 'Pacifista',
  description:
    'Los jugadores buenos ejecutados podrían no morir.',
  quote: 'La violencia nunca es la respuesta.',
  lines: [
    { type: 'PASSIVE', text: 'Cuando un jugador bueno está a punto de ser ejecutado, el Narrador puede elegir salvarlo.' },
    { type: 'CAVEAT', text: 'Esto queda a discreción del Narrador.' },
    { type: 'WIN', text: 'Ejecuta al Demonio para ganar.' },
  ],

  info: 'Pacifista',
} as const

export default es
