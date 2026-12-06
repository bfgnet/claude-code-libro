# Solución de referencia del capítulo 9

Cuatro instantáneas **completas** del proyecto, cada una la copia de
la anterior más los cambios de su bucle:

    bucle-1/   RF-01                    # pass 4  · # todo 4
    bucle-2/   RF-02 y RF-03            # pass 14 · # todo 3
    bucle-3/   RF-04 y RF-05            # pass 24 · # todo 0
    bucle-4/   servidor y página        # pass 31 · # todo 0

Para comparar tu bucle con el de referencia:

    diff -ru ../bucle-1 .        (macOS y Linux)

El agente no es determinista: tu código será distinto. Compara el
**estado** (pruebas, requisitos, tamaño del cambio), no las líneas.

`bucle-4/` es el punto de partida del capítulo 10 (los capítulos 11 a
15 parten de `cap10/solucion/pruebas-2/`). Para
ejecutarla: `cd bucle-4`, `npm test` y `npm start`.
