# Kit del capítulo 14

Se copian a tu `reservas-app` (con el tag `v1-cap13`):

    scripts/probar-zonas.js     ejecuta las pruebas en varias zonas
    .vscode/launch.json         depurar pruebas y arrancar la aplicación
    rf06-pablo/                 la rama de Pablo: RF-06 con el fallo

Añade a `package.json`:

    npm pkg set scripts.zonas="node scripts/probar-zonas.js"

Uso:

    npm run zonas                               UTC, Madrid, Canarias, Nueva York
    npm run zonas -- UTC Europe/Madrid          las zonas que digas

`rf06-pablo/` trae tres archivos que se copian **encima** de los
tuyos (es el trabajo de Pablo, como si fusionaras su rama):

    rf06-pablo/docs/requisitos.md          RF-06 y la pregunta abierta, quitada
    rf06-pablo/test/requisitos.test.js     las cuatro pruebas de RF-06
    rf06-pablo/src/dominio/sistema.js      comprobarNoPasado, con el fallo

Están hechos sobre `cap13/solucion/refactor-1`. Si tu código del
capítulo 13 es distinto, copia solo la función `comprobarNoPasado` y
su llamada en `reservar()`, entre el recurso y el cupo.

`launch.json` fija `TZ` en `Europe/Madrid` para que el fallo se vea
igual en cualquier equipo. Sin dependencias. Node 20 o superior.
