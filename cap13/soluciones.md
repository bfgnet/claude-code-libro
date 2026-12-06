# Soluciones · Capítulo 13

> Intenta cada ejercicio antes de abrir esta página. Las salidas son
> las de `npm test` y `npm run refactor` sobre
> `solucion/refactor-1`, con Node 22 en Linux.

## Ejercicio 1 · Predecir

| Cambio | ¿Refactorizar? | Qué lo detecta |
| --- | --- | --- |
| 1. Renombrar `comprobarLibre` | Sí | Nada que detectar: es interna. `npm run refactor` limpio |
| 2. «recurso no existe» → «el recurso no existe» | **No** | Pruebas (`# pass 43`, `# fail 3`) y `npm run refactor`: `[XX] mensaje nuevo: «el recurso no existe»` |
| 3. `leerFranja` a `src/dominio/franja.js` con `export` | Sí | Las pruebas pasan. `npm run refactor` dice `[--] archivo nuevo` y `[XX] 5 mutación(es) sin su texto` (apertura, cierre, duración mínima, duración máxima y tramos): hay que cambiar su archivo en `mutaciones.js` a `src/dominio/franja.js` |
| 4. Quitar el `export` de `leerHora` | **No** | `npm run refactor`: `[XX] src/dominio/tiempo.js ya no exporta leerHora`. Y las pruebas ni arrancan: `sistema.js` la importa (`# pass 0`, `# fail 3`, uno por archivo) |
| 5. El cupo después del solape | **No** | **Nada**: 46 pruebas en verde. Una persona con 3 reservas que pide una franja ocupada recibía «máximo de reservas del día» y ahora recibiría «franja ocupada» |

El 3 es una refactorización legítima (lo exportado de `sistema.js` no
cambia; el archivo nuevo es interno al dominio), pero enseña otra vez
la lección del apartado 3.3: cinco mutaciones se sueltan a la vez.

## Ejercicio 2 · Romper

Una prueba que fija el orden entre la franja y el recurso:

```
test("RF-02 límite: con dos errores, primero se mira la franja", () => {
  const sistema = sistemaConSalas();
  assert.throws(
    () => pedir(sistema, { recurso: "Sala Z", inicio: "09:15" }),
    { message: "franja no válida" },
  );
});
```

Con el orden original: `# pass 47`. Con la comprobación del recurso
subida por encima de la fecha: `not ok ... RF-02 límite: con dos
errores, primero se mira la franja`, `# pass 46`, `# fail 1`.

No es una refactorización porque **añade una prueba**: cambia lo que
el proyecto considera correcto (ahora el orden forma parte del
contrato). Hazla en su propio commit, fuera de la rama `refactor`, y
anota la decisión. `npm run refactor` la marcaría con `[XX] has
cambiado las pruebas`, y con razón.

## Ejercicio 3 · Completar

```
Haz solo el paso 1: extrae en tiempo.js una función que convierta
«HH:MM» en minutos y úsala en leerHora. No cambies las pruebas, ni
los mensajes de error, ni lo que exporta el archivo, ni el orden de
las comprobaciones. Después ejecuta npm test y npm run refactor y
pégame la salida. Si algo sale en rojo, para y cuéntamelo. No hagas
commit.
```

Cualquier refactorización pequeña vale. Fíjate en que `tiempo.js` lo
vigilan las mutaciones 16, 17, 20 y 21 (antes de RF-06): si cambias la
expresión regular de sitio, alguna se soltará.

## Ejercicio 4 · Revisar

No es una refactorización: `cancelar` deja de ignorar las reservas
canceladas. Deja de cumplirse **RF-04 Ejemplo 6** («cancelar dos veces
la misma reserva → error reserva no encontrada»): la segunda vez la
encuentra y la cancela otra vez. Con la referencia: `not ok ... RF-04
Ejemplo 6: cancelar dos veces → no encontrada`, `# pass 45`,
`# fail 1`. `npm run refactor` lo marca por las pruebas; las
exportaciones y los mensajes no cambian.

## Ejercicio 5 · Reescribir

Primero, separar: «mejora los mensajes de error» **no** es una
refactorización (cambia lo que ve la persona). Va en otra rama, con su
decisión y sus pruebas. Lo que sí es refactorización, cerrado:

```
Lee src/servidor/servidor.js. Haz solo esto: sustituye la cadena de
if de atender() por una tabla de rutas (método, forma de la ruta,
función). No cambies las pruebas, ni los mensajes de error, ni los
códigos HTTP, ni lo exportado, ni el orden en que se prueban las
rutas. Ejecuta npm test y npm run refactor y pégame la salida. Si
algo sale en rojo, para. No hagas commit.
```

## Ejercicio 6 · Reto

Una forma de hacerlo (la tabla y una función que compara la ruta):

```
const RUTAS = [
  ["GET", [], (sistema, req, res) => { ... la página ... }],
  ["POST", ["recursos"], async (sistema, req, res) => {
    responder(res, 201, sistema.altaRecurso(await leerJson(req)));
  }],
  ["POST", ["reservas"], async (sistema, req, res) => { ... }],
  ["POST", ["reservas", null, "cancelar"], async (...) => { ... }],
  ["GET", ["recursos", null, "reservas"], (...) => { ... }],
];

function encaja(forma, partes) {
  return forma.length === partes.length
    && forma.every((trozo, i) => trozo === null || trozo === partes[i]);
}
```

`atender()` busca la primera ruta que encaja y, si no hay ninguna,
lanza el 404 de siempre. Con esa versión, comprobada sobre
`refactor-1`: `# pass 46`, `npm run refactor` con `Fallos: 0 ·
Avisos: 0`, y las mutaciones 18 y 19 aplicables y detectadas (la 19
sigue encontrando `responder(res, 201, sistema.altaRecurso` dentro de
la tabla). Si tu tabla escribe esa línea de otra forma, actualiza la
mutación 19.
