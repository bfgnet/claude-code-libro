# reservas-demo

Mini sistema de reservas de salas, hecho para practicar el
capítulo 6 de «Claude Code: De Principiante a Experto».

## Qué hace

- Crea y cancela reservas de una sala.
- Impide dos reservas que se solapen en la misma sala.
- Limita cada reserva a un máximo de 2 horas.

## Cómo se usa

    npm start      # ejecuta una demostración por consola
    npm run claudemd   # revisa CLAUDE.md (Node 20 o superior)
    npm run peticion -- docs/peticiones/x.md   # revisa una petición
    npm run historial  # revisa tu historial de Git (cap. 6)
    npm run lab -- preparar | comprobar | reiniciar
    npm test       # ejecuta las pruebas (Node 20 o superior)

## Estructura

    src/index.js          demostración por consola
    src/reservas.js       crear, cancelar y listar reservas
    src/disponibilidad.js detección de solapes
    src/validacion.js     reglas de una reserva válida
    test/                 pruebas automáticas
    docs/decisiones.md    decisiones de diseño
    scripts/              comprobadores y laboratorio de Git
    plantilla/            peticion.md
    laboratorio/          (se crea con npm run lab -- preparar)
    docs/peticiones/      aquí van tus peticiones (cap. 5)

No hay base de datos: las reservas viven en memoria.
