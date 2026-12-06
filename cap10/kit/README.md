# Kit del capítulo 10

Tres archivos. Se copian a tu `reservas-app` (con el tag `v1-cap09`):

    scripts/mutar.js                   cambia el código a propósito
    scripts/mutaciones.js              la lista de cambios (21)
    plantilla/pruebas-malas.js         seis pruebas que pasan y valen poco

Añade a `package.json`:

    "mutar": "node scripts/mutar.js"

Uso:

    npm run mutar                # prueba los 21 cambios, uno a uno
    npm run mutar -- --lista     # solo los nombra
    npm run mutar -- --final     # sale con error si alguno sobrevive
    node --test plantilla/pruebas-malas.js     # ejercicio 4

`mutar` trabaja sobre una copia en la carpeta temporal: tu código no
se toca. Cada cambio es un texto exacto de un archivo exacto, pensado
para la solución de referencia del capítulo 9; con otro código,
algunos saldrán «no aplicables». Son pocos cambios elegidos a mano:
**no miden la calidad de tus pruebas**. Sin dependencias. Requiere
Node 20 o superior.

`plantilla/pruebas-malas.js` no termina en `.test.js` a propósito:
así `npm test` no la recoge.
