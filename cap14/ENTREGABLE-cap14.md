# Entregable del capítulo 14 · Un fallo encontrado con método

Nombre: ____________________   Fecha: ____________________

Versión de Claude Code: ____________   Modelo: ____________

Zona horaria de mi equipo: ____________

## 1. Reproducir

```text
(pega aquí la prueba que falla en tu equipo, o «ninguna» si no falla)
```

```text
(pega aquí npm run zonas con el código de Pablo)
```

## 2. Hipótesis

El síntoma en cuatro líneas que le di al agente:

```text
Hice:
Esperaba:
Obtuve:
Literal:
```

| Hipótesis del agente | Cómo comprobarla | Resultado |
| --- | --- | --- |
| | | |
| | | |
| | | |

## 3. El depurador

- Condición del punto de parada:
- Valores en Variables (`fecha`, `desde`, `ahoraEnMinutos`):
- Expresiones de Watch y sus valores:
- La causa, en una frase:

## 4. Arreglo y vigilante

- El cambio (una línea):
- `npm run zonas` después del arreglo:
- Comprobé que el vigilante falla con el código de Pablo en UTC: [ ] sí
- Mutaciones 22 y 23 detectadas: [ ] sí

## 5. Reto (ejercicio 6)

- Requisito escrito con la skill:
- ¿Apareció un fallo de zona? ¿Cuál y cómo lo encontré?:

## 6. Git

```text
(pega aquí git log --oneline --graph -6)
```

## 7. Fila del registro de mediciones

| Minutos | Tokens | Iteraciones | Defectos |
| --- | --- | --- | --- |
| | | | |

## Rúbrica (para ti, 10 puntos)

- [ ] 1. Reproduje el fallo antes de pedir nada.
- [ ] 2. Pedí hipótesis con su comprobación, no un arreglo.
- [ ] 3. Aislé la variable con `npm run zonas`.
- [ ] 4. Paré en el sitio justo con un punto de parada condicional.
- [ ] 5. Expliqué la causa con valores vistos en el depurador.
- [ ] 6. El arreglo es mínimo y no depende de mi zona.
- [ ] 7. El vigilante falla con el fallo en cualquier zona y restaura `TZ`.
- [ ] 8. Ningún `console.log` en el diff.
- [ ] 9. Decisiones 23 y 24 anotadas.
- [ ] 10. Tag `v1-cap14` y fila del registro.

## Autoevaluación

- [ ] Sé repartir el trabajo: el agente propone, yo compruebo.
- [ ] Sé configurar `launch.json` para depurar pruebas.
- [ ] Sé usar Variables, Watch, Call Stack y un punto condicional.
- [ ] Sé reconocer un fallo que depende del equipo.
- [ ] Sé por qué `getTime()` y `minutosAhora()` no son el mismo reloj.
