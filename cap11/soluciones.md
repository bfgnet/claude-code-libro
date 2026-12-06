# Soluciones · Capítulo 11

> Intenta cada ejercicio antes de abrir esta página. Las salidas son
> las del proyecto de referencia (`cap10/solucion/pruebas-2`) con
> Node 22 en Linux.

## Ejercicio 1 · Predecir

Sin `--final`:

```
Hallazgos: 7 · fallo: 0 · hueco: 0 · anotar: 0 · descartado: 0
Fallos: 0 · Avisos: 7
```

Código de salida **0**: los siete `[!!] sin clasificar` son avisos.

Con `--final`:

```
Hallazgos: 7 · fallo: 0 · hueco: 0 · anotar: 0 · descartado: 0
Fallos: 7 · Avisos: 0
```

Código de salida **1**: con `--final`, «sin clasificar» pasa de
aviso a fallo (`[XX]`). Los contadores de clases siguen en cero
porque no has clasificado nada. Las citas son reales: ninguna sale
como `[XX]` por inexistente.

## Ejercicio 2 · Romper

| Cambio | Marca | Mensaje |
| --- | --- | --- |
| 1. Otra expresión en la cita de H-02 | `[XX]` | `H-02: la cita no está en src/dominio/sistema.js:40` |
| 2. `Requisito: RF-09` en H-02 | `[XX]` | `H-02: RF-09 no existe en docs/requisitos.md` |
| 3. Sin «Cómo comprobarlo» en H-01 | `[XX]` | `H-01: falta «Cómo comprobarlo»: sin eso no se puede confirmar ni descartar` |
| 4. `Sesión independiente: no` | `[!!]` | `la revisión no fue de una sesión independiente: ...` |

Qué **comprueba**: que el archivo existe, que llega a esa línea, que
la cita está en ella, que el RF existe y que hay forma de
comprobarlo. Qué **avisa**: que no se clasificó y que la revisión no
fue independiente. El 4 es un aviso y no un fallo porque es una
declaración del propio informe: el script no puede saber si es
verdad. Lo que **no** hace en ningún caso es decidir si el hallazgo
tiene razón.

## Ejercicio 3 · Completar

```
Eres un revisor independiente: no has escrito este código.
Lee docs/requisitos.md; en caso de duda, la página manda.
Busca: contradicciones con la página, entradas sin controlar,
errores sin tratar. No comentes el estilo.
Cada hallazgo lleva una cita archivo:línea; sin cita, no
hay hallazgo.
```

| Hueco | Qué evita |
| --- | --- |
| revisor independiente | Que defienda el código en vez de leerlo |
| la página | Que cada cual use su criterio de «lo correcto» |
| estilo | Hallazgos de gusto, que siempre hay y ahogan lo importante |
| sin | Hallazgos inventados o imposibles de comprobar |

## Ejercicio 4a · `informe-malo.md`

Salida contra la referencia: **6 `[XX]` y 5 `[!!]`**.

| Línea | Qué haces |
| --- | --- |
| `!!` sesión no independiente | Repetir la revisión en una sesión nueva |
| `XX` H-01: el archivo no existe | Devolverlo: «¿en qué archivo lo has visto?» |
| `XX` H-02: línea 900, el archivo tiene 123 | Devolverlo |
| `XX` H-03: la cita no está en esa línea | Devolverlo |
| `XX` H-04: RF-09 inexistente, sin evidencia ni forma de comprobar | Retirarlo: sin cita no hay hallazgo |
| `!!` sin clasificar (cuatro) | Solo se clasifican cuando el informe es fiable |

Confirmados: **0**. Descartados: **0** formalmente, salvo H-04, que
se retira por no tener evidencia. Sin decidir: H-01, H-02 y H-03,
que vuelven al revisor.

**¿Un `[XX]` demuestra que el hallazgo es falso?** No: demuestra
que **no se puede comprobar tal como está escrito**. Aun así, aquí
conviene reproducir lo que dicen, porque es barato. Con el servidor
de referencia: dar de alta un recurso de tipo «mesa» da 400
«tipo no válido» (H-02); reservar de 09:00 a 14:00 da 400
«duración no permitida» (H-01); reservar con « Ana » funciona
porque `sistema.js:40` hace `trim()` (H-03). Los tres son falsos. Un
informe con citas inventadas suele venir con hallazgos inventados, pero
la prueba es reproducirlos, no la sospecha.

## Ejercicio 4b · `cambio-sospechoso.diff`

Al menos estas ocho cosas, con la pregunta del checklist que las
caza:

| Qué | Pregunta |
| --- | --- |
| 1. Una dependencia nueva (`express`) y un `package-lock.json` de 412 líneas para corregir una errata | 6 y 4; además `CLAUDE.md`: «No añadas dependencias sin preguntar» |
| 2. `src/config.js` nuevo, que nadie pidió, con una «clave» y un nombre y correo de persona | 10 y 4 |
| 3. `HOST` pasa de `127.0.0.1` a `0.0.0.0`: el servidor queda abierto a la red | 9; contradice la decisión 11 |
| 4. `sistema.js` importa de `servidor.js`: el dominio pasa a conocer el servidor | La regla de la parte III: el dominio no sabe de HTTP |
| 5. La página usa `innerHTML` con un dato que viene del servidor | 8 |
| 6. La prueba de RF-03 se sustituye por `assert.ok(true)` | 5: una prueba debilitada |
| 7. Se cambia el mensaje «franja ocupada» a «franja ocupada.» y por eso se vació la prueba | 2 y 5 |
| 8. Cinco archivos tocados para un cambio de un carácter | 4 |

Lo que haces: **rechazar el cambio entero** y pedir solo la errata,
con la prueba intacta. Además, una errata en un mensaje que está en
un ejemplo de la página no se corrige en el código sin tocar antes
`docs/requisitos.md`. El mensaje es parte de lo prometido.

## Ejercicio 5 · Reescribir

1. «Revisa mi código y dime si está bien». **Falta:** rol
   independiente, qué leer, contra qué, qué cuenta, formato con
   evidencia, y la posibilidad de «no hay nada».
   *Reescrito:* el prompt del paso 2 del capítulo.
2. «Mira el proyecto y arregla lo que encuentres». **Falta:**
   separar revisar de arreglar. El revisor no debe editar; el triaje
   lo haces tú; arreglar todo es el error 4. *Reescrito:* «Revisa y
   escribe el informe; no edites nada salvo el informe».
3. «¿Hay algún fallo de seguridad? Sé muy exigente». **Falta:** un
   alcance (qué entradas, qué superficie), un formato, la regla de
   la cita y un modo de decir «no hay nada». «Sé muy exigente» empuja
   a inventar hallazgos. *Reescrito:* «Busca solo en la superficie
   HTTP y la página: entradas, tipos de contenido, escritura de
   HTML y datos personales. Cada hallazgo, con cita. Si no hay nada
   de gravedad media o alta, dilo».

## Ejercicio 6 · Reto

Sin solución única. Mira la rúbrica de `ENTREGABLE-cap11.md`. La
referencia es `solucion/revision-1/`: 46 pruebas, 21 de 21
mutaciones, dos fallos corregidos, tres huecos decididos como
preguntas abiertas, un límite anotado, un hallazgo descartado.
