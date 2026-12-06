// Modelo simplificado: cuántos tokens se releen al seguir una sesión.
// Uso: node scripts/modelo-contexto.js [--tareas 3] [--turnos 10]
//        [--tokens-turno 3000] [--base 12000] [--resumen 5000]
//        [--compactar-en 60000]
// MODELO, NO MEDICIÓN: ignora la caché (que abarata la relectura,
// no la elimina) y no sabe cuánto ocupa tu sesión de verdad.
const valores = {
  tareas: 3, turnos: 10, "tokens-turno": 3000,
  base: 12000, resumen: 5000, "compactar-en": 60000,
};

const args = process.argv.slice(2);
for (let i = 0; i < args.length; i += 2) {
  const clave = args[i]?.replace(/^--/, "");
  const n = Number(args[i + 1]);
  if (!(clave in valores) || !Number.isInteger(n) || n < 1) {
    console.error(`Argumento no válido: ${args[i]} ${args[i + 1]}`);
    console.error(`Claves: ${Object.keys(valores).join(", ")}`);
    process.exit(2);
  }
  valores[clave] = n;
}
const v = valores;

function simular({ limpiar, compactar }) {
  let ctx = v.base;
  let leidos = 0;
  let compactaciones = 0;
  for (let t = 0; t < v.tareas; t++) {
    if (limpiar && t > 0) {
      ctx = v.base;
    }
    for (let i = 0; i < v.turnos; i++) {
      ctx += v["tokens-turno"];
      leidos += ctx;
      if (compactar && ctx >= v["compactar-en"]) {
        leidos += ctx; // resumir también lee todo el contexto
        ctx = v.base + v.resumen;
        compactaciones++;
      }
    }
  }
  return { leidos, ctx, compactaciones };
}

const miles = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const turnos = v.tareas * v.turnos;
const filas = [
  ["1 Sesión única", simular({})],
  ["2 /clear entre tareas", simular({ limpiar: true })],
  [`3 Compactar a ${miles(v["compactar-en"])}`,
    simular({ compactar: true })],
];

console.log("MODELO (no es una medición)");
console.log(`base=${v.base} tokens-turno=${v["tokens-turno"]} `
  + `tareas=${v.tareas} turnos/tarea=${v.turnos}\n`);
console.log("Escenario".padEnd(26) + "Turnos".padStart(7)
  + "Leídos".padStart(13) + "Final".padStart(10));
for (const [nombre, r] of filas) {
  console.log(nombre.padEnd(26) + String(turnos).padStart(7)
    + miles(r.leidos).padStart(13) + miles(r.ctx).padStart(10));
}
const razon = (filas[0][1].leidos / filas[1][1].leidos)
  .toFixed(1).replace(".", ",");
console.log(`\nLa sesión única lee ${razon} veces lo que /clear.`);
console.log(`Compactaciones en el escenario 3: ${filas[2][1].compactaciones}`);
