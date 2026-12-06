// Revisa un archivo de petición con comprobaciones mecánicas.
// Uso: node scripts/comprobar-peticion.js <ruta>
// No sabe si la petición es buena: solo caza lo que se puede medir.
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const ruta = process.argv[2];
if (!ruta) {
  console.log("Uso: npm run peticion -- docs/peticiones/x.md");
  process.exit(2);
}
if (!existsSync(ruta)) {
  console.log(`[XX] No existe ${ruta}`);
  process.exit(2);
}

const REQUERIDAS = [
  ["objetivo", "Objetivo"],
  ["contexto", "Contexto"],
  ["restricciones", "Restricciones"],
  ["criterio de aceptacion", "Criterio de aceptación"],
  ["fuera de alcance", "Fuera de alcance"],
];
const VAGAS =
  /\b(bien|mejor|mejorar|rápido|rápida|fácil|correctamente|adecuadamente|optimiza\w*)\b/i;

const resultados = [];
const marca = (m, t) => resultados.push([m, t]);

function buscarRaiz(carpeta) {
  let dir = carpeta;
  while (!existsSync(resolve(dir, "package.json"))) {
    const padre = dirname(dir);
    if (padre === dir) {
      return carpeta;
    }
    dir = padre;
  }
  return dir;
}
const base = buscarRaiz(dirname(resolve(ruta)));
let scripts = {};
if (existsSync(resolve(base, "package.json"))) {
  const pkg = readFileSync(resolve(base, "package.json"), "utf8");
  scripts = JSON.parse(pkg).scripts ?? {};
}

const normal = (s) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .trim();

const lineas = readFileSync(ruta, "utf8").split(/\r?\n/);
const secciones = {};
let actual = null;
lineas.forEach((texto, i) => {
  const m = texto.match(/^##\s+(.+)$/);
  if (m) {
    actual = normal(m[1]);
    secciones[actual] = { desde: i + 1, lineas: [] };
  } else if (actual) {
    secciones[actual].lineas.push([i + 1, texto]);
  }
});

for (const [clave, nombre] of REQUERIDAS) {
  if (!(clave in secciones)) {
    marca("XX", `falta la sección «${nombre}»`);
  }
}
const items = (clave) =>
  (secciones[clave]?.lineas ?? []).filter(([, t]) => /^\s*[-*]\s+\S/.test(t));

const criterios = items("criterio de aceptacion");
if ("criterio de aceptacion" in secciones) {
  if (criterios.length < 2) {
    marca("XX", `${criterios.length} criterio(s): se piden al menos 2`);
  }
  if (!criterios.some(([, t]) => /`[^`]*(npm|node)[^`]*`/.test(t))) {
    marca("!!", "ningún criterio incluye un comando que lo compruebe");
  }
}
if ("restricciones" in secciones && !items("restricciones").length) {
  marca("XX", "la sección «Restricciones» está vacía");
}

let fallos = 0;
lineas.forEach((texto, i) => {
  const num = i + 1;
  if (/<[^>]+>|_{3,}/.test(texto)) {
    marca("XX", `línea ${num}: queda un hueco sin rellenar`);
  }
  if (VAGAS.test(texto) && !texto.startsWith("#")) {
    marca("!!", `línea ${num}: palabra vaga («${texto.match(VAGAS)[1]}»)`);
  }
  for (const m of texto.matchAll(/`([^`]+)`/g)) {
    const t = m[1].trim();
    const run = t.match(/^npm run ([\w:-]+)/);
    const corto = t.match(/^npm (test|start)\b/);
    if (run || corto) {
      const nombre = run ? run[1] : corto[1];
      if (!(nombre in scripts)) {
        marca("XX", `línea ${num}: «${t}» no existe en package.json`);
        fallos++;
      }
      continue;
    }
    const esRuta = /^[\w./-]+$/.test(t)
      && (t.includes("/") || /\.\w{1,4}$/.test(t))
      && !t.startsWith("http");
    if (esRuta && !existsSync(resolve(base, t))) {
      marca("XX", `línea ${num}: la ruta «${t}» no existe`);
      fallos++;
    }
  }
});
if (!fallos) {
  marca("OK", "rutas y comandos citados existen");
}

const hayXX = resultados.some(([m]) => m === "XX");
const hayAv = resultados.some(([m]) => m === "!!");
if (!hayXX && !hayAv) {
  marca("OK", "estructura y criterios correctos");
}
for (const [m, t] of resultados) {
  console.log(`[${m}] ${t}`);
}
const nXX = resultados.filter(([m]) => m === "XX").length;
const nAv = resultados.filter(([m]) => m === "!!").length;
console.log(`\nFallos: ${nXX} · Avisos: ${nAv}`);
console.log("Esto NO comprueba que la petición sea buena.");
process.exit(nXX ? 1 : 0);
