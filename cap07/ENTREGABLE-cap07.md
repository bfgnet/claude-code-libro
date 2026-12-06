# Entregable del capítulo 7 · Mi sesión medida

Nombre: ____________________   Fecha: ____________________

Versión de Claude Code: ____________   Modelo: ____________

Tamaño de la ventana de contexto (de `/context`): ____________

## 1. El arranque

- Tokens de la fila `base`: ____________   Porcentaje: ____________
- ¿Qué filas de `/context` pesan más antes de pedir nada?

## 2. Caso A frente a caso B

| Caso | Orden | Tokens | % |
| --- | --- | --- | --- |
| A-entero | Claude lee el registro entero | | |
| B-filtrado | `! npm run ctx -- filtrar` | | |

- ¿Claude leyó el registro entero o lo resumió por su cuenta?
- Diferencia en tokens entre A y B:
- Qué cambiaste de opinión (o no) tras medirlo:

## 3. Compactar con foco

- Orden exacta que usé:
- Tokens antes y después:
- Pregunté «¿qué errores había y a qué hora?». ¿Qué conservó el
  resumen y qué no?

## 4. Traspaso

- ¿`docs/traspaso.md` decía algo falso? ¿Qué corregí?
- ¿Le bastó a la conversación nueva para retomar la tarea?

## 5. Coste

Pega las líneas de la sección de sesión de `/usage`:

```text
(pega aquí la salida)
```

- ¿Tu plan muestra barras de uso o importe? ¿Cuál miras para
  decidir?

## 6. Mi regla

Pega `docs/regla-contexto.md`:

```text
(pega aquí tu regla)
```

- ¿Habría cambiado alguna decisión de mi registro si la hubiera
  tenido antes?

## 7. Barra de estado

- ¿Aparece en Claude Code? ¿Qué tuve que cambiar en Windows
  (ruta, `node`)?
- ¿Coincide con `/context`? Diferencia observada:

## 8. Comprobador

Pega la salida de `npm run registro`:

```text
(pega aquí la salida)
```

## Autoevaluación

- [ ] Sé medir el contexto en tokens y no solo en porcentaje.
- [ ] Sé qué sobrevive a una compactación y qué no.
- [ ] Sé cuándo uso `/compact`, `/clear` o una nota de traspaso.
- [ ] Mis normas permanentes están en `CLAUDE.md`, no en la
      conversación.
- [ ] Sé qué estima `/usage` y que no es mi factura.
