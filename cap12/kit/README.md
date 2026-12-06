# Kit del capítulo 12

Se copian a tu `reservas-app` (con el tag `v1-cap11`):

    scripts/resumen.js            cuenta el estado del proyecto
    scripts/comprobar-skills.js   verifica skills y comandos
    scripts/comprobar-claudemd.js  SUSTITUYE al del capítulo 4

Añade a `package.json`:

    npm pkg set scripts.resumen="node scripts/resumen.js"
    npm pkg set scripts.skills="node scripts/comprobar-skills.js"

El `comprobar-claudemd.js` nuevo entiende los comandos con barra
(`/comprobar`): la versión anterior los leía como rutas de archivo.

Uso:

    npm run resumen                    pruebas, mutaciones, requisitos...
    npm run resumen -- --rapido        sin las mutaciones (5 s menos)
    npm run resumen -- --estricto      sale con 1 si hay un [XX]
    npm run skills                     revisa .claude/skills y commands
    npm run skills -- otra-carpeta     revisa otro proyecto

`resumen` sale con 0 aunque haya rojos (para que una skill que lo
ejecuta con `!` no se aborte). Con `--estricto` sale con 1: es el modo
para guardias que necesiten un código de salida.

`comprobar-skills` no sabe si tu skill es buena. Sabe si Claude Code
la va a entender: campos con el nombre mal escrito (se ignoran sin
error), YAML roto (incluida una description con «: » sin comillas), frontmatter
que no está en la línea 1, permisos
demasiado amplios, órdenes `!` que no existen, enlaces rotos.

Skills de referencia (se copian a `.claude/skills/`):

    skills/comprobar/SKILL.md         el comando /comprobar (manual)
    skills/nuevo-requisito/SKILL.md   la skill automática
    skills/nuevo-requisito/formato.md su archivo de apoyo

Solo para los ejercicios (no los copies a `.claude/`):

    plantilla/skills-malas/           nueve problemas (ej. 4a)
    # úsala con: npm run skills -- plantilla/skills-malas

Sin dependencias. Requiere Node 20 o superior.
