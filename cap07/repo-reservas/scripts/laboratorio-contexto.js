// Laboratorio del capítulo 7: un registro de servidor inventado.
// Uso: node scripts/laboratorio-contexto.js generar | filtrar | borrar
// Los datos son falsos y siempre los mismos (no hay azar).
import { existsSync, mkdirSync, readFileSync, rmSync, statSync,
  writeFileSync } from "node:fs";

const CARPETA = "laboratorio";
const ARCHIVO = `${CARPETA}/servidor.log`;
const LINEAS = 1500;
const ESPECIALES = new Map([
  [212, "ERROR reservas  sala=B2 solape con la reserva r-0198"],
  [777, "ERROR validacion  horas=4 supera MAX_HORAS (3)"],
  [1204, "FATAL almacen  no se pudo escribir la copia de seguridad"],
]);
const ACCIONES = ["crear", "cancelar", "listar", "consultar"];

function linea(i) {
  const seg = 36000 + i * 7;
  const hh = String(Math.floor(seg / 3600) % 24).padStart(2, "0");
  const mm = String(Math.floor(seg / 60) % 60).padStart(2, "0");
  const ss = String(seg % 60).padStart(2, "0");
  const hora = `2026-03-14T${hh}:${mm}:${ss}Z`;
  if (ESPECIALES.has(i)) {
    return `${hora} ${ESPECIALES.get(i)}`;
  }
  const sala = `B${(i * 7) % 9 + 1}`;
  const usuario = `u${String((i * 37) % 900 + 100)}`;
  const accion = ACCIONES[i % ACCIONES.length];
  return `${hora} INFO  reservas  sala=${sala} usuario=${usuario} `
    + `accion=${accion} resultado=ok duracion_ms=${(i * 13) % 90 + 5}`;
}

const orden = process.argv[2];
if (orden === "generar") {
  mkdirSync(CARPETA, { recursive: true });
  const texto = Array.from({ length: LINEAS }, (_, i) => linea(i + 1))
    .join("\n") + "\n";
  writeFileSync(ARCHIVO, texto);
  const kb = Math.round(statSync(ARCHIVO).size / 1024);
  console.log(`Creado ${ARCHIVO}: ${LINEAS} líneas, ${kb} KB.`);
  console.log("Contiene 2 líneas ERROR y 1 FATAL. Datos inventados.");
} else if (orden === "filtrar") {
  if (!existsSync(ARCHIVO)) {
    console.log(`No existe ${ARCHIVO}. Ejecuta antes: generar`);
    process.exit(1);
  }
  const malas = readFileSync(ARCHIVO, "utf8").split("\n")
    .filter((l) => /\b(ERROR|FATAL)\b/.test(l));
  console.log(malas.join("\n"));
  console.log(`(${malas.length} líneas de ${LINEAS})`);
} else if (orden === "borrar") {
  rmSync(CARPETA, { recursive: true, force: true });
  console.log(`Borrada la carpeta ${CARPETA}/`);
} else {
  console.log("Uso: node scripts/laboratorio-contexto.js "
    + "generar | filtrar | borrar");
  process.exit(2);
}
