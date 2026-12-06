# Soluciones · Capítulo 2

> Intenta cada ejercicio antes de abrir esta página.

## Ejercicio 1 · Predecir antes de ejecutar

| Nº | Síntoma | Pregunta | Por qué |
| --- | --- | --- | --- |
| 1 | `claude --version` no encuentra el comando | ¿ESTÁ? | El programa no está instalado o su carpeta no está en el PATH |
| 2 | `OAuth error: Invalid code` | ¿SOY YO? | El código de acceso caducó o se copió incompleto |
| 3 | El agente lista tus descargas | ¿DÓNDE ESTOY? | Lanzaste `claude` en una carpeta demasiado amplia |
| 4 | Instalación correcta, pero `claude` no existe en la terminal vieja | ¿ESTÁ? | La terminal abierta antes de instalar no conoce el PATH nuevo: abre otra |
| 5 | `API Error: 403 Request not allowed` | ¿SOY YO? | La sesión se inició, pero la cuenta no tiene acceso: suscripción inactiva, rol sin permiso o proxy |

Las preguntas 1 y 4 comparten pregunta pero tienen causa distinta.
Fíjate en que la solución del 4 es **no tocar nada** y abrir otra
terminal.

## Ejercicio 2 · Rompe algo a propósito

1. **`irm` en CMD.** CMD avisa de que `irm` no se reconoce como
   comando interno o externo. No encaja en las tres preguntas porque
   ocurre **antes** de instalar: es el error de «terminal equivocada».
   Se parece al del error 3, pero aquí el nombre que no se reconoce es
   `irm`, no `claude`.
2. **`claud --version`.** Mensaje igual que el del error 3 pero con
   `claud`. Lección: antes de sospechar del PATH, **revisa que has
   escrito bien el nombre**. Pregunta: **¿ESTÁ?**
3. **`cd carpeta-que-no-existe`.** La terminal avisa de que la ruta no
   existe y **no cambia de carpeta**. Si lanzaras `claude` justo
   después, lo harías en la carpeta anterior, sin aviso. Pregunta:
   **¿DÓNDE ESTOY?**

Moraleja: comprueba con `pwd` después de cada `cd`.

## Ejercicio 3 · Completa el prompt

Una versión válida (la tuya puede ser distinta):

```text
Resume este repositorio para alguien que lo ve por primera vez.
Para cada carpeta indica qué contiene y si es documentación,
código o datos.
Guarda el resultado en RESUMEN-REPO.md.
No modifiques ningún otro archivo.
Si no estás seguro de algo, dilo en lugar de suponer.
```

La última línea es la más valiosa: invita al agente a decir «no lo sé»
en vez de inventar.

## Ejercicio 4 · Revisa lo que dice el agente

| Nº | Afirmación | ¿Cierta? | Cómo comprobarlo |
| --- | --- | --- | --- |
| 1 | `repo-ejemplo` es un sistema de reservas en JavaScript | **Sí** | Mira `package.json` y los `.js` de `src/` |
| 2 | Guarda los datos en SQLite | **No**: en memoria | `docs/decisiones.md` y el `TODO` de `src/reservas.js` |
| 3 | `soluciones.md` es del capítulo 1 | **Sí** | Su título lo dice |
| 4 | `capitulos/` tiene los quince capítulos | **No** | En `companion/` no existe esa carpeta |
| 5 | `registro.csv` solo tiene la cabecera | **Sí** | `Get-Content` o `cat` del archivo |

La afirmación 4 es una trampa típica: parece razonable porque los
capítulos pertenecen al libro, pero **no están en esta carpeta**. El
agente solo debe afirmar lo que ha visto.

## Ejercicio 5 · Reescribe estos prompts

Ejemplos de reescritura (hay muchas válidas):

1. `Resume.`
   → `Resume en diez líneas qué contiene este repositorio. Indica
   las carpetas de primer nivel y para qué sirven.`
2. `Dime qué hay aquí.`
   → `Lista las carpetas y archivos de primer nivel con una frase
   por cada uno. No abras archivos que no hagan falta.`
3. `Documenta todo el repositorio.`
   → `Escribe en RESUMEN-REPO.md un resumen de una página: qué es,
   cómo está organizado y cómo se ejecuta el ejemplo. No modifiques
   otros archivos.`

Rúbrica: alcance (cuánto), salida (dónde y en qué formato) y
restricciones (qué no tocar).

## Ejercicio 6 · Reto con entregable

Mira `ENTREGABLE-cap02.md` para la plantilla. Criterios:

- [ ] La ficha tiene versión, modelo, SO, terminal y carpeta.
- [ ] El resultado de `claude doctor` está resumido, no pegado entero.
- [ ] Los problemas indican síntoma, pregunta y solución.
- [ ] Al menos tres afirmaciones del resumen están comprobadas.
