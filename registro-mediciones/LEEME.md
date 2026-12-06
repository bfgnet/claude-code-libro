# Registro de mediciones

Una fila por hito del proyecto de reservas (a partir del
capítulo 8). Sirve para ver cómo cambian tus tiempos, tus
iteraciones y tus defectos de un capítulo a otro.

| Columna | Qué se anota |
| --- | --- |
| fecha | AAAA-MM-DD |
| capitulo | Capítulo en el que se construye el hito |
| hito | Nombre corto («reserva de recursos, bucle 2») |
| minutos | Tiempo de reloj desde que empiezas hasta el commit |
| tokens_entrada, tokens_salida | Uso que muestra la herramienta |
| iteraciones | Correcciones hasta dar la tarea por buena |
| defectos_revision | Defectos hallados en la revisión adversarial |
| notas | Cualquier cosa que explique un valor raro |

Regla: se rellena **al terminar cada hito**, no al final del libro.

## Ejemplo de fila (inventada)

Así queda una fila del capítulo 8. **Los valores son de ejemplo**, no
mediciones: los tuyos serán otros.

```text
fecha,capitulo,hito,minutos,tokens_entrada,tokens_salida,
  iteraciones,defectos_revision,notas
2026-11-23,8,requisitos y esqueleto,95,-,-,3,4,
  "el agente decidió 4 cosas por mí en el paso 3"
```

(Se ha partido en dos líneas por el ancho de la página; en el archivo
va cada fila en una sola línea. Si no ves los tokens en `/usage`,
escribe `-`. Una nota con comas va entre comillas dobles.)

Qué cuenta como defecto lo dice **cada capítulo** en su paso de
cierre: en el 8 y el 9, las decisiones que el agente tomó por ti; en
el 10 y el 12, los fallos hallados después de dar algo por bueno; en
el 11, los hallazgos de la revisión clasificados como **fallo**.
