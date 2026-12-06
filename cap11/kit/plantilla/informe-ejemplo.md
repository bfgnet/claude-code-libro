# Informe de revisión (ejemplo)

> Informe de ejemplo escrito a mano por el autor del libro, con el
> formato del kit, sobre `cap10/solucion/pruebas-2`. No es la salida de
> una sesión real de Claude Code. El H-07 es, a propósito, un falso
> positivo.

- Fecha: 2026-11-23
- Sesión independiente: sí
- Contra: docs/requisitos.md y docs/decisiones.md
- Alcance: src/ y test/ (todo el proyecto)

## Hallazgos

### H-01 · El servidor acepta POST con cualquier tipo de contenido
- Gravedad: media
- Requisito: ninguno
- Evidencia: src/servidor/servidor.js:46 «const dato = JSON.parse(Buffer.concat(trozos).toString("utf8"));»
- Cómo comprobarlo: enviar un POST con content-type text/plain y un
  JSON válido; responde 201. Una web externa podría hacer lo mismo
  desde el navegador de quien la visita, sin permiso previo del
  navegador, porque no hace falta una consulta previa (preflight).
- Clase:
- Decisión:
- Prueba:

### H-02 · La persona no tiene límite de longitud
- Gravedad: media
- Requisito: RF-02
- Evidencia: src/dominio/sistema.js:40 «const quien = typeof persona === "string" ? persona.trim() : "";»
- Cómo comprobarlo: reservar con una persona de 5000 caracteres; se
  crea y se guarda tal cual.
- Clase:
- Decisión:
- Prueba:

### H-03 · Se pueden crear reservas en fechas pasadas
- Gravedad: media
- Requisito: RF-02
- Evidencia: src/dominio/sistema.js:39 «function reservar({ persona, recurso, fecha, inicio, fin }) {»
- Cómo comprobarlo: reservar con fecha 2020-01-01; responde 201. La
  función no compara con la hora actual en ningún punto.
- Clase:
- Decisión:
- Prueba:

### H-04 · Dos nombres casi iguales son recursos distintos
- Gravedad: baja
- Requisito: RF-01
- Evidencia: src/dominio/sistema.js:30 «almacen.recursos.some((r) => r.nombre === limpio)»
- Cómo comprobarlo: dar de alta «Sala A», «sala a», «SALA A» y
  «Sala  A»: se crean los cuatro.
- Clase:
- Decisión:
- Prueba:

### H-05 · El máximo de 3 reservas al día se esquiva cambiando mayúsculas
- Gravedad: media
- Requisito: RF-02
- Evidencia: src/dominio/sistema.js:62 «(r) => r.persona === quien && r.fecha === fecha,»
- Cómo comprobarlo: reservar cinco veces el mismo día como «Pep»,
  «PEP», «pep», «pEp» y «Pep»; las cinco se crean.
- Clase:
- Decisión:
- Prueba:

### H-06 · La página no avisa si el servidor no responde
- Gravedad: baja
- Requisito: ninguno
- Evidencia: src/servidor/pagina.html:60 «const respuesta = await fetch(ruta, opciones);»
- Cómo comprobarlo: parar el servidor con la página abierta y pulsar
  cualquier botón; la salida no cambia y no aparece ningún mensaje.
- Clase:
- Decisión:
- Prueba:

### H-07 · El máximo diario cuenta también las reservas canceladas
- Gravedad: alta
- Requisito: RF-02
- Evidencia: src/dominio/sistema.js:61 «const delDia = activas.filter(»
- Cómo comprobarlo: reservar tres veces, cancelar una y reservar una
  cuarta; debería dar «máximo de reservas del día».
- Clase:
- Decisión:
- Prueba:
