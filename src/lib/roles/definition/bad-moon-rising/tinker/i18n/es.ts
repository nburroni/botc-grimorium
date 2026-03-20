const es = {
  name: 'Hojalatero',
  description:
    'Podrías morir en cualquier momento.',
  quote: '¿Qué hace este botón?',
  lines: [
    { type: 'PASSIVE', text: 'El Narrador puede matarte en cualquier momento.' },
    { type: 'CAVEAT', text: 'Esto puede ocurrir durante el día o la noche.' },
    { type: 'WIN', text: 'Ejecuta al Demonio para ganar.' },
  ],

  info: 'Hojalatero',
} as const

export default es
