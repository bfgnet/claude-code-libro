# Petición: horario de apertura

## Objetivo
Rechazar las reservas que empiecen antes de las 08:00 o terminen
después de las 20:00, en hora de Madrid.

## Contexto
- Las reglas de una reserva viven en `src/validacion.js`.
- Las fechas entran en ISO 8601 con zona (`docs/decisiones.md`,
  punto 3). Hay que convertirlas a hora de Madrid para comparar.

## Restricciones
- El horario se define en constantes únicas, como `MAX_HORAS`.
- El mensaje de error va en español, como los existentes.
- Sin dependencias nuevas.

## Criterio de aceptación
- Una reserva de 08:00 a 09:00 (Madrid) se acepta.
- Una reserva que termina exactamente a las 20:00 se acepta.
- Una que empieza a las 07:59 o termina a las 20:01 se rechaza.
- `npm test` pasa y hay una prueba por cada caso anterior.

## Fuera de alcance
- Festivos, fines de semana y horarios distintos por sala.
