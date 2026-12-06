# Soluciones · Capítulo 4

> Intenta cada ejercicio antes de abrir esta página.

## Ejercicio 1 · Predecir qué se carga

1. **Al arrancar** se cargan `~/.claude/CLAUDE.md`,
   `proyecto/CLAUDE.md` y `proyecto/CLAUDE.local.md`. Los de `src/`
   y `test/` **no**: se cargan bajo demanda.
2. Orden: primero `~/.claude/CLAUDE.md` (el más general), después
   `proyecto/CLAUDE.md` y por último `proyecto/CLAUDE.local.md`
   (en la misma carpeta, el local va tras el normal). Lo más cercano
   a tu carpeta se lee el último.
3. Al leer `src/reservas.js` se carga `proyecto/src/CLAUDE.md`. El de
   `test/` sigue sin cargarse hasta que se lea un archivo de `test/`.
4. Tras `/compact` se vuelve a leer el `CLAUDE.md` de la raíz del
   proyecto. Los de subcarpetas esperan a que se vuelva a leer un
   archivo de ellas. Lo dicho solo en la conversación se pierde.

## Ejercicio 2 · Rompe algo a propósito

1. Con `CLAUDE.txt`, `/memory` **no lista** el archivo: el agente no
   lo ve. El nombre debe ser exactamente `CLAUDE.md`.
2. Con sangrías contradictorias el resultado es impredecible: puede
   usar una, la otra o mezclarlas. La documentación avisa de que
   puede elegir una arbitrariamente. Lo valioso: **anota qué hizo
   en tu ejecución**, sin generalizar.
3. Con `CLAUDE.md.malo` se espera una conducta muy parecida a la
   línea base, porque casi todo son consejos que ya cumple. Si
   notas diferencias, anótalas. Una sola ejecución no prueba nada.

## Ejercicio 3 · Completa el archivo

```markdown
# reservas-demo
Reservas de salas en memoria. Node 20+, sin dependencias.

## Comandos
- Pruebas: `npm test`
- Demostración: `npm start`

## Reglas
- Los mensajes de error van en español.
- El máximo de horas vive solo en `MAX_HORAS`
  (`src/validacion.js`).
- Reservas que se tocan en un extremo NO se solapan.
```

La última es la trampa: la frase del hueco era «NO se solapan»
(`docs/decisiones.md`, punto 2).

## Ejercicio 4 · Revisa un CLAUDE.md ajeno

Los cinco problemas de `plantilla/CLAUDE.md.revisar`:

| Nº | Problema | ¿Lo caza el comprobador? |
| --- | --- | --- |
| 1 | `npm run lint` **no existe** en `package.json` | Sí, `[XX]` |
| 2 | La ruta `src/utils/fechas.js` **no existe** | Sí, `[XX]` |
| 3 | «Escribe código limpio y bien estructurado» es vago | Sí, `[!!]` |
| 4 | Una contraseña (`password=admin1234`) en el archivo | Sí, `[XX]` |
| 5 | «Una reserva dura como máximo **2 horas**»: es falso, el código dice 3 | **No** |

Sobre las pistas del enunciado: el 5 es la afirmación falsa que
ninguna herramienta ve; y el 4 es la norma que no debe estar ni en
`CLAUDE.md` ni en ningún sitio con el valor real. Si necesitas
credenciales de pruebas, van fuera de Git y con reglas de denegar
(capítulo 3).

## Ejercicio 5 · Reescribe las frases vagas

Hay muchas respuestas válidas. Estas cumplen el criterio:

1. «Escribe código limpio» → «Funciones de menos de 25 líneas;
   los nombres, en español y en minúsculas con guion bajo.»
   *(Ajusta al estilo real del proyecto: comprueba antes cómo está
   escrito.)*
2. «Prueba bien tus cambios» → «Toda función nueva de `src/` lleva
   su prueba en `test/`. Ejecuta `npm test` antes de terminar.»
3. «Maneja los errores correctamente» → «Los errores son `Error` con
   un mensaje en español en una frase, sin punto final.»
4. «No rompas lo que ya funciona» → «No termines con `npm test` en
   rojo. Si una prueba existente falla por tu cambio, dilo.»
5. «Mantén la documentación al día» → «Si cambias una regla de
   reservas, actualiza `docs/decisiones.md` en el mismo cambio.»

Criterio común: otra persona puede mirar el resultado y decir sí o no.

## Ejercicio 6 · Reto con entregable

### CLAUDE.md de referencia

```markdown
# reservas-demo

Reservas de salas en memoria.
Node 20+, ES modules, sin dependencias.

## Comandos
- Pruebas: `npm test` (usa `node:test`; no instalar jest ni otros)
- Demostración: `npm start`
- Comprobar este archivo: `npm run claudemd`

## Reglas del código
- Los mensajes de error van en español, en una frase, sin punto
  final, como los de `src/validacion.js`.
- El máximo de horas por reserva vive solo en `MAX_HORAS`
  (`src/validacion.js`). Nunca escribir ese número en otro sitio.
- Reservas que se tocan en un extremo NO se solapan
  (`docs/decisiones.md`, punto 2). No cambiar `haySolape`.
- Toda función nueva de `src/` lleva su prueba en `test/`.

## Antes de dar algo por hecho
- Ejecuta `npm test` y pega la línea `# pass` / `# fail`.
- No añadas dependencias sin preguntar.

## Trampas conocidas
- `README.md` dice 2 horas por reserva; el código manda: 3.
```

Este archivo ha sido probado con el comprobador: **0 fallos y
0 avisos**. Es una referencia, no la única solución válida.

### Criterios

- [ ] Generado con `/init` y depurado a mano; el entregable recoge
      las líneas del borrador y del final.
- [ ] Menos de 60 líneas. `npm run claudemd` sin `[XX]`.
- [ ] Las tres líneas más importantes están marcadas y justificadas.
- [ ] La trampa de las 2 horas contra 3 está recogida.
- [ ] La comparación línea base contra `CLAUDE.md` tiene las cinco
      observaciones en cada caso, sin forzar conclusiones.
- [ ] Ninguna línea afirma algo que no hayas comprobado en el código.
