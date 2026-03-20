const es = {
  name: 'Dama del Té',
  description:
    'Si tus dos vecinos vivos son buenos, no pueden morir.',
  quote: 'Ven, siéntate. Toma una taza de té.',
  lines: [
    { type: 'PASSIVE', text: 'Si tus dos vecinos vivos son buenos, no pueden morir.' },
    { type: 'CAVEAT', text: 'Si un vecino es malvado, la protección se pierde.' },
    { type: 'WIN', text: 'Ejecuta al Demonio para ganar.' },
  ],

  info: 'Dama del Té',
} as const

export default es
