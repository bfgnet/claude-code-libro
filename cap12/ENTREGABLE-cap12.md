# Entregable del capítulo 12 · Mi comando y mi skill

Nombre: ____________________   Fecha: ____________________

Versión de Claude Code: ____________   Modelo: ____________

Repositorio: [ ] reservas-app de referencia   [ ] mi propia idea

## 1. Qué automatizo y qué no

| Lo que repito | Veredicto (script / CLAUDE.md / skill manual / skill automática / hook / subagente) | Por qué |
| --- | --- | --- |
| | | |
| | | |
| | | |

Una cosa que me pareció skill y no lo es:

## 2. Mi comando (skill manual)

- Nombre y qué hace en una frase:
- ¿Qué orden ejecuta, y de dónde sale la parte «contar»?:
- Mi petición al agente:

```text
(pega aquí la petición)
```

- ¿Qué NO puede hacer (según sus instrucciones)?:

## 3. Mi skill automática

- Nombre y descripción (pégala tal cual):

```text
(pega aquí la descripción)
```

- El paso que obliga a preguntar en vez de inventar:
- Archivos de apoyo y líneas de `SKILL.md`:

## 4. Prueba de activación (tres peticiones, sesión nueva cada una)

| Petición | ¿Debe activarse? | ¿Se activó? | Cómo lo supe |
| --- | --- | --- | --- |
| | sí | | |
| | no | | |
| | no | | |

- Lo que cambié tras la prueba (descripción, manual/automática...):

## 5. Comprobadores

```text
(pega aquí npm run skills)
```

```text
(pega aquí npm run resumen)
```

```text
(pega aquí npm run bucles -- --desde v1-cap11 --final)
```

## 6. Git

```text
(pega aquí git log --oneline --graph -8)
```

## 7. Fila del registro de mediciones

| Minutos | Tokens | Iteraciones | Defectos (fallos hallados tras dar por buenas las skills) |
| --- | --- | --- | --- |
| | | | |

## Rúbrica (para ti, 10 puntos)

- [ ] 1. Decidí por escrito qué se automatiza y qué no, con la tabla
      del apartado 3.2.
- [ ] 2. Mi comando es manual (`disable-model-invocation: true`).
- [ ] 3. La parte de contar la hace un script que sale con 0.
- [ ] 4. `allowed-tools` lista órdenes exactas, no `Bash`.
- [ ] 5. La skill automática tiene un paso que pregunta en vez de
      inventar.
- [ ] 6. Cada descripción dice qué hace y cuándo, en una o dos frases.
- [ ] 7. `npm run skills` sale con `Fallos: 0 · Avisos: 0`.
- [ ] 8. Hice la prueba de activación con tres peticiones y anoté
      qué pasó, no qué esperaba.
- [ ] 9. Ninguna skill hace lo que debería hacer un hook o un
      subagente.
- [ ] 10. Tag `v1-cap12` y fila del registro.

## Autoevaluación

- [ ] Sé decidir si algo es skill, script, `CLAUDE.md`, hook o subagente.
- [ ] Sé qué hace `disable-model-invocation` y qué pasa si lo escribo mal.
- [ ] Sé por qué `allowed-tools` no restringe.
- [ ] Sé por qué una orden `!` que falla aborta la skill.
- [ ] Sé por qué la descripción cuesta contexto en todos los turnos.
- [ ] Sé qué comprueba `npm run skills` y qué no.
