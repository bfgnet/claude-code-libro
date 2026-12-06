# Kit del capítulo 11

Se copian a tu `reservas-app` (con el tag `v1-cap10`):

    scripts/comprobar-informe.js        verifica un informe de revisión
    plantilla/informe-revision.md       formato del informe
    plantilla/checklist-revision.md     tu checklist de partida (12)

Añade a `package.json`:

    "informe": "node scripts/comprobar-informe.js"

Uso:

    npm run informe -- docs/revision-1.md
    npm run informe -- docs/revision-1.md --clasificacion --final
    npm run informe -- informe.md --raiz ../otro-proyecto

`--clasificacion` no comprueba las citas de código (úsalo cuando el
código ya ha cambiado); `--final` convierte «sin clasificar» en
fallo; `--raiz` indica la carpeta del proyecto revisado.

Comprueba que cada hallazgo tenga campos, que las citas `archivo:línea
«texto»` EXISTAN y que lo hayas clasificado. **No comprueba que el
informe tenga razón.**

Solo para los ejercicios (no los copies a tu proyecto):

    plantilla/informe-ejemplo.md    7 hallazgos sobre cap10/pruebas-2 (ej. 1 y 2)
    plantilla/informe-malo.md       citas inventadas (ejercicio 4a)
    plantilla/cambio-sospechoso.diff   un cambio para revisar (ej. 4b)

Para pasar los informes de ejercicio por el comprobador, desde tu
proyecto, indica la carpeta de referencia con `--raiz`:

    npm run informe -- ../companion/cap11/kit/plantilla/informe-malo.md --raiz ../companion/cap10/solucion/pruebas-2

Sin dependencias. Requiere Node 20 o superior.
