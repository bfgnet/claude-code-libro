# reservas-demo

Mini sistema de reservas de salas, hecho para practicar el
capítulo 1 de «Claude Code: De Principiante a Experto».

## Qué hace

- Crea y cancela reservas de una sala.
- Impide dos reservas que se solapen en la misma sala.
- Limita cada reserva a un máximo de 2 horas.

## Cómo se usa

    npm start      # ejecuta una demostración por consola
    npm test       # ejecuta las pruebas (Node 20 o superior)

## Estructura

    src/index.js          demostración por consola
    src/reservas.js       crear, cancelar y listar reservas
    src/disponibilidad.js detección de solapes
    src/validacion.js     reglas de una reserva válida
    test/                 pruebas automáticas
    docs/decisiones.md    decisiones de diseño

No hay base de datos: las reservas viven en memoria.
