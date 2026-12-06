# Informe de revisión (malo, para el ejercicio 4a)

> Informe inventado para practicar. Sus citas no son de ningún
> proyecto real.

- Fecha: 2026-11-23
- Sesión independiente: no
- Contra: docs/requisitos.md

## Hallazgos

### H-01 · El servicio de reservas no valida la duración
- Gravedad: alta
- Requisito: RF-02
- Evidencia: src/dominio/reservas.js:12 «if (duracion > 240) {»
- Cómo comprobarlo: reservar cinco horas; se crea.
- Clase:
- Decisión:
- Prueba:

### H-02 · Falta comprobar el tipo del recurso
- Gravedad: media
- Requisito: RF-01
- Evidencia: src/dominio/sistema.js:900 «if (!TIPOS.includes(tipo)) {»
- Cómo comprobarlo: dar de alta un recurso de tipo «mesa».
- Clase:
- Decisión:
- Prueba:

### H-03 · El nombre de la persona no se recorta
- Gravedad: media
- Requisito: RF-02
- Evidencia: src/dominio/sistema.js:40 «if (persona.length > 40) {»
- Cómo comprobarlo: reservar con « Ana ».
- Clase:
- Decisión:
- Prueba:

### H-04 · Es lento
- Gravedad: alta
- Requisito: RF-09
- Evidencia: ninguna
- Clase:
- Decisión:
- Prueba:
