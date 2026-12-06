# Soluciones · Capítulo 12

> Intenta cada ejercicio antes de abrir esta página. Las salidas son
> las de `npm run skills` con Node 22 en Linux.

## Ejercicio 1 · Predecir

| Skill | Marca | Causa |
| --- | --- | --- |
| A `explicar` | `[!!]` | `description de 20 caracteres: muy corta` |
| B `subir` | `[XX]` | Aprueba `git push` de antemano y no es manual: Claude puede lanzarla sola |
| C `estado` | `[!!]` | Usa una orden `!` sin `allowed-tools`: si no se aprueba, la invocación se aborta |

Totales: `Skills: 3 · automáticas: 3`, `Fallos: 1 · Avisos: 2`. El
comprobador las imprime en orden alfabético (`estado`, `explicar`,
`subir`), no en el orden del enunciado. C **no** da `[XX]` por el
script `informe`, porque existe en `package.json`.

## Ejercicio 2 · Romper

| Cambio | Salida | Qué habría pasado en Claude Code sin el comprobador |
| --- | --- | --- |
| 1 | `[XX] «disable_model_invocation» se ignora sin error; ¿«disable-model-invocation»?` | El campo se ignora sin error: la skill deja de ser manual y el agente puede cargarla. Aquí no es grave (la orden no tiene efectos), pero con `ayudante` sí |
| 2 | `[XX] YAML que no se entiende (el frontmatter no se cierra con ---): se carga sin campos` | La documentación dice que, si el YAML no se entiende, la skill se carga sin campos. El caso exacto del `---` sin cerrar no lo detalla: en cualquiera de los dos resultados pierdes descripción, permisos y «solo manual» |
| 3 | `[XX] allowed-tools aprueba TODO Bash: lista órdenes concretas` | Durante ese turno, cualquier orden de shell se ejecuta sin preguntar |
| 4 | `[XX] «npm run -s resumenn»: no existe el script npm «resumenn»` | La orden `!` falla y **se aborta toda la invocación**: el agente nunca llega a ver la skill |

## Ejercicio 3 · Completar

```
---
description: Empieza un bucle para un requisito RF-NN, con plan
  primero y código después. Solo la lanzas tú.
disable-model-invocation: true
argument-hint: "[RF-NN]"
---

Empieza un bucle para el requisito $ARGUMENTS.
...
```

El cuerpo usa `$ARGUMENTS` porque lo que escribes tras `/bucle`
(por ejemplo `RF-03`) se sustituye ahí; con una palabra fija valdría
para un único requisito. Es manual porque **arranca trabajo sobre
el código**: la iniciativa de empezar un bucle es tuya, no una
coincidencia entre tu frase y una descripción.

(Una descripción en dos líneas es válida si la segunda va sangrada:
se une a la primera. Y fíjate en que **no lleva «: »** dentro: ver
el apartado 3.7 del capítulo.)

## Ejercicio 4a · `skills-malas`

| Línea | Qué le dirías al autor |
| --- | --- |
| `[XX] ayudante: «disable_model_invocation»...` | Es un guion medio: `disable-model-invocation`. **Esta es la causa** de que otra línea sea grave |
| `[!!] ayudante: description amplia` | Una tarea, una descripción. «Ayuda con todo» encaja con cualquier petición |
| `[XX] ayudante: aprueba una orden con efectos` | `git commit` y `git push` aprobados de antemano en una skill que, por el error de arriba, **no es manual**: grave |
| `[XX] ayudante: no existe el script npm «sincronizar»` | Esa orden `!` falla y la skill nunca llegaría a leerse |
| `[XX] desplegar: allowed-tools aprueba TODO Bash` | Lista las órdenes exactas del despliegue |
| `[XX] desplegar: enlaza a «guia.md»` | Crea el archivo o quita el enlace |
| `[XX] roto: YAML que no se entiende` | La descripción continúa en una línea sin sangría: sangra la segunda línea o júntalas |
| `[XX] sinfm: no empieza con ---` | Quita la línea en blanco: el frontmatter solo se lee si `---` es la línea 1 |
| `[!!] comando viejo: no empieza con ---` | **No es un fallo:** un comando sin frontmatter funciona. Solo carece de descripción y de permisos |

## Ejercicio 4b · ¿Dónde va?

| Tarea | Va en | Por qué |
| --- | --- | --- |
| 1. Contar pruebas | Script (`resumen`) | Determinista, siempre igual |
| 2. `npm test` al terminar de editar | Hook (fuera de este libro) | Debe ocurrir siempre; una instrucción no lo garantiza |
| 3. Responder siempre en español | `CLAUDE.md` | Convención que siempre vale |
| 4. Escribir un requisito | Skill automática | Varios pasos, inofensiva, momento reconocible |
| 5. Revisar sin haber visto el código | Subagente (fuera de este libro) o sesión nueva (capítulo 11) | Necesita independencia |
| 6. Publicar | Skill **manual** (fuera de este libro) | Tiene efectos; solo la lanzas tú, con órdenes exactas |

## Ejercicio 5 · Reescribir

1. «Ayuda con todo el proyecto». No dice qué ni cuándo; encaja con
   cualquier cosa. *Reescrita:* «Añade o cambia un requisito RF-NN en
   la página, con ejemplos. Úsala cuando se pida un requisito nuevo».
2. «Hace cosas con git». Vaga y sin momento. *Reescrita:* «Prepara el
   commit de un bucle: revisa el diff y propone el mensaje con el RF.
   Solo la lanzas tú».
3. La larga. 227 caracteres de relleno, y «otras cosas que puedan
   surgir» invita a activarla sin motivo. *Reescrita:* «Resume el
   estado del proyecto (pruebas y requisitos). Úsala cuando se
   pregunte cómo va». **El comprobador deja pasar la original** (está
   por debajo de 300 caracteres y no usa las palabras de su lista):
   que `npm run skills` salga limpio no demuestra que la descripción
   sea buena.

## Ejercicio 6 · Reto

Sin solución única. Mira la rúbrica de `ENTREGABLE-cap12.md`. La
referencia es `solucion/skills-1/`: dos skills (una manual, una
automática), `npm run skills` limpio, 46 pruebas y tres decisiones
(18 a 20).
