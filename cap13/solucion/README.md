# Solución de referencia del capítulo 13

Una instantánea **completa** del proyecto, a partir de
`cap12/solucion/skills-1`:

    refactor-1/   # 46 pruebas · mutar 21 de 21 · refactor limpio

Qué cambia respecto a `skills-1`:

- `src/dominio/sistema.js`: `reservar()` pasa de 49 a 26 líneas.
  Fuera de `crearSistema()`, `limpiarTexto()` y `leerFranja()`; dentro,
  `existeRecurso()`, `activas()`, `comprobarCupo()` y
  `comprobarLibre()`. Mismos mensajes, mismo orden de comprobaciones,
  lo mismo exportado.
- `scripts/mutaciones.js`: las mutaciones 11 y 15 apuntan a su texto
  nuevo (la 11 sigue probando solo `consultar`).
- `scripts/comprobar-refactor.js` y el script `refactor`.
- `CLAUDE.md`: la línea del comprobador y la sección «Al refactorizar».
- `docs/decisiones.md`: decisiones 21 y 22.
- `.claude/skills/*/SKILL.md`: `argument-hint` entre comillas (sin
  ellas, YAML lo lee como una lista).
- `test/`: **sin cambios**.

El agente no es determinista: tus funciones tendrán otros nombres.
Compara el **estado** (pruebas intactas, `npm run refactor` limpio,
mutaciones aplicables), no las líneas.

Para usar `npm run refactor` en esta carpeta, haz `git init`, un
commit y `git tag inicio-refactor` antes de tocar nada.

`refactor-1/` es el punto de partida del capítulo 14.
