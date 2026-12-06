# Solución de referencia del capítulo 11

Una instantánea **completa** del proyecto, a partir de
`cap10/solucion/pruebas-2`:

    revision-1/   # pass 46 · mutar 21 de 21 · informe clasificado

Qué cambia respecto a `pruebas-2`:

- `src/servidor/servidor.js`: los POST exigen `application/json` (415).
- `src/servidor/pagina.html`: avisa si la petición no se completa.
- `test/servidor.test.js`: el ayudante envía `application/json` y hay
  una prueba nueva del 415.
- `docs/revision-1.md`: informe de ejemplo, ya clasificado.
- `docs/checklist-revision.md`, `docs/requisitos.md` (tres preguntas
  abiertas) y `docs/decisiones.md` (16 y 17).
- `scripts/comprobar-informe.js` y el script `informe`.

El agente no es determinista: tu código y tu informe serán otros.
Compara el **estado** (pruebas, hallazgos clasificados), no las líneas.

`revision-1/` es el punto de partida de los capítulos 12 a 15.
