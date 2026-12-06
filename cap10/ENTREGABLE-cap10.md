# Entregable del capítulo 10 · Mis pruebas y un fallo

Nombre: ____________________   Fecha: ____________________

Versión de Claude Code: ____________   Modelo: ____________

Repositorio: [ ] reservas-app de referencia   [ ] mi propia idea

## 1. Las mutaciones

Pega el resumen de `npm run mutar` **antes** de escribir pruebas:

```text
(pega aquí la salida)
```

| Nº | Mutación que sobrevivía | Prueba que la detecta | Clase |
| --- | --- | --- | --- |
| | | | falta prueba / equivalente / hueco |
| | | | |
| | | | |

Resumen de `npm run mutar` **después**:

```text
(pega aquí la salida)
```

- Mutaciones «no aplicables» y por qué:

## 2. El sondeo

- Lo que le pedí al agente:
- Lo que encontró (clasificado):

| Hallazgo | Fallo / hueco / anotar | Qué hice |
| --- | --- | --- |
| | | |
| | | |

## 3. Un fallo depurado (cinco movimientos)

1. **Síntoma** (cuatro líneas):

```text
Hice:
Esperaba:
Obtuve:
Literal:
```

2. **Prueba roja** (salida literal, sin retocar):

```text
(pega aquí la salida)
```

3. **Causa** y la demostración que ejecuté yo:

4. **Cambio mínimo** (archivo y líneas):

5. **Vigilante** (prueba, requisito y decisión que quedaron escritos):

## 4. Lo que rechacé al leer

- Una cosa que el agente hizo y rechacé al leer el diff, y por qué:

## 5. Comprobadores

```text
(pega aquí npm run bucles -- --desde v1-cap09 --final)
```

```text
(pega aquí las últimas líneas de npm test)
```

## 6. Git

```text
(pega aquí git log --oneline --graph -8)
```

## 7. Fila del registro de mediciones

| Minutos | Tokens | Iteraciones | Defectos (fallos hallados tras dar por buenas las pruebas del cap. 9) |
| --- | --- | --- | --- |
| | | | |

## Autoevaluación

- [ ] Sé por qué un verde que nunca ha estado en rojo no demuestra nada.
- [ ] Sé qué hace `npm run mutar` y qué significa `[!!]`.
- [ ] Sé probar los tres puntos de un borde.
- [ ] Sé leer un bloque de fallo de `node --test`.
- [ ] Sé enumerar los cinco movimientos de depurar.
- [ ] Sé decidir si arreglar en el servidor o en el dominio.
