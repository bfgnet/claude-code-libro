# Kit del capítulo 15

Se copia a tu `reservas-app` (con el tag `v1-cap14`):

    .github/workflows/ci.yml   la integración continua

Qué hace: en cada push a `main` y en cada pull request, en
`ubuntu-latest` y una vez por zona horaria (UTC y Europe/Madrid),
ejecuta `npm test` y `npm run resumen -- --estricto`. Pide solo
permiso de lectura. No ejecuta `npm ci` porque el proyecto no tiene
dependencias.

Antes de subirlo, reproduce en local lo que hará:

    npm run zonas -- UTC Europe/Madrid
    npm run resumen -- --estricto

La insignia para el README (cambia `TU_USUARIO`):

    [![CI](https://github.com/TU_USUARIO/reservas-app/actions/workflows/ci.yml/badge.svg)](https://github.com/TU_USUARIO/reservas-app/actions/workflows/ci.yml)

Las versiones de las acciones (`actions/checkout@v7`,
`actions/setup-node@v7`) son las de sus README a diciembre de 2026.
