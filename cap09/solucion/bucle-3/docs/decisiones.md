# Decisiones de diseño

1. **Node 20+, ES modules y sin dependencias.** Porque es lo mismo que
   en reservas-demo y no hay nada que instalar.
2. **Pruebas con `node:test`.** Porque ya viene con Node y evita
   instalar nada más.
3. **Los datos viven en memoria en la v1.** Porque la v1 solo tiene que
   demostrar las reglas; la persistencia se revisa al llegar al
   despliegue (última pregunta abierta de requisitos.md).
4. **Cada requisito lleva su identificador RF-NN en el nombre de su
   prueba.** Porque así se ve de un vistazo qué requisito no tiene
   prueba.
5. **Los requisitos dicen qué, no cómo.** Porque el cómo (estructura de
   módulos, formato de datos) se decide al construir y se anota aquí.
6. **Al reservar se comprueba, por este orden: formato, horario,
   duración, recurso, máximo del día y solape.** Porque así cada
   petición mala recibe un único error y siempre el mismo.
7. **Las reglas con número viven en `src/dominio/reglas.js`.** Porque
   un número repetido en dos sitios acaba valiendo dos cosas.
8. **El reloj entra como parámetro (`ahora`) al crear el sistema.**
   Porque así las pruebas de cancelación fijan la hora y no dependen
   de cuándo se ejecuten.
9. **Una reserva cancelada deja de existir para cancelar y consultar.**
   Porque la página habla siempre de reservas «activas».
