# Solución de referencia del capítulo 10

Dos instantáneas **completas** del proyecto, a partir de
`cap09/solucion/bucle-4`:

    pruebas-1/   + mutar y pruebas de límites     # pass 41
                 (el fallo de las fechas en lista sigue ahí)
    pruebas-2/   + fallo arreglado y su vigilante # pass 45

Con `pruebas-1`, `npm run mutar` da 19 detectadas, 0 sobreviven y 2
no aplicables (las dos mutaciones que solo existen tras el arreglo).
Con `pruebas-2`, 21 detectadas.

El agente no es determinista: tu código será distinto. Compara el
**estado** (pruebas, supervivientes, tamaño del cambio).

`pruebas-2/` es el punto de partida de los capítulos 11 a 15 (el fallo de las fechas en lista ya está corregido).
