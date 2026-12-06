# Entregable del capítulo 6 · Mi historial

Nombre: ____________________   Fecha: ____________________

Versión de Git: ____________   Versión de Claude Code: ____________

## 1. La tarea

Rama: `cancelar-sala`

| Commit | Mensaje | Archivos | Líneas |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

(Cómo los miras: `git log --stat --oneline inicio..HEAD`.)

## 2. El ritual

- ¿`git status` estaba limpio antes de cada petición?  [ ] sí  [ ] no
- ¿Qué pasó cuando le pediste al agente que hiciera el commit?
  (¿qué mensaje propuso? ¿añadió atribución? ¿te preguntó?)

## 3. El cambio malo

- Qué le pedí:
- Qué hizo y por qué es malo:
- Comando que usé para deshacerlo:
- Cómo se ve en `git log --oneline -3`:

## 4. La rama recuperada

- Comando con el que la borré:
- Identificador del commit (del `reflog`):
- Comando con el que la recuperé:

## 5. Lo que descarta `git restore`

(Qué ocurrió con la línea de prueba del paso 7 y por qué no se
pudo recuperar.)

## 6. Laboratorio

| Misión | Orden(es) que usé | ¿OK? |
| --- | --- | --- |
| A. Bug en el historial | | |
| B. Rama borrada | | |
| C. Trabajo a medias | | |

## 7. Comprobador

Pega aquí la salida de `npm run historial`:

```text
(pega aquí la salida)
```

## Autoevaluación

- [ ] Sé cuál de mis órdenes de deshacer es irrecuperable.
- [ ] Sé qué cubre `/rewind` y qué no.
- [ ] Si el agente me propone `git reset --hard`, sé qué comprobar
      antes de aprobar.
