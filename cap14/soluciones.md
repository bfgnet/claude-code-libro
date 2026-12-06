# Soluciones · Capítulo 14

> Intenta cada ejercicio antes de abrir esta página. Las salidas son
> las de `npm test` y `npm run zonas` con Node 22 en Linux, sobre
> `solucion/depuracion-1` y sobre la rama de Pablo
> (`kit/rf06-pablo/`, sin el vigilante).

## Ejercicio 1 · Predecir

Con el código de Pablo, `ahoraEnMinutos` es la hora universal. Si la
zona va **por delante** de UTC, «ahora» parece más temprano de lo que
es y se aceptan reservas que ya han empezado; si va **por detrás**,
«ahora» parece más tarde y se rechazan reservas futuras.

| Zona | Resultado | Por qué |
| --- | --- | --- |
| `Asia/Tokyo` (UTC+9) | 49 pasan, 1 falla: RF-06 Ejemplo 2 | «Ahora» parece la 01:00: las 09:30 no están en el pasado |
| `America/Mexico_City` (UTC-6) | 28 pasan, 22 fallan | «Ahora» parece las 16:00: casi cualquier reserva de ese día «ya ha pasado» |
| `Europe/London` en invierno (UTC+0) | 50 pasan | Coincide con UTC: el fallo no se ve |

```
npm run zonas -- Asia/Tokyo America/Mexico_City Europe/London
```

```
[XX] Asia/Tokyo: 49 pasan · 1 fallan
   - RF-06 Ejemplo 2: a las 10:00, 09:30-10:30 → en el pasado
[XX] America/Mexico_City: 28 pasan · 22 fallan
   - RF-02 límite: empezar a las 08:00 es válido
   - RF-02 límite: 4 horas exactas es válido
   - RF-02 límite: el máximo de 3 es por persona
   - ... y 19 más
[OK] Europe/London: 50 pasan · 0 fallan

El resultado cambia según la zona horaria.
```

## Ejercicio 2 · Romper

| Cambio | Qué lo detecta |
| --- | --- |
| 1. `<` por `<=` | La prueba del ejemplo 1 (10:00 a las 10:00 debe valer) **y** el vigilante: 2 fallos, en cualquier zona |
| 2. `comprobarNoPasado` después de `comprobarLibre` | **Nada**: 51 pruebas en verde en las cuatro zonas. Es un cambio de orden, como el del capítulo 13: con una franja ocupada **y** en el pasado, la respuesta pasaría a ser «franja ocupada» |
| 3. `Date.now() / 60000` | Las pruebas, en cualquier zona: 25 fallos. `Date.now()` es el reloj real, no el `ahora` que inyectan las pruebas, y para el reloj real el 2 de marzo de 2026 ya ha pasado |

El 3 es una variante del fallo de Pablo con un segundo problema:
además de mezclar relojes, ignora la hora inyectada. Las pruebas lo
ven porque todas fijan «ahora».

## Ejercicio 3 · Completar

```
{
  "name": "Arrancar reservas-app",
  "type": "node",
  "request": "launch",
  "program": "${workspaceFolder}/src/index.js",
  "env": { "TZ": "Europe/Madrid" }
}
```

Condición del punto de parada, en la primera línea de `reservar()`:
`recurso === "Sala B"`. Arranca con `F5`, abre la página
(`http://127.0.0.1:3000`), da de alta «Sala B» y reserva: el
depurador se para; con «Sala A», no.

## Ejercicio 4 · Revisar

Hoy pasa todo: en diciembre, `new Date().getTimezoneOffset()` en
Madrid vale `-60`, igual que el 2 de marzo, y la suma deja las dos
horas iguales. Con el código de Pablo, ese arreglo y el vigilante,
`npm run zonas` da 51 pruebas en verde en las cuatro zonas.

Problemas aunque pase:

1. **Usa el desfase de hoy, no el de la fecha de la reserva.** En
   julio, Madrid va a UTC+2 (`getTimezoneOffset()` vale `-120`): el
   arreglo suma una hora de más y el ejemplo 1 empieza a fallar. Las
   pruebas pasarían en invierno y fallarían en verano, sin cambiar una
   línea.
2. **Lee el reloj real** (`new Date()`) en lugar del `ahora` inyectado,
   que es lo que permite probar el sistema.
3. **Repara el síntoma** con una corrección en lugar de quitar la
   causa: el proyecto ya tenía `minutosAhora()`, que cuenta con el
   mismo reloj que `leerFecha()`.

La referencia cambia una expresión por otra que ya existía. No hay
nada que corregir después.

## Ejercicio 5 · Reescribir

```
Hice:      npm test con la rama rf06, en mi equipo y en el de Marta
Esperaba:  el mismo resultado en los dos
Obtuve:    en el mío, 50 en verde; en el de Marta, falla «RF-06
           Ejemplo 2» (la reserva de 09:30 a las 10:00 se crea)
Literal:   AssertionError [ERR_ASSERTION]: Missing expected exception.

No cambies nada. Dime qué diferencias entre los dos equipos podrían
explicarlo, ordenadas por probabilidad, y para cada una cómo
comprobarla (un valor que mirar o una orden que ejecutar).
```

## Ejercicio 6 · Reto

No hay una única respuesta. Lo que debe tener tu entrega:

- El requisito escrito con la skill, con un ejemplo en el borde del
  día (las 00:00, por ejemplo) y la pregunta sobre «hoy» respondida
  por ti.
- `npm run zonas` en verde en las cuatro zonas antes de dar el bucle
  por terminado.
- Si apareció un fallo de zona: el síntoma en cuatro líneas, el valor
  que viste en el depurador que lo explica y el vigilante.

La trampa más probable: calcular «hoy» con `new Date().toISOString()`,
que da la fecha **en UTC**. Entre medianoche y la 01:00 de Madrid (en
invierno), «hoy» sería ayer. Construye la fecha con `getFullYear()`,
`getMonth()` y `getDate()` del `ahora` inyectado, como hace
`minutosAhora()`.
