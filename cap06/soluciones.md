# Soluciones · Capítulo 6

> Intenta cada ejercicio antes de abrir esta página.

## Ejercicio 1 · Predecir antes de ejecutar

1. **No.** `f.txt` se creó en la rama `a`, y `main` no la contiene.
2. **No.** `git log` de `main` solo muestra los commits de `main`.
3. **No han desaparecido.** Lo que se borra con `git branch -D a` es
   el **nombre** de la rama. Los commits siguen existiendo y
   `git reflog` los lista. Se recuperan con
   `git switch -c recuperada <identificador>`.
4. **No se recupera.** Lo que nunca llegó a un commit no está en el
   `reflog`: `git restore f.txt` lo descarta de forma definitiva.

## Ejercicio 2 · Rómpelo con red

Secuencia esperable (los identificadores serán otros):

```text
git reset --hard HEAD~2     # HEAD vuelve dos commits atrás
git reflog                  # lista dónde ha estado HEAD
git reset --hard HEAD@{1}   # vuelve al sitio anterior al reset
```

Qué observar:

- Tras el `reset`, el `reflog` incluye una línea
  `reset: moving to HEAD~2` y debajo, el último commit que hiciste.
- `HEAD@{1}` es el sitio donde estabas **antes** del reset. Si has
  hecho otras operaciones por el medio, el número cambia: lee el
  `reflog` en lugar de fiarte del número.
- Funciona porque los dos commits **estaban guardados**. Si hubieras
  tenido cambios sin guardar en el directorio de trabajo, el
  `reset --hard` los habría destruido sin remedio.

## Ejercicio 3 · Completa las órdenes

1. `git switch -c horario`
2. `git revert --no-edit HEAD`
3. `git reflog`
4. `git stash -u`
5. `git merge --no-ff horario`

## Ejercicio 4 · Revisa un historial ajeno

| Nº | Commit | Problema |
| --- | --- | --- |
| 1 | `5e3a9c1` «Solo documentación» | **Falso:** toca `src/validacion.js`, que es código |
| 2 | `41b7d20` «arreglos varios» | Mensaje vago y **38 archivos** en un commit: no se puede revisar ni revertir |
| 3 | `9d0c6f8` «Añade pruebas…» | Solo toca `src/reservas.js`; **no hay ningún archivo de `test/`** |
| 4 | `2a7e114` | Se ha guardado un **`.env`**: secreto en el historial. Hay que cambiarlo |
| 5 | `c03b5ee` «wip» | Mensaje vago |

El 1 y el 3 son las dos afirmaciones falsas: el mensaje dice una cosa
y la lista de archivos dice otra. Ninguna herramienta lo caza
mecánicamente; hay que leer el diff.

## Ejercicio 5 · Reescribe

Hay varias respuestas válidas. Algunas:

1. `cambios` → `Limita las reservas a 3 horas` (según lo que cambie)
2. `wip` → `Añade esqueleto de cancelarReservasDeSala`
3. `arreglos varios...` → **tres commits**: uno para reservas, uno
   para README y uno para tests, cada uno con su mensaje
4. `Fix.` → `Corrige el solape al tocarse dos reservas`

Y las órdenes peligrosas:

5. `git revert 9dad9f8`. Un commit que **ya compartiste** no se borra
   con `reset --hard`; se anula con otro commit que lo deshace.
6. `git clean -n` (simulacro: lista lo que borraría). Si te cuadra,
   `git stash -u` y, mejor aún, revisa archivo a archivo. `git clean
   -fd` borra sin pedir confirmación.

## Ejercicio 6 · Reto con entregable

### Qué debe cumplir

```text
[OK] 6 commits desde «inicio»
[OK] commits pequeños (máx. 5 archivos)
[OK] mensajes con asunto claro y corto
[OK] hay un cambio revertido con git revert
[OK] hay una rama integrada con un merge
[OK] el árbol de trabajo está limpio
[OK] no hay archivos de secretos en el historial
[OK] las pruebas pasan
```

(Es la salida real del comprobador sobre un historial de prueba
equivalente: 1 commit de reglas, 3 de la tarea, 1 malo y su revert.
Tu número de commits será igual o superior.)

### Misiones del laboratorio

- **A. Bug en el historial.** Busca el commit que rompió las pruebas
  con `git log --oneline` (el mensaje «Ajusta el IVA al tipo
  reducido» es el culpable) y ejecuta
  `git revert --no-edit <identificador>`. No uses `reset`: el
  comprobador falla si se pierde algún commit original.
- **B. Rama borrada.** `git reflog` muestra los commits «Empieza la
  idea» y «Termina la idea». Crea la rama con el segundo:
  `git switch -c recuperada <identificador>`. `main` no debe cambiar.
- **C. Trabajo a medias.** `git switch urgente` falla porque
  `src/app.js` tiene cambios. Dos soluciones válidas:
  - `git stash -u` (con `-u`, para guardar también `notas.txt`) y
    después `git switch urgente`. Recupera luego con `git stash pop`
    cuando vuelvas a `main`.
  - Una rama de trabajo: `git switch -c wip`, `git add -A`,
    `git commit -m "Trabajo a medias"` y `git switch urgente`.

  Con `git stash` sin `-u` también pasa, porque `notas.txt` sigue en
  el disco; pero el archivo viaja contigo a `urgente`, que no es lo
  que quieres. Descartar los cambios (`git checkout -f`) **falla** la
  misión: pierdes el trabajo.

### Criterios

- [ ] `npm run historial`: 0 fallos.
- [ ] `npm run lab -- comprobar`: tres `[OK]`.
- [ ] Los tres commits de la tarea son pequeños y se explican solos.
- [ ] El entregable cuenta cuál fue el cambio malo y por qué se
      revirtió.
