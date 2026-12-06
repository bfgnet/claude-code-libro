# Soluciones · Capítulo 10

> Intenta cada ejercicio antes de abrir esta página.

## Ejercicio 1 · Predecir antes de ejecutar

| Mutación | Resultado con las 31 pruebas del capítulo 9 | Por qué |
| --- | --- | --- |
| 1. Máximo diario `>=` a `>` | **Detectada** | RF-02 Ejemplo 4 pide la 4.ª con 3 activas |
| 2. Apertura `<` a `<=` | **Sobrevive** | Ninguna prueba reserva a las 08:00 |
| 3. Duración máxima `>` a `>=` | **Sobrevive** | El Ejemplo 3 usa 4 h 30 min, no 4 h |
| 4. Consultar sin ordenar | **Detectada** | RF-05 Ejemplo 1 pide 09:00 antes que 11:00 |
| 5. Fecha sin comprobar que existe | **Detectada** | RF-02 Ejemplo 6 usa 2026-13-40 |
| 6. HTTP: el alta responde 200 | **Detectada** | La prueba HTTP de RF-01 espera 201 |

En total sobreviven **10 de las 21** (las 2 «no aplicables» no
cuentan como supervivientes: no se han podido probar). Si has
contado menos de 10, probablemente diste por cubiertos los bordes
porque «el ejemplo ya lo prueba»: el ejemplo prueba **un lado** del
borde, no el borde.

Las cifras son las de la solución de referencia con Node 22.

## Ejercicio 2 · Rómpelo a propósito

No hay una respuesta única. Con la referencia, esto es lo que dan
algunas mutaciones que he probado:

| Cambio | Resultado | Clase |
| --- | --- | --- |
| Quitar `almacen.guardar();` del alta | Sobrevive | **Equivalente por ahora**: el almacén en memoria no hace nada. Dejará de serlo en el capítulo 15, cuando guardar escriba un archivo |
| Ids de 2 en 2 (`contador += 2`) | Detectada | RF-02 Ejemplo 1 comprueba que el primer id es `r-1` |
| Cancelar sin filtrar el estado | Detectada | RF-04 Ejemplo 6 (cancelar dos veces) |
| HTTP: 403 pasa a 400 | Detectada | Hay prueba HTTP de ese estado |
| `LIMITE_CUERPO` multiplicado por 1000 | **Sobrevive y no es equivalente** | Falta una prueba HTTP del 413 «cuerpo demasiado grande» |
| Comparar el autor sin distinguir mayúsculas | Sobrevive | **Hueco de la página**: no dice si «Ana» y «ana» son la misma persona; decide tú |

Un superviviente **no** siempre pide una prueba: a veces pide una
decisión (el último caso), a veces un descarte (el primero). La
pregunta es siempre la misma: «¿esto cambia algo que la página
promete?». El del cuerpo demasiado grande sí cambia lo que hace el
servidor: se resuelve con una prueba que envíe más de 10 000 bytes y
espere un 413.

La conclusión: 21 mutaciones no son todas. La lista es el punto de
partida; la tuya crece con lo que encuentras.

## Ejercicio 3 · Completa

```text
Escribe una prueba que reproduzca esto. No cambies src/. Ejecútala
y pégame la salida literal.
```

```javascript
test("RF-03 tipos: fecha en lista no esquiva solapes", () => {
  const sistema = sistemaConSalas();
  pedir(sistema);
  assert.throws(
    () => pedir(sistema,
      { persona: "Luis", fecha: ["2026-03-02"] }),
    { message: "fecha no válida" },
  );
});
```

Otros nombres son válidos mientras empiecen por `RF-03` y digan qué
se comprueba.

**Por qué antes.** Una prueba escrita **después** del arreglo nunca
ha estado en rojo: no sabes si comprueba el fallo o solo pasa. La
prueba roja demuestra dos cosas a la vez: que reproduces el fallo y
que la prueba puede fallar.

## Ejercicio 4 · Revisa pruebas ajenas

| Prueba | Por qué vale poco | Cómo reescribirla |
| --- | --- | --- |
| A | Calcula 10:30 menos 09:00 con aritmética propia: **no llama al sistema**. Nunca puede fallar | Reservar de 09:00 a 10:30 y comprobar `inicio` y `fin` de la reserva devuelta, o que 09:00-13:30 da «duración no permitida» |
| B | `assert.ok(reserva)` pasa con cualquier objeto | `assert.equal` de `estado` («activa»), `persona` e `id` |
| C | `assert.throws` sin mensaje: pasa con **cualquier** error, incluso uno por una errata | `{ message: "franja ocupada" }` |
| D | `try/catch` sin aserciones: **nunca falla**, ni cancelando mal | Cancelar y comprobar que `estado` es «cancelada»; sin `try/catch` |
| E | Comprueba que `estado` es un texto, no cuál: «activa» también lo cumple | `assert.equal(cancelada.estado, "cancelada")` |
| F | `Array.isArray`: una lista **vacía** también lo cumple | Comprobar que hay una reserva y cuál (`id`, `inicio`) |

**Orden de peligro** (propuesta; vale otro con argumentos):
D y A primero, porque **no pueden fallar nunca**; después E, B y F,
que fallan solo con cambios muy gruesos; al final C, que sí detecta
que se lance *un* error, aunque no sepa cuál.

## Ejercicio 5 · Reescribe

Una versión válida de cada una (hay muchas):

1. **«Arregla el bug de las reservas.»**
   «Fallo: dos reservas de Sala A, 09:00-10:00, con "fecha" como
   lista, se crean las dos. Esperaba que la segunda se rechazara
   (RF-03 Ejemplo 1). Escribe una prueba que lo reproduzca en
   test/limites.test.js. No cambies src/. Pégame la salida literal.»
2. **«Añade pruebas para todo.»**
   «Lee docs/requisitos.md y scripts/mutaciones.js. La mutación 8
   sobrevive (cuatro horas exactas). Escribe una prueba de RF-02
   que la detecte, sin tocar src/, y pégame # pass, # fail y # todo.»
3. **«Haz que no vuelva a fallar.»**
   «Deja una prueba de regresión del fallo de la fecha en lista, en
   el dominio y otra por HTTP. Anota la decisión en
   docs/decisiones.md. No cambies otras reglas.»

Lo esencial: un síntoma o una mutación concreta, una frontera
(«sin tocar `src/`») y la evidencia que pides.

## Ejercicio 6 · Reto con entregable

Cómo comprobar cada criterio:

| Criterio | Comprobación |
| --- | --- |
| Ninguna mutación sobrevive | `npm run mutar -- --final` termina sin error |
| 0 fallos de bucles | `npm run bucles -- --desde v1-cap09 --final` |
| Pruebas | `npm test`: `# fail 0` y `# todo 0` |
| Fallo depurado | En el entregable: síntoma, bloque rojo literal, causa, cambio, prueba |
| Mutaciones que sobrevivían | La lista del paso 1 de **tu** ejecución, con la prueba que mató a cada una |
| Tag | `git tag` incluye `inicio-pruebas` y `v1-cap10` |

Si tu código no tiene el fallo de las fechas en lista, el entregable
debe documentar **otro** fallo que hayas encontrado con el sondeo del
paso 3. Si el sondeo no encuentra ninguno, documenta lo contrario: lo
que probaste y por qué lo diste por bueno. Una respuesta honesta
vale más que un fallo inventado.
