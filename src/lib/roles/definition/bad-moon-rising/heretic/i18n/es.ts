const es = {
  name: 'Hereje',
  description:
    'Si el juego termina y estás vivo, tu equipo pierde. Debes ser ejecutado.',
  quote: 'La verdad es algo peligroso. A veces debe ser silenciada.',
  lines: [
    { type: 'PASSIVE', text: 'Si el juego termina mientras estás vivo, tu equipo pierde.' },
    { type: 'ADVICE', text: 'Convence al pueblo de ejecutarte — pero asegúrate de que el Demonio también muera.' },
    { type: 'WIN', text: 'Tu equipo debe ganar mientras estés muerto.' },
  ],
} as const

export default es
