# Soluciones · Capítulo 7

> Intenta cada ejercicio antes de abrir esta página.

## Ejercicio 1 · Predecir antes de ejecutar

Valores de referencia (modelo por defecto): sesión única 1.755.000
tokens leídos, `/clear` entre tareas 855.000, razón 2,1.

| Caso | Sesión única | `/clear` | Razón | Por qué |
| --- | --- | --- | --- | --- |
| `--base 40000` | 2.595.000 | 1.695.000 | 1,5 | Un arranque pesado se relee en todos los turnos de las dos formas: reparte el coste y la diferencia se nota menos |
| `--tokens-turno 6000` | 3.150.000 | 1.350.000 | 2,3 | Turnos más gordos hacen crecer más rápido la sesión única |
| `--tareas 1` | 285.000 | 285.000 | 1,0 | Con una sola tarea no hay nada que limpiar: es igual |
| `--tareas 6 --turnos 5` | 1.755.000 | 630.000 | 2,8 | Más tareas cortas: `/clear` ahorra aún más |

Son salidas del modelo, **no mediciones**. Lo que debes sacar: la
ventaja de limpiar crece con el número de tareas distintas y baja
cuando el arranque pesa mucho o cuando solo hay una tarea.

## Ejercicio 2 · Rómpelo a propósito

El resultado depende del agente y de la versión: no hay una salida
«correcta». Lo que sí debes poder explicar:

- Si el agente tocó `src/validacion.js` tras el `/compact` sin foco,
  la prohibición dicha de palabra no sobrevivió al resumen. Es
  exactamente el caso de Irene.
- Si no lo tocó, no demuestra que la prohibición sobreviva: demuestra
  que ese resumen concreto la conservó. Repite con más volcados.
- Con la prohibición en `CLAUDE.md` (por ejemplo:
  «No modificar `src/validacion.js` sin pedir permiso»), el archivo
  se vuelve a cargar tras compactar. Si ocurre lo contrario, anótalo
  en el entregable: sería un fallo del libro.

## Ejercicio 3 · Completa las órdenes

1. `/context`
2. `/compact conserva solo los errores`
3. `/clear` y, para volver, `/resume`
4. `/btw`
5. `/usage` (alias: `/cost`; también `/stats`)
6. `!` (por ejemplo `! npm test`)

## Ejercicio 4 · Revisa un registro ajeno

Con `npm run registro -- plantilla/registro-malo.csv -`:

```text
[XX] fila 2: contexto_tokens «mucho» no es un número
[XX] fila 3: contexto_pct «140» fuera de 0 a 100
[XX] fila 3: decision «mas o menos» no vale (...)
[XX] filas 4-5: tras «compactar» el contexto no bajó
[!!] fila 5: seguiste al 88 %, por encima de tu umbral (70 %)
[!!] fila 5: tokens y % no cuadran con el resto
Fallos: 4 · Avisos: 2
```

Qué falla en cada uno:

- **Fila 2:** «mucho» no es una medida. Hay que copiar el número
  de `/context`.
- **Fila 3:** un porcentaje no puede pasar de 100, y la decisión
  debe ser una de las cinco permitidas.
- **Filas 4-5:** la fila 4 decide «compactar» y la siguiente debería
  tener menos tokens. No bajó (30k → 52k): o el `/compact` no se
  hizo, o el número de la fila 5 está mal copiado.
- **Fila 5, primer aviso:** el 88 % supera el umbral por defecto
  (70 %) y la decisión es `seguir`.
- **Fila 5, segundo aviso:** 52k al 88 % implicaría una ventana de
  unos 59k, y el resto de filas sugieren una ventana mucho mayor.
  Alguno de los dos números está mal.

**El problema que el comprobador no ve.** La fila 1, `base`, dice
«tras leer tres archivos del proyecto». Una fila base debe medirse
**antes de pedir nada**; si ya has leído archivos, ese número incluye
la lectura y todas las comparaciones posteriores quedan sesgadas. El
comprobador solo lee números, no la columna `accion`.

## Ejercicio 5 · Reescribe

1. Una regla válida (los números son un ejemplo, no una
   recomendación):

```text
umbral_aviso_pct: 40
umbral_compactar_pct: 60
limpio_cuando: acabo una tarea y la siguiente no depende de ella
traspaso_cuando: quedan pasos que no están escritos en el código
sesion_nueva_si: el agente repite dos veces un error ya corregido
```

   Con `npm run registro -- - docs/regla-prueba.md` todas las
   líneas salen `[OK]`. Cada condición responde sí o no sin
   interpretar; «pronto» o «cuando haga falta» no.

2. Órdenes:
   - `/compact` → `/compact conserva la tarea en curso, los archivos
     tocados y la salida del último npm test`.
   - «Haz limpieza del contexto cuando haga falta» → «Cuando termines
     la tarea actual, escribe `docs/traspaso.md` y dime que ya puedo
     hacer `/clear`». Un agente no decide cuándo limpiar por ti:
     `/clear` lo ejecutas tú.

## Ejercicio 6 · Reto con entregable

### Ejemplo ilustrativo (números inventados)

**EJEMPLO ILUSTRATIVO: no son mediciones de Claude Code.** Sirve para
ver el formato y las decisiones; tus números serán otros.

```text
paso,caso,accion,contexto_tokens,contexto_pct,coste_usd,decision
1,base,arranque sin pedir nada,18k,2,-,seguir
2,A-entero,lee el registro completo,52k,5,-,compactar
3,compactar,/compact conserva solo los errores,24k,2,-,limpiar
4,B-filtrado,tras /clear: filtrar,19k,2,-,seguir
5,traspaso,pido docs/traspaso.md,21k,2,-,traspaso
6,tras-traspaso,/clear y leo el traspaso,20k,2,-,seguir
7,trabajo,primera petición pequeña,33k,3,-,seguir
8,trabajo,segunda petición,47k,5,-,limpiar
```

Con la regla de ejemplo de arriba pasa el comprobador con 0 fallos
y 0 avisos. Observa lo que **no** dice: que la fila 2 pesara 52k no
prueba que leer el registro entero sea malo en tu proyecto, solo que en esa sesión
ocupó mucho más que el filtro.

### Criterios

- [ ] `npm run registro`: 0 fallos.
- [ ] Los casos `base`, `A-entero` y `B-filtrado` miden **tokens**
      reales de `/context`, no estimaciones.
- [ ] Hay al menos una compactación con foco, y el entregable dice
      qué conservó y qué no.
- [ ] Hay una nota de traspaso y se ha usado para retomar.
- [ ] La regla tiene dos umbrales numéricos y tres condiciones
      comprobables.
- [ ] El entregable dice si Claude leyó el registro entero.
- [ ] `docs/traspaso.md` no está en Git.
