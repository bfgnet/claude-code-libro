# Kit del capítulo 9

Solo dos archivos. Se copian a tu `reservas-app` (la del capítulo 8,
con el tag `v1-cap08`):

    scripts/comprobar-bucles.js      el comprobador de bucles
    plantilla/historial-malo.json    historial inventado (ejercicio 4)

Después añade a `package.json`:

    "bucles": "node scripts/comprobar-bucles.js"

Uso:

    npm run bucles                          # cuenta desde inicio-bucles
    npm run bucles -- --final               # exige los 5 requisitos
    npm run bucles -- --desde v1-cap08      # otro punto de salida
    npm run bucles -- --json plantilla/historial-malo.json

El comprobador importa `scripts/lib/requisitos.js`, que ya está en
tu proyecto desde el capítulo 8. Mide el proceso (tamaño de los
commits, pruebas, dependencias, HTTP en el dominio); **no comprueba
que el código sea correcto**. Los límites de tamaño son criterio de
este libro. No hay dependencias. Requiere Node 20 o superior y Git.
