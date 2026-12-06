# Kit del capítulo 13

Se copia a tu `reservas-app` (con el tag `v1-cap12`):

    scripts/comprobar-refactor.js   vigila que una refactorización no
                                    cambie lo que se ve desde fuera

Añade a `package.json`:

    npm pkg set scripts.refactor="node scripts/comprobar-refactor.js"

Uso:

    git tag inicio-refactor                   el punto de partida
    npm run refactor                          compara con inicio-refactor
    npm run refactor -- --desde v1-cap12      compara con otra etiqueta

Qué comprueba, contra la etiqueta (y con lo que no has confirmado):

- que no has cambiado nada de `test/`;
- que cada archivo de `src/` exporta lo mismo;
- que los mensajes de error (`ErrorReserva`, `ErrorHttp` y la tabla de
  estados del servidor) son los mismos;
- que las pruebas pasan;
- que cada mutación de `scripts/mutaciones.js` encuentra su texto una
  vez.

Sale con 1 si hay un `[XX]`. No demuestra que el comportamiento sea el
mismo: eso lo dicen tus pruebas. Sin dependencias. Node 20 o superior.
