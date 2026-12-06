# reservas-demo

Mini sistema de reservas de salas, hecho para practicar el
capítulo 7 de «Claude Code: De Principiante a Experto».

## Qué hace

- Crea y cancela reservas de una sala.
- Impide dos reservas que se solapen en la misma sala.
- Limita cada reserva a un máximo de 2 horas.

## Cómo se usa

    npm start          # ejecuta una demostración por consola
    npm test           # ejecuta las pruebas (Node 20 o superior)
    npm run claudemd   # revisa CLAUDE.md (cap. 4)
    npm run peticion -- docs/peticiones/x.md   # cap. 5
    npm run modelo     # modelo de consumo de tokens (cap. 7)
    npm run statusline:probar   # prueba la barra de estado
    npm run ctx -- generar | filtrar | borrar   # laboratorio
    npm run registro   # revisa tu registro y tu regla

## Estructura

    src/                  código de la aplicación
    test/                 pruebas automáticas
    docs/decisiones.md    decisiones de diseño
    docs/peticiones/      tus peticiones (cap. 5)
    scripts/              comprobadores, modelo y barra de estado
    plantilla/            registro y regla en blanco, ejemplos malos
    laboratorio/          (se crea con npm run ctx -- generar)

Tus entregas del capítulo 7 van en `docs/registro-sesion.csv` y
`docs/regla-contexto.md` (se copian desde `plantilla/`).

No hay base de datos: las reservas viven en memoria.
Todos los números de `plantilla/` son inventados.
