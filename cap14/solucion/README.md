# Solución de referencia del capítulo 14

Una instantánea **completa** del proyecto, a partir de
`cap13/solucion/refactor-1`:

    depuracion-1/   # 51 pruebas · mutar 23 de 23 · iguales en 4 zonas

Qué cambia respecto a `refactor-1`:

- `docs/requisitos.md`: RF-06 «No reservar en el pasado» con cuatro
  ejemplos, una línea en «Dentro de la v1» y la pregunta abierta sobre
  el pasado, quitada.
- `src/dominio/sistema.js`: `comprobarNoPasado()`, comparando con
  `minutosAhora()` (el arreglo), y su llamada en `reservar()`.
- `test/requisitos.test.js`: las cuatro pruebas de RF-06.
- `test/limites.test.js`: el vigilante, que fija cuatro zonas
  horarias con `process.env.TZ` y la restaura.
- `scripts/mutaciones.js`: mutaciones 22 y 23.
- `scripts/probar-zonas.js`, el script `zonas` y `.vscode/launch.json`.
- `CLAUDE.md`: la línea de `npm run zonas`.
- `docs/decisiones.md`: decisiones 23 y 24.

La versión con el fallo, para el paso 1, está en
`kit/rf06-pablo/src/dominio/sistema.js`.

`depuracion-1/` es el punto de partida del capítulo 15.
