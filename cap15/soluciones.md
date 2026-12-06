# Soluciones · Capítulo 15

> Intenta cada ejercicio antes de abrir esta página. Las salidas
> locales son las de `solucion/ci-1` con Node 22 en Linux; lo que pasa
> en GitHub se deduce de ellas (los pasos del workflow ejecutan las
> mismas órdenes).

## Ejercicio 1 · Predecir

| Cambio | Trabajo en rojo | Paso |
| --- | --- | --- |
| 1. `MAX_ACTIVAS_DIA` de 3 a 4 | Los dos | **Pruebas**: falla el ejemplo 4 de RF-02 (la cuarta reserva del día se crea) |
| 2. Borrar la prueba «el máximo de 3 es por persona» | Los dos | **Resumen estricto**: las pruebas pasan (50), pero `[XX] mutaciones: 22 detectadas · 1 sobreviven` y el resumen sale con 1 |
| 3. El código de Pablo con el vigilante | Los dos | **Pruebas**: en UTC falla el vigilante; en Madrid, el vigilante y el ejemplo 2 |
| 4. `console.log("hola")` en `reservar()` | Ninguno | Las pruebas no miran lo que se imprime. Lo caza tu lectura del diff, no la CI |

El 2 es la razón de que la CI ejecute el resumen además de las
pruebas: borrar una prueba deja las pruebas en verde.

## Ejercicio 2 · Romper

| Cambio | Qué dice GitHub |
| --- | --- |
| Tabulador en la sangría | El workflow no es válido: falla sin ejecutar ningún paso y señala la línea |
| `run-on` en lugar de `runs-on` | El workflow no es válido: el trabajo no dice dónde ejecutarse |
| `--estrito` | **Nada**: verde. `resumen.js` no conoce esa opción, la ignora y sale con 0 como sin `--estricto` |

El tercero es el más peligroso porque **no avisa**: la CI parece
vigilar y no vigila. Compruébalo en local:

```
npm run resumen -- --estrito
```

Sale con 0 aunque el resumen tenga un `[XX]`. Es el mismo tipo de
fallo silencioso que el `disable_model_invocation` del capítulo 12.

## Ejercicio 3 · Completar

```
matrix:
  zona: [UTC, Europe/Madrid]
  node: [22, 24]
...
name: Pruebas (${{ matrix.zona }}, Node ${{ matrix.node }})
...
node-version: ${{ matrix.node }}
```

Cuatro trabajos (2 zonas × 2 versiones). Para este proyecto, que no
tiene dependencias y usa poco de Node, probablemente no compense: el
doble de minutos para una diferencia que no has visto nunca. Tendría
sentido si el libro pidiera mantener Node 20 o 22 para quien no puede
actualizar, o si un día falla algo solo en una versión.

## Ejercicio 4 · Revisar

1. **`npm install`** en lugar de nada (no hay dependencias) o de
   `npm ci`: si hubiera dependencias, podría instalar versiones
   distintas de las de `package-lock.json`.
2. **`npm test || true`**: el `|| true` hace que el paso salga siempre
   con 0. La CI quedaría en verde con las pruebas en rojo.
3. **`echo` de un secreto**: GitHub intenta ocultar los secretos en el
   registro, pero imprimirlos a propósito es una mala idea, y este
   proyecto no necesita ninguno.

## Ejercicio 5 · Reescribir

```
La CI de la pull request está en rojo. No cambies nada: ni el
código, ni las pruebas, ni el workflow. Ejecuta gh run list --limit 1
y gh run view <id> --log-failed, y dime en tres líneas qué trabajo ha
fallado, en qué paso y con qué mensaje. Después dime qué hipótesis
tienes, con cómo comprobar cada una.
```

## Ejercicio 6 · Reto

Una forma de hacerlo, en el mismo `ci.yml` o en otro archivo:

```
on:
  schedule:
    - cron: "0 6 * * 1"
  workflow_dispatch:

jobs:
  semanal:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
      - run: npm run mutar
      - run: npm run zonas
```

`cron` va en hora UTC (`0 6 * * 1`: los lunes a las 06:00 UTC).
`workflow_dispatch` añade un botón para lanzarlo a mano, útil para
comprobarlo sin esperar al lunes. Si lo pones en `ci.yml`, el trabajo
`pruebas` también se ejecutará con la programación; en un archivo
aparte (`semanal.yml`) queda más claro.
