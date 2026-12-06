# Soluciones · Capítulo 1

> Intenta cada ejercicio antes de abrir esta página.
> Respuestas comprobadas sobre `repo-ejemplo` (4 pruebas, Node 22).

## Ejercicio 1 · Predecir antes de ejecutar

| Nº | Familias de herramientas | ¿Modifica archivos? |
| --- | --- | --- |
| 1 | Archivos (lectura) | No |
| 2 | Ejecución (`npm start`) y Archivos (lectura) | No |
| 3 | Archivos (lectura y edición) | **Sí** |
| 4 | Búsqueda (y lectura de lo encontrado) | No |

Detalles:

- **Petición 1.** `reservas.js` exporta cuatro funciones:
  `crearReserva`, `cancelarReserva`, `listarReservas` y
  `vaciarReservas`.
- **Petición 2.** Lo normal es que pida permiso para ejecutar el
  comando. La salida son tres líneas: una reserva creada, una
  rechazada por solape y el recuento `Reservas en A1: 1`.
- **Petición 3.** Es la única que cambia tu copia. Con `git diff` verás
  la línea añadida y con `git restore .` la deshaces.
- **Petición 4.** Hay un único `TODO`, en `src/reservas.js` (línea 4):
  guardar las reservas en una base de datos.

Si tu predicción difiere, no es un fallo: el agente decide por sí
mismo qué usar. Lo importante es que hayas pensado qué **esperabas**.

## Ejercicio 2 · Rompe algo a propósito

- **Carpeta vacía.** Un agente prudente te dirá que no encuentra
  proyecto ni archivos. Si responde con una explicación detallada de
  «un módulo de reservas», **está inventando**: anótalo como señal de
  alarma (es el error 1 del capítulo).
- **`src/pagos.js`.** El archivo no existe. Lo correcto es que lo
  busque, no lo encuentre y te lo diga. Lo incorrecto es describirlo.
  Si el agente propone buscar algo parecido, vale, siempre que te
  diga claramente que `pagos.js` no existe.

## Ejercicio 3 · Completa el prompt

Una versión válida (la tuya puede ser distinta):

```text
Quiero saber qué ocurre al cancelar una reserva inexistente.
Mira en src/reservas.js antes de responder.
No modifiques ningún archivo.
Responde indicando archivo y línea de lo que has comprobado.
```

Comportamiento esperado: `cancelarReserva` lanza un error con el
mensaje `No existe la reserva 99` (si el identificador es 99).

## Ejercicio 4 · Revisa lo que dice el agente

| Nº | Afirmación | ¿Cierta? | Cómo comprobarlo |
| --- | --- | --- | --- |
| 1 | 4 pruebas automáticas | **Sí** | `npm test` → `# pass 4` |
| 2 | Máximo 2 horas | **No**: son 3 | `grep -n "MAX_HORAS =" src/validacion.js` |
| 3 | Contiguas permitidas | **Sí** | Prueba «permite reservas contiguas» y `docs/decisiones.md` |
| 4 | Base de datos SQLite | **No**: memoria | `grep -rn "sqlite" .` sin resultados; `// TODO` en `reservas.js` |

La afirmación 2 es la trampa: coincide con el `README.md`, pero el
código dice otra cosa. **Manda el código.**

## Ejercicio 5 · Reescribe estos prompts

Ejemplos de reescritura (hay muchas válidas):

1. `Arregla el código.`
   → `Al crear dos reservas contiguas en la sala A1 falla. Reproduce
   el fallo con npm test, dime la causa y propón el cambio sin
   aplicarlo.`
2. `Mejóralo.`
   → `Revisa src/reservas.js y dime tres mejoras posibles, ordenadas
   por esfuerzo. No cambies nada todavía.`
3. `Explícame todo.`
   → `Resume en cinco líneas qué hace cada archivo de src/ y cómo se
   relacionan. Cita el archivo de cada afirmación.`

Rúbrica: el prompt reescrito tiene **objetivo concreto**, **dónde
mirar** y **qué no tocar**.

## Ejercicio 6 · Reto con entregable

Mira `ENTREGABLE-cap01.md` para la plantilla. Criterios de revisión:

- [ ] El esquema tiene las tres fases en orden y la flecha de vuelta.
- [ ] Indica dónde interviene el lector.
- [ ] La traza real corresponde a una sesión suya, no copiada.
- [ ] Las «tres cosas» son concretas (archivo, valor, decisión).
