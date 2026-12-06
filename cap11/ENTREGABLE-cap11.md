# Entregable del capítulo 11 · Mi revisión

Nombre: ____________________   Fecha: ____________________

Versión de Claude Code: ____________   Modelo: ____________

Repositorio: [ ] reservas-app de referencia   [ ] mi propia idea

## 1. Mi lectura (antes de llamar a nadie)

Lista de lo que encontré yo, con el checklist, **sin arreglar nada**:

| Nº | Pregunta del checklist | Qué vi |
| --- | --- | --- |
| | | |
| | | |

## 2. La revisión independiente

- ¿Sesión nueva sin historial, o `/code-review`?:
- Lo que le pedí (pega el prompt):

```text
(pega aquí el prompt)
```

- `git status` al terminar: ¿solo cambió el informe? [ ] sí [ ] no

## 3. El informe, verificado

Salida de `npm run informe -- docs/revision-1.md` **al recibirlo**:

```text
(pega aquí la salida)
```

- Citas que no existían (`[XX]`) y qué hice:

## 4. Triaje

| H | Lo que dice | Lo que comprobé yo | Clase | Decisión |
| --- | --- | --- | --- | --- |
| | | | fallo / hueco / anotar / descartado | |
| | | | | |

- Lo que encontró el revisor y yo no:
- Lo que encontré yo y el revisor no:
- Un hallazgo que descarté, y cómo lo demostré:

## 5. Un fallo corregido

1. **Prueba roja** (salida literal, sin retocar):

```text
(pega aquí la salida)
```

2. **Cambio mínimo** (archivo y líneas):

3. **Lo que rechacé al leer el diff**:

## 6. Comprobadores

```text
(pega aquí npm run informe -- docs/revision-1.md
 --clasificacion --final)
```

```text
(pega aquí npm run bucles -- --desde v1-cap10 --final)
```

```text
(pega aquí las últimas líneas de npm test y de npm run mutar)
```

## 7. Git

```text
(pega aquí git log --oneline --graph -8)
```

## 8. Fila del registro de mediciones

| Minutos | Tokens | Iteraciones | Defectos (fallos confirmados por la revisión) |
| --- | --- | --- | --- |
| | | | |

## Rúbrica (para ti, 10 puntos)

- [ ] 1. Hay una lectura propia con el checklist, anterior a la
      segunda sesión.
- [ ] 2. La revisión se hizo en sesión nueva sin historial.
- [ ] 3. `git status` demuestra que el revisor no editó nada.
- [ ] 4. El informe se verificó con `npm run informe` antes de tocar
      el código.
- [ ] 5. Cada hallazgo tiene clase, decisión y, si es fallo, prueba.
- [ ] 6. Al menos un hallazgo se comprobó **ejecutándolo**, no solo
      leyéndolo.
- [ ] 7. Cada fallo confirmado tiene su prueba roja y un arreglo
      mínimo.
- [ ] 8. Los huecos se resolvieron con una decisión o una pregunta
      abierta con su condición; ninguno se «arregló» inventando.
- [ ] 9. Se ha escrito lo que se anota para el despliegue.
- [ ] 10. Tag `v1-cap11` y fila del registro.

## Autoevaluación

- [ ] Sé por qué «compila y pasa» no es una revisión.
- [ ] Sé por qué conviene una sesión nueva sin historial.
- [ ] Sé qué comprueba `npm run informe` y qué no.
- [ ] Sé clasificar un hallazgo en fallo, hueco, anotar o descartado.
- [ ] Sé qué hacer con un hueco y por qué no se arregla con código.
- [ ] Sé por qué no se arreglan todos los hallazgos.
