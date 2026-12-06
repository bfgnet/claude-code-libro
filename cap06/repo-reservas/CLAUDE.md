# reservas-demo

Reservas de salas en memoria. Node 20+, ES modules, sin dependencias.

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
