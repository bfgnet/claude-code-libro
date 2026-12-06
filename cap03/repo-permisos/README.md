# repo-permisos

Proyecto de práctica del capítulo 3 de «Claude Code: De Principiante
a Experto». Sirve para practicar **permisos** y **protección de
secretos**.

> **Todos los secretos de este proyecto son falsos.** Los crea
> `scripts/preparar.js`. No guardes nunca aquí un secreto real.

## Cómo se usa

    node scripts/preparar.js   crea .env y secrets/ (valores falsos)
    npm test                   ejecuta las pruebas (Node 20+)
    npm run build              copia src/ a dist/
    npm run clean              borra dist/

## Estructura

    src/saludo.js            función de ejemplo
    test/saludo.test.js      pruebas
    scripts/preparar.js      crea los archivos con secretos falsos
    scripts/construir.js     copia src/ a dist/
    scripts/limpiar.js       borra dist/
    .env.example             plantilla de configuración (sin secretos)
    .gitignore               ignora .env, secrets/ y dist/
