# Solución de referencia del capítulo 12

Una instantánea **completa** del proyecto, a partir de
`cap11/solucion/revision-1`:

    skills-1/   # 46 pruebas · mutar 21 de 21 · 2 skills · skills limpio

Qué cambia respecto a `revision-1`:

- `.claude/skills/comprobar/SKILL.md`: el comando `/comprobar`.
- `.claude/skills/nuevo-requisito/`: la skill automática y su
  `formato.md`.
- `scripts/resumen.js` y `scripts/comprobar-skills.js`, con los
  scripts `resumen` y `skills` en `package.json`.
- `scripts/comprobar-claudemd.js`: entiende `/comando`.
- `CLAUDE.md`: dos líneas de comandos y la sección «Skills del
  proyecto» (29 líneas).
- `docs/decisiones.md`: decisiones 18 a 20.
- `plantilla/skills-malas/`: las skills de ejemplo malas (fuera de
  `.claude/`, no se cargan).

El agente no es determinista: tus skills serán otras. Compara el
**estado** (`npm run skills` limpio, el comando manual, la skill con
paso que pregunta), no las líneas.

`skills-1/` es el punto de partida del capítulo 13.
