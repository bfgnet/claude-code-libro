// Laboratorio de Git: tres misiones con historial preparado.
// Uso: node scripts/laboratorio.js preparar | comprobar | reiniciar
// Crea repositorios de práctica dentro de ./laboratorio/ (nunca
// toca tu proyecto). Todo el contenido es de ejemplo.
import { execFileSync, spawnSync } from "node:child_process";
import {
  existsSync, mkdirSync, rmSync, writeFileSync, readFileSync,
} from "node:fs";
import { join, dirname, resolve } from "node:path";

const RAIZ = resolve("laboratorio");
const accion = process.argv[2];

const git = (dir, ...args) =>
  execFileSync("git", args, {
    cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"],
  }).trim();
const gitOk = (dir, ...args) => {
  try {
    return git(dir, ...args);
  } catch {
    return null;
  }
};

function escribir(dir, archivos) {
  for (const [ruta, texto] of Object.entries(archivos)) {
    const destino = join(dir, ruta);
    mkdirSync(dirname(destino), { recursive: true });
    writeFileSync(destino, texto);
  }
}
function guardar(dir, mensaje, archivos = {}) {
  escribir(dir, archivos);
  git(dir, "add", "-A");
  git(dir, "commit", "-q", "-m", mensaje);
}
function iniciar(nombre) {
  const dir = join(RAIZ, nombre);
  mkdirSync(dir, { recursive: true });
  git(dir, "init", "-q", "-b", "main");
  git(dir, "config", "user.name", "Laboratorio");
  git(dir, "config", "user.email", "lab@example.com");
  git(dir, "config", "core.autocrlf", "false");
  return dir;
}

const PKG = JSON.stringify({
  name: "laboratorio", version: "0.0.0", type: "module",
  scripts: { test: "node --test" },
}, null, 2) + "\n";

// ---------- Misión A: el bug está en el historial ----------
const PRECIO = (iva, extra = "") => `export const IVA = ${iva};


export function precioConIva(base) {
  return Math.round(base * (1 + IVA) * 100) / 100;
}
${extra}`;
const SIN_IVA = `

export function precioSinIva(total) {
  return Math.round((total / (1 + IVA)) * 100) / 100;
}
`;
const TEST_A = `import { test } from "node:test";
import assert from "node:assert/strict";
import { precioConIva } from "../src/precio.js";

test("100 euros con IVA son 121", () => {
  assert.equal(precioConIva(100), 121);
});
`;
function prepararA() {
  const dir = iniciar("a-bug-en-el-historial");
  guardar(dir, "Crea precioConIva con IVA del 21 %", {
    "package.json": PKG, "src/precio.js": PRECIO("0.21"),
    "test/precio.test.js": TEST_A,
  });
  guardar(dir, "Añade la prueba de un precio con decimales", {
    "test/precio.test.js": TEST_A + `
test("20 euros con IVA son 24,2", () => {
  assert.equal(precioConIva(20), 24.2);
});
`,
  });
  guardar(dir, "Documenta el uso de precioConIva", {
    "README.md": "# Precios\n\n`precioConIva(base)` devuelve el total.\n",
  });
  guardar(dir, "Ajusta el IVA al tipo reducido", {
    "src/precio.js": PRECIO("0.1"),
  });
  guardar(dir, "Añade precioSinIva", {
    "src/precio.js": PRECIO("0.1", SIN_IVA),
  });
  guardar(dir, "Mejora la redacción del README", {
    "README.md": "# Precios\n\n`precioConIva(base)` devuelve el total.\n"
      + "`precioSinIva(total)` hace la operación contraria.\n",
  });
}
function comprobarA(dir) {
  const fallos = [];
  const asuntos = git(dir, "log", "--format=%s").split("\n");
  const originales = [
    "Crea precioConIva con IVA del 21 %",
    "Añade la prueba de un precio con decimales",
    "Documenta el uso de precioConIva",
    "Ajusta el IVA al tipo reducido",
    "Añade precioSinIva",
    "Mejora la redacción del README",
  ];
  for (const o of originales) {
    if (!asuntos.includes(o)) {
      fallos.push(`se ha perdido el commit «${o}»: no reescribas el historial`);
    }
  }
  const cuerpo = git(dir, "log", "--format=%b");
  if (!cuerpo.includes("This reverts commit")) {
    fallos.push("no hay ningún commit creado con git revert");
  }
  if (asuntos.length !== 7) {
    fallos.push(`se esperan 7 commits (6 + el revert) y hay ${asuntos.length}`);
  }
  const t = spawnSync("node", ["--test"], { cwd: dir, encoding: "utf8" });
  if (t.status !== 0) {
    fallos.push("las pruebas siguen fallando");
  }
  if (git(dir, "status", "--porcelain") !== "") {
    fallos.push("hay cambios sin guardar");
  }
  return fallos;
}

// ---------- Misión B: una rama borrada ----------
function prepararB() {
  const dir = iniciar("b-rama-borrada");
  guardar(dir, "Crea la nota inicial", { "nota.txt": "inicio\n" });
  guardar(dir, "Añade la segunda línea", { "nota.txt": "inicio\nsegunda\n" });
  git(dir, "switch", "-q", "-c", "idea");
  guardar(dir, "Empieza la idea", { "idea.txt": "IDEA-PERDIDA paso 1\n" });
  guardar(dir, "Termina la idea", {
    "idea.txt": "IDEA-PERDIDA paso 1\nIDEA-PERDIDA paso 2\n",
  });
  git(dir, "switch", "-q", "main");
  git(dir, "branch", "-D", "idea");
}
function comprobarB(dir) {
  const fallos = [];
  const ramas = git(dir, "branch", "--format=%(refname:short)")
    .split("\n");
  if (!ramas.includes("recuperada")) {
    fallos.push("no existe la rama «recuperada»");
    return fallos;
  }
  const idea = gitOk(dir, "show", "recuperada:idea.txt");
  if (!idea || !idea.includes("paso 2")) {
    fallos.push("«recuperada» no contiene idea.txt completo (paso 2)");
  }
  const nMain = git(dir, "rev-list", "--count", "main");
  if (nMain !== "2") {
    fallos.push(`main debe tener 2 commits y tiene ${nMain}`);
  }
  return fallos;
}

// ---------- Misión C: trabajo sin guardar ----------
const APP = (linea) => `export function saludo() {
  return "${linea}";
}
`;
const MARCA = "TRABAJO-EN-CURSO";
function prepararC() {
  const dir = iniciar("c-cambios-sin-guardar");
  guardar(dir, "Crea saludo", { "src/app.js": APP("hola") });
  guardar(dir, "Añade un segundo archivo", { "src/otro.js": "export {};\n" });
  git(dir, "switch", "-q", "-c", "urgente");
  guardar(dir, "Corrige el saludo", { "src/app.js": APP("hola, mundo") });
  git(dir, "switch", "-q", "main");
  writeFileSync(join(dir, "src/app.js"),
    APP("hola") + `// ${MARCA}: sigo con esto\n`);
  writeFileSync(join(dir, "notas.txt"), `${MARCA}: apuntes sueltos\n`);
}
function comprobarC(dir) {
  const fallos = [];
  const actual = git(dir, "branch", "--show-current");
  if (actual !== "urgente") {
    fallos.push(`debes estar en «urgente» y estás en «${actual}»`);
  }
  const refs = git(dir, "for-each-ref", "--format=%(refname)",
    "refs/heads", "refs/stash").split("\n").filter(Boolean)
    .filter((r) => r !== "refs/heads/urgente");
  const enRef = (ref) => gitOk(dir, "grep", "-q", MARCA, ref) !== null;
  const enStashApp = refs.includes("refs/stash")
    && (gitOk(dir, "stash", "show", "-p", "stash@{0}") ?? "")
      .includes(MARCA);
  const enRama = refs.some((r) => r.startsWith("refs/heads/") && enRef(r));
  if (!enStashApp && !enRama) {
    fallos.push("el cambio de src/app.js no está guardado en ningún sitio");
  }
  const notasDisco = existsSync(join(dir, "notas.txt"));
  const notasStash = refs.includes("refs/stash")
    && (gitOk(dir, "ls-tree", "-r", "--name-only", "stash@{0}^3") ?? "")
      .includes("notas.txt");
  const notasRama = refs.some((r) =>
    r.startsWith("refs/heads/")
    && (gitOk(dir, "ls-tree", "-r", "--name-only", r) ?? "")
      .includes("notas.txt"));
  if (!notasDisco && !notasStash && !notasRama) {
    fallos.push("se ha perdido notas.txt (cuidado: git stash no guarda "
      + "los archivos sin seguimiento sin la opción -u)");
  }
  const app = readFileSync(join(dir, "src/app.js"), "utf8");
  if (app.includes(MARCA)) {
    fallos.push("en «urgente» no debe estar tu trabajo a medias");
  }
  return fallos;
}

const MISIONES = [
  ["a-bug-en-el-historial", prepararA, comprobarA,
    "Un commit rompió las pruebas. Deshazlo SIN reescribir historial."],
  ["b-rama-borrada", prepararB, comprobarB,
    "Se borró la rama «idea» con commits sin fusionar. Recupérala "
    + "en una rama llamada «recuperada»."],
  ["c-cambios-sin-guardar", prepararC, comprobarC,
    "Tienes trabajo a medias y debes pasar a «urgente». Guárdalo "
    + "sin perderlo y cambia de rama."],
];

if (accion === "preparar") {
  if (existsSync(RAIZ)) {
    console.log("Ya existe ./laboratorio. Usa «reiniciar» primero.");
    process.exit(1);
  }
  for (const [nombre, preparar, , texto] of MISIONES) {
    preparar();
    console.log(`laboratorio/${nombre}\n   Misión: ${texto}\n`);
  }
} else if (accion === "comprobar") {
  let total = 0;
  for (const [nombre, , comprobar, texto] of MISIONES) {
    const dir = join(RAIZ, nombre);
    if (!existsSync(dir)) {
      console.log(`[XX] ${nombre}: no existe (npm run lab -- preparar)`);
      total++;
      continue;
    }
    const fallos = comprobar(dir);
    if (fallos.length) {
      total++;
      console.log(`[XX] ${nombre}\n     ${texto}`);
      fallos.forEach((f) => console.log(`     - ${f}`));
    } else {
      console.log(`[OK] ${nombre}`);
    }
  }
  process.exit(total ? 1 : 0);
} else if (accion === "reiniciar") {
  rmSync(RAIZ, { recursive: true, force: true });
  console.log("Laboratorio borrado. Usa «preparar» para crearlo de nuevo.");
} else {
  console.log("Uso: node scripts/laboratorio.js preparar|comprobar|reiniciar");
  process.exit(2);
}
