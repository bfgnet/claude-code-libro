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
