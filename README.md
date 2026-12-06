# Claude Code: De Principiante a Experto · material de práctica

Proyectos, kits, soluciones y plantillas de entregable del libro
«Claude Code: De Principiante a Experto», de Basilio Fajardo Gálvez.

## Cómo descargarlo

El libro da todas las rutas a partir de una carpeta llamada
`companion`. Clona el repositorio con ese nombre:

```
git clone https://github.com/bfgnet/claude-code-libro companion
```

Sin Git: pulsa **Code › Download ZIP**, descomprime el archivo y
cambia el nombre de la carpeta a `companion`.

No trabajes dentro de `companion/`: cada capítulo te dice qué copiar
y dónde, para que el original quede intacto.

## Qué necesitas

- Node.js 20 o superior.
- Git.
- Claude Code (el capítulo 2 explica cómo instalarlo).

## Qué hay en cada carpeta

```
companion/
  cap01/
    repo-ejemplo/            proyecto para practicar el capítulo 1
    soluciones.md
    ENTREGABLE-cap01.md      plantilla del entregable
  cap02/
    diagnostico.sh / .ps1    script de diagnóstico (solo lee)
    soluciones.md
    ENTREGABLE-cap02.md
  cap03/
    repo-permisos/           proyecto con secretos falsos
    settings-ejemplo.json    reglas de referencia
    soluciones.md
    ENTREGABLE-cap03.md
    NO-APROBAR-A-CIEGAS.md   plantilla de la lista
  cap04/
    repo-reservas/           reservas-demo + comprobador de CLAUDE.md
    soluciones.md
    ENTREGABLE-cap04.md
  cap05/
    repo-reservas/           + comprobador de peticiones, plantillas
    soluciones.md
    ENTREGABLE-cap05.md
  cap06/
    repo-reservas/           + historial, laboratorio de Git
    soluciones.md
    ENTREGABLE-cap06.md
  cap07/
    repo-reservas/           + modelo, barra de estado, registro
    soluciones.md
    ENTREGABLE-cap07.md
  cap08/
    kit/                     archivos de partida de reservas-app
    proyecto-referencia/     estado esperado al terminar el cap. 8
    soluciones.md
    ENTREGABLE-cap08.md
  cap09/
    kit/                     comprobador de bucles + historial de ejemplo
    solucion/                bucle-1 a bucle-4: instantáneas completas
    soluciones.md
    ENTREGABLE-cap09.md
  cap10/
    kit/                     mutar, 21 mutaciones, pruebas de ejemplo malas
    solucion/                pruebas-1 y pruebas-2: instantáneas completas
    soluciones.md
    ENTREGABLE-cap10.md
  cap11/
    kit/                     comprobar-informe, plantillas, informes de ejemplo
    solucion/                revision-1: instantánea completa
    soluciones.md
    ENTREGABLE-cap11.md
  cap12/
    kit/                     resumen, comprobar-skills, skills de referencia
    solucion/                skills-1: instantánea completa
    soluciones.md
    ENTREGABLE-cap12.md
  cap13/
    kit/                     comprobar-refactor
    solucion/                refactor-1: instantánea completa
    soluciones.md
    ENTREGABLE-cap13.md
  cap14/
    kit/                     probar-zonas, launch.json, rf06-pablo (con el fallo)
    solucion/                depuracion-1: instantánea completa
    soluciones.md
    ENTREGABLE-cap14.md
  cap15/
    kit/                     .github/workflows/ci.yml
    solucion/                ci-1: instantánea completa
    soluciones.md
    ENTREGABLE-cap15.md
  registro-mediciones/       plantilla del registro de datos
```

En cada capítulo, `soluciones.md` tiene las soluciones de los
ejercicios y `ENTREGABLE-capNN.md` la plantilla del reto final.
Intenta los ejercicios antes de mirar las soluciones.

## Erratas y dudas

Si algo no funciona como dice el libro (una versión nueva de Claude
Code cambia un texto, una orden falla en tu sistema), abre una
*issue* en este repositorio con el capítulo, el paso y lo que ves.

## Licencia

El material de este repositorio se publica con licencia MIT (ver
`LICENSE`). El libro no forma parte del repositorio y conserva todos
sus derechos.
