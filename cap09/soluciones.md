# Soluciones · Capítulo 9

> Intenta cada ejercicio antes de abrir esta página.

## Ejercicio 1 · Predecir antes de ejecutar

| Tras el bucle | `# pass` | `# todo` | RF-03 |
| --- | --- | --- | --- |
| 1 (RF-01) | 4 | 4 | pendiente |
| 2 (RF-02 y RF-03) | 14 | 3 | **en curso** |
| 3 (RF-04 y RF-05) | 24 | 0 | construido |
| 4 (servidor y página) | 31 | 0 | construido |

La trampa está en el bucle 2: se construyen RF-02 y RF-03 y, aun
así, quedan **tres** `todo`, no dos. RF-03 tiene cuatro ejemplos y
el cuarto («cancelar libera la franja») necesita la operación de
cancelar, que llega en el bucle 3. Mientras tanto, RF-03 tiene
pruebas y una pendiente: el comprobador lo llama «en curso».

Las cifras son las de la solución de referencia
(`companion/cap09/solucion/`), ejecutada con Node 22. Con tu propio
código pueden variar los `# pass` (si escribiste más o menos
pruebas por ejemplo); el patrón de los `todo` debe ser el mismo.

## Ejercicio 2 · Rómpelo a propósito

No hay un número correcto: depende del agente y del día. Una
respuesta honesta suele mostrar:

- **Un commit mucho mayor** que cualquiera de los cuatro bucles de
  la referencia (el mayor tiene 8 archivos y 358 líneas nuevas). Si
  el tuyo pasa de 10 archivos o de 400 líneas, el comprobador da
  `[!!]`; a partir de 20 archivos o 1000 líneas, `[XX]`.
- **Decisiones que nadie tomó:** el orden de validación, el mensaje
  de cada error, los códigos HTTP, qué pasa al cancelar dos veces…
  Ninguna está en tu página; el agente eligió por ti.
- **Cosas que no podrías explicar sin abrirlas:** probablemente el
  servidor, las pruebas que no escribiste tú y cualquier archivo que
  no esperabas.

La conclusión no es «el agente lo hace mal»: puede que el resultado
funcione. La conclusión es que **no podrías saberlo** sin leerlo
todo, y leerlo todo de una vez es lo que los bucles evitan.

## Ejercicio 3 · Completa

```text
Lee docs/requisitos.md y CLAUDE.md. Vamos a construir solo RF-04 y
RF-05. Antes de editar nada, dime qué archivos vas a cambiar y qué
huecos ves. No decidas tú: pregúntame. No escribas código todavía.
```

```bash
git diff --stat
git add .
git commit -m "RF-04 y RF-05: cancelar y consultar"
```

(Valen otras palabras con el mismo sentido: «archivos» o «ficheros»,
«huecos» o «dudas»; lo esencial es la frontera, el plan primero y
la orden de no decidir.)

**La pregunta del reloj.** Para reservar (bucle 2) no hace falta
saber qué hora es: las reglas de franja, horario y solape dependen
solo de lo que dice la petición. Para cancelar sí, porque la regla
dice «no se puede cancelar con menos de 60 minutos de antelación» y
eso compara con **el momento actual**. Una prueba no puede depender
de la hora de tu ordenador: por eso el reloj entra como parámetro.

## Ejercicio 4 · Revisa un historial ajeno

El comprobador da **1 `[XX]` y 6 `[!!]`**:

| Nivel | Qué dice |
| --- | --- |
| `[!!]` | 2 commits: ¿cuatro bucles en menos de cuatro? |
| `[XX]` | commit 1: 23 archivos y 1660 líneas nuevas |
| `[!!]` | commit 1: el mensaje no nombra un RF ni un bucle |
| `[!!]` | commit 1: quita 28 líneas de prueba y añade 4 |
| `[!!]` | commit 1: incluye `package-lock.json` |
| `[!!]` | commit 2: el mensaje no nombra un RF ni un bucle |
| `[!!]` | commit 2: cambia `src/` sin tocar ninguna prueba |

**Lo que solo un humano ve** (basta con dos):

- El commit 1 incluye usuarios, autenticación, base de datos,
  `Dockerfile` y `docker-compose.yml`. Habría que mirar si tu
  sección «Fuera de la v1» deja fuera alguna de esas cosas. El
  comprobador no lee tu página para eso.
- Quita 28 líneas de prueba: el comprobador avisa de que hay
  menos, pero no sabe **cuáles**. Quizá eran pruebas de un ejemplo
  que el agente no supo cumplir.
- El mensaje «arreglos» no dice qué se arregló ni por qué; el
  comprobador solo sabe que no nombra un requisito.
- `scripts/seed.js` y `.env.example` sugieren datos de ejemplo y
  variables de entorno que ninguna página pidió.

## Ejercicio 5 · Reescribe

Una versión válida de cada una (hay muchas):

1. **«Implementa todo.»**
   «Lee docs/requisitos.md y CLAUDE.md. Vamos a construir solo
   RF-01. Dime qué archivos tocarás y qué huecos ves; no escribas
   código todavía.»
2. **«Arregla los tests que fallan.»**
   «Ejecuta npm test y pégame la salida. Para la prueba que falla,
   dime si el error está en el código o en la prueba y qué ejemplo
   de docs/requisitos.md lo decide. No cambies nada hasta que yo
   conteste.»
3. **«Hazlo más limpio.»**
   «En src/dominio/sistema.js hay números repetidos. Propón
   moverlos a reglas.js, sin cambiar ningún comportamiento. Las
   pruebas existentes deben seguir pasando y no debes tocarlas.»
   (Lo esencial: un objetivo medible —números repetidos—, una
   frontera y la regla de no cambiar el comportamiento.)

## Ejercicio 6 · Reto con entregable

Cómo comprobar cada criterio:

| Criterio | Comprobación |
| --- | --- |
| 0 fallos | `npm run bucles -- --final` |
| 4 a 12 commits | línea «[OK] n commits desde inicio-bucles» |
| Mensajes con RF o «bucle» | sin `[!!]` de mensaje en el comprobador |
| Pruebas | `npm test`: `# fail 0` y `# todo 0` |
| Huecos escritos | `git log -p docs/` muestra tus decisiones |
| Tag | `git tag` incluye `inicio-bucles` y `v1-cap09` |

**Opcional (sexto requisito).** Si añades RF-06 «Listar los
recursos», añádelo primero a `docs/requisitos.md` con sus tres
ejemplos, genera su `test.todo` y construye en un quinto bucle.
El comprobador en modo final lo exigirá como `construido`.
