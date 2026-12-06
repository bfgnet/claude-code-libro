# Entregable del capítulo 15 · La CI de mi proyecto

Nombre: ____________________   Fecha: ____________________

Versión de Claude Code: ____________   Modelo: ____________

Repositorio en GitHub: [ ] privado   [ ] público   URL: ____________

## 1. El workflow

```text
(pega aquí tu .github/workflows/ci.yml)
```

- Lo que reproduje en local antes de subirlo, y su resultado:

## 2. La primera ejecución

- Enlace a la pull request en verde:
- Duración de cada trabajo:

## 3. La pull request en rojo

- Qué cambié:
- Mi predicción (qué zona en rojo):
- Lo que pasó:
- Resumen del fallo (de la web o de `gh run view --log-failed`):

## 4. Protección

- [ ] Creé un ruleset sobre `main` que exige la CI (repositorio público o plan de pago).
- [ ] No puedo crear ruleset; la regla es la decisión 27.

## 5. Reto (ejercicio 6)

- Enlace a la ejecución programada o lanzada a mano:

## 6. Git

```text
(pega aquí git log --oneline --graph -6 y git ls-remote --tags origin)
```

## 7. Fila del registro de mediciones

| Minutos | Tokens | Iteraciones | Defectos (encontrados por la CI y no por mi equipo) |
| --- | --- | --- | --- |
| | | | |

## Rúbrica (para ti, 10 puntos)

- [ ] 1. El repositorio está en GitHub con su historia y sus etiquetas.
- [ ] 2. El workflow se ejecuta en push a `main` y en pull requests.
- [ ] 3. Matriz de dos zonas horarias, con `fail-fast: false`.
- [ ] 4. El resumen lleva `--estricto`.
- [ ] 5. Permisos de solo lectura y ningún secreto.
- [ ] 6. Reproduje en local lo que haría la CI antes de subirlo.
- [ ] 7. Provoqué un rojo, predije qué zona fallaría y lo comprobé.
- [ ] 8. Leí el fallo sin cambiar nada (yo o el agente).
- [ ] 9. Insignia en el README y `CLAUDE.md` avisa de la CI.
- [ ] 10. Tag `v1-cap15` subido y fila del registro.

## Autoevaluación

- [ ] Sé qué son un evento, un trabajo y un paso.
- [ ] Sé por qué la máquina de la CI no es mi equipo.
- [ ] Sé para qué sirve una matriz y `fail-fast`.
- [ ] Sé por qué la CI necesita `--estricto` y la skill no.
- [ ] Sé qué va en la CI y qué no.
