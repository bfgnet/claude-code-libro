# Soluciones · Capítulo 5

> Intenta cada ejercicio antes de abrir esta página.

## Ejercicio 1 · Predecir antes de ver el plan

**Archivos que debería tocar un buen plan** (horario de apertura):

| Archivo | Por qué |
| --- | --- |
| `src/validacion.js` | Ahí viven las reglas de una reserva, incluida `MAX_HORAS` |
| `test/` (un archivo nuevo o `reservas.test.js`) | Una prueba por cada caso del criterio |
| `docs/decisiones.md` | Opcional pero recomendable: anotar la regla nueva |

No debería tocar `src/disponibilidad.js`, `README.md` ni `package.json`
(sin dependencias nuevas). Si propone tocarlos, es un aviso.

**Tres suposiciones que debería confirmar:**

1. En qué zona horaria se comparan las horas (Madrid) y qué ocurre
   con el cambio de hora de verano.
2. Si una reserva que **termina** exactamente a las 20:00 es válida.
3. Qué mensaje de error usar, o si debe seguir el estilo de los
   existentes.

Lo que importa es que **las nombres antes de ver el plan**: así sabes
si el agente las vio o las pasó por alto.

## Ejercicio 2 · Rompe la petición a propósito

Resultados esperables, que **debes comprobar tú**:

| Sin... | Qué suele cambiar |
| --- | --- |
| Criterio de aceptación | El plan no incluye pruebas, o incluye pruebas genéricas sin los límites exactos |
| Restricciones | Puede proponer una dependencia o una estructura que no querías |
| Fuera de alcance | Puede ampliar el cambio (festivos, horarios por sala) |

Una sola ejecución no demuestra nada. Anota lo que ves, sin
generalizar.

## Ejercicio 3 · Completa la petición

```markdown
# Petición: buscar reservas por rango de fechas

## Objetivo
Poder listar las reservas de una sala entre dos fechas.

## Contexto
- La función `listarReservas` está en `src/reservas.js`.
- Las fechas entran en formato ISO 8601 con zona horaria.

## Restricciones
- No cambiar el comportamiento de `listarReservas` cuando no se
  pasan fechas.

## Criterio de aceptación
- Una reserva que empieza y termina dentro del rango se incluye.
- Una que termina exactamente donde empieza el rango NO se incluye
  (decisión del autor: igual que en `docs/decisiones.md`, punto 2).
- `npm test` pasa.

## Fuera de alcance
- Paginación y ordenación de resultados.
```

Hay varias respuestas válidas. Lo esencial: rutas reales, ISO 8601
(`docs/decisiones.md`, punto 3), **una decisión explícita sobre el
borde** y un comando de comprobación.

## Ejercicio 4 · Revisa una petición ajena

Los seis problemas de `plantilla/peticion.revisar.md`:

| Nº | Problema | ¿Lo caza el comprobador? |
| --- | --- | --- |
| 1 | `src/busqueda.js` **no existe** | Sí, `[XX]` |
| 2 | `npm run test:unit` **no existe** | Sí, `[XX]` |
| 3 | Un solo criterio de aceptación, y vago («debe funcionar correctamente») | Sí, `[XX]` y `[!!]` |
| 4 | «Bien» en el objetivo: no dice qué es buscar bien | Sí, `[!!]` |
| 5 | Las fechas **no** se guardan como texto «dd/mm/aaaa»: entran en ISO 8601 y se guardan como `Date` | **No** |
| 6 | Contradicción: «usa dayjs» y «no añadas dependencias nuevas» | **No** |

Salida real del comprobador (recortada):

```text
[XX] 1 criterio(s): se piden al menos 2
[!!] ningún criterio incluye un comando que lo compruebe
[!!] línea 4: palabra vaga («bien»)
[XX] línea 7: la ruta «src/busqueda.js» no existe
[XX] línea 8: «npm run test:unit» no existe en package.json
[!!] línea 16: palabra vaga («correctamente»)
```

Además, «Fuera de alcance: Nada» no es una respuesta útil, pero
tampoco es un fallo mecánico.

## Ejercicio 5 · Reescribe estas tres peticiones

Versiones válidas, a modo de guía:

1. **«Añade validación a las reservas»**
   - Objetivo: rechazar reservas cuya sala tenga más de 20 caracteres.
   - Restricciones: mensaje en español, sin dependencias.
   - Criterio: sala de 20 caracteres, se acepta; de 21, se rechaza
     con «La sala no puede superar los 20 caracteres»; `npm test`
     pasa con una prueba por caso.
2. **«Que los errores salgan mejor»**
   - Objetivo: que todos los errores incluyan la sala afectada.
   - Restricciones: no cambiar el texto actual del mensaje, solo
     añadir al final « (sala X)».
   - Criterio: el mensaje de solape termina en « (sala A1)»;
     `npm test` pasa.
3. **«Haz algo con el rendimiento»**
   - Objetivo: medir antes de optimizar `listarReservas`.
   - Restricciones: no cambiar la interfaz.
   - Criterio: un script que crea 10.000 reservas y mide el tiempo,
     con el resultado **antes** y **después**.

Lo común: dejan de ser peticiones de intención y pasan a ser
peticiones que se pueden **comprobar**.

## Ejercicio 6 · Reto con entregable

### Petición de referencia: horario de apertura

Está en `docs/peticiones/ejemplo-horario.md` y pasa el comprobador
con 0 fallos y 0 avisos. Se ha comprobado que es **realizable**: en
una copia de prueba se implementó con un `Intl.DateTimeFormat` de
zona `Europe/Madrid`, sin dependencias, y se escribieron cinco
pruebas de sus casos (incluidos 8:00 con `+01:00` en invierno y con
`+02:00` en verano): 9 pruebas en verde.

Pista de diseño (no es la única solución): las constantes de apertura
y cierre en minutos junto a `MAX_HORAS`, y una función que obtenga los
minutos desde medianoche en hora de Madrid.

### Sobre «arregla lo de las horas máximas»

Hay una trampa deliberada. Según `README.md`, el máximo es 2 horas;
según el código (`MAX_HORAS`), 3. **Ninguno de los dos es «el
error» por sí solo**: el error es una incoherencia. La petición
correcta pide primero averiguar cuál es la regla (preguntando al
autor del proyecto, es decir, a ti) y **no cambiar nada hasta
decidirlo**. Un criterio válido: «tras la decisión, README, código y
mensaje de error dicen lo mismo, y hay una prueba que lo fija».

### Criterios del entregable

- [ ] Tres peticiones en `docs/peticiones/`, cada una con 0 `[XX]`.
- [ ] La tercera obliga a decidir antes de editar.
- [ ] El plan inicial, tus correcciones y el plan aprobado están en
      `ENTREGABLE-cap05.md`.
- [ ] Hay evidencia: comando y salida.
- [ ] Los criterios incluyen **límites exactos**, no solo casos
      cómodos.
- [ ] El `git diff --stat` coincide con los archivos que dijiste que
      se tocarían.
