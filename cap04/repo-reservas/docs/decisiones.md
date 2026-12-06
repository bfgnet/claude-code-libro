# Decisiones de diseño

1. Las reservas se guardan en memoria. Al cerrar el programa
   se pierden. Es una decisión consciente para el ejemplo.
2. Una reserva que termina a las 10:00 y otra que empieza a
   las 10:00 en la misma sala NO se consideran solapadas.
3. Las fechas se pasan en formato ISO 8601 con zona horaria.
