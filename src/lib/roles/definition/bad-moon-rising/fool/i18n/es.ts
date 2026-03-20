const es = {
  name: 'Bufón',
  description:
    'La primera vez que mueres, no lo haces.',
  quote: '¿La muerte? ¡Qué divertido!',
  lines: [
    { type: 'PASSIVE', text: 'La primera vez que morirías, sobrevives.' },
    { type: 'CAVEAT', text: 'Esta protección se consume al usarse — aún puedes morir después.' },
    { type: 'WIN', text: 'Ejecuta al Demonio para ganar.' },
  ],

  // RoleReveal UI
  info: 'Bufón',
} as const

export default es
