# Entregable del capítulo 13 · Una refactorización con red

Nombre: ____________________   Fecha: ____________________

Versión de Claude Code: ____________   Modelo: ____________

Repositorio: [ ] reservas-app de referencia   [ ] mi propia idea

## 1. Antes de tocar

- Pruebas y mutaciones de partida (`npm test`, `npm run mutar`):
- El orden de las comprobaciones de la función que refactorizo:

## 2. El plan

```text
(pega aquí el plan del agente, sin editar)
```

- ¿Cambiaba algo que no debía (mensajes, exportaciones, orden)? ¿Qué le dije?:

## 3. Los pasos

| Paso | Prompt (resumido) | `npm run refactor` | Mutaciones sueltas y cómo las actualicé | Commit |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |

## 4. Romper a propósito

- Lo que cambié y qué capa lo detectó:
- Lo que cambié y **ninguna** capa detectó:

## 5. Reto: la tabla de rutas (ejercicio 6)

```text
(pega aquí npm run refactor)
```

```text
(pega aquí las líneas 18 y 19 de npm run mutar)
```

## 6. Git

```text
(pega aquí git log --oneline --graph -6)
```

## 7. Fila del registro de mediciones

| Minutos | Tokens | Iteraciones | Defectos (encontrados después de que el agente dijera «hecho») |
| --- | --- | --- | --- |
| | | | |

## Rúbrica (para ti, 10 puntos)

- [ ] 1. Medí el verde de partida antes de tocar nada.
- [ ] 2. Pedí un plan sin edición antes del primer paso.
- [ ] 3. Cada paso, un prompt cerrado con lo que no puede cambiar.
- [ ] 4. Ningún commit de la rama toca `test/`.
- [ ] 5. Los mensajes de error y lo exportado son los mismos.
- [ ] 6. Ninguna mutación quedó «no aplicable»; las actualicé, no las borré.
- [ ] 7. Un commit por paso, en verde, hecho por mí tras leer el diff.
- [ ] 8. Probé a romper algo y anoté qué detectó la red y qué no.
- [ ] 9. El reto deja `npm run refactor` limpio y las mutaciones 18 y 19 detectadas.
- [ ] 10. Tag `v1-cap13` y fila del registro.

## Autoevaluación

- [ ] Sé distinguir una refactorización de un cambio de comportamiento.
- [ ] Sé por qué el orden de las comprobaciones es comportamiento.
- [ ] Sé por qué una mutación «no aplicable» es peligrosa.
- [ ] Sé qué comprueba `npm run refactor` y qué no.
- [ ] Sé escribir un prompt de refactorización con sus cinco piezas.
