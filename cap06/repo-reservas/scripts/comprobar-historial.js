// Revisa el historial de Git desde la etiqueta "inicio".
// Uso: node scripts/comprobar-historial.js [etiqueta-de-inicio]
// Mide lo mecánico; no sabe si tus commits tienen sentido.
import { execFileSync, spawnSync } from "node:child_process";

const inicio = process.argv[2] ?? "inicio";
const MAX_ARCHIVOS = 5;
const MAX_LINEAS = 150;
const MAX_ASUNTO = 72;
const VAGO = /^(wip|fix|cambios?|update|arreglos?|varios|misc|\.+)\b/i;

const resultados = [];
const marca = (m, t) => resultados.push([m, t]);
const git = (...args) =>
  execFileSync("git", args, { encoding: "utf8" }).trim();

function terminar() {
  for (const [m, t] of resultados) {
    console.log(`[${m}] ${t}`);
  }
  const xx = resultados.filter(([m]) => m === "XX").length;
  const av = resultados.filter(([m]) => m === "!!").length;
  console.log(`\nFallos: ${xx} · Avisos: ${av}`);
  console.log("Esto NO comprueba que tus commits tengan sentido.");
  process.exit(xx ? 1 : 0);
}

try {
  git("rev-parse", "--git-dir");
} catch {
  console.log("[XX] Esto no es un repositorio de Git");
  process.exit(2);
}
try {
  git("rev-parse", "--verify", `${inicio}^{commit}`);
} catch {
  console.log(`[XX] No existe la etiqueta «${inicio}».`);
  console.log("     Créala en tu primer commit: git tag inicio <commit>");
  process.exit(2);
}

const SEP = "\x1f";
const FIN = "\x1e";
const bruto = git(
  "log", "--no-merges", `--format=%h${SEP}%s${SEP}%b${FIN}`,
  `${inicio}..HEAD`,
);
const commits = bruto.split(FIN).map((c) => c.trim()).filter(Boolean)
  .map((c) => {
    const [hash, asunto, cuerpo] = c.split(SEP);
    return { hash, asunto, cuerpo: cuerpo ?? "" };
  });

if (commits.length >= 5) {
  marca("OK", `${commits.length} commits desde «${inicio}»`);
} else {
  marca("XX", `${commits.length} commits desde «${inicio}»: mínimo 5`);
}

let grandes = 0;
let vagos = 0;
let largos = 0;
for (const c of commits) {
  const stat = git("show", "--numstat", "--format=", c.hash);
  let archivos = 0;
  let lineas = 0;
  for (const fila of stat.split("\n").filter(Boolean)) {
    const [a, b] = fila.split("\t");
    archivos++;
    lineas += (Number(a) || 0) + (Number(b) || 0);
  }
  if (archivos > MAX_ARCHIVOS || lineas > MAX_LINEAS) {
    marca("!!", `${c.hash} es grande (${archivos} archivos, ${lineas} líneas)`);
    grandes++;
  }
  if (VAGO.test(c.asunto)) {
    marca("!!", `${c.hash} mensaje vago: «${c.asunto}»`);
    vagos++;
  }
  if (c.asunto.length > MAX_ASUNTO) {
    marca("!!", `${c.hash} asunto de ${c.asunto.length} caracteres`);
    largos++;
  }
}
if (!grandes) {
  marca("OK", `commits pequeños (máx. ${MAX_ARCHIVOS} archivos)`);
}
if (!vagos && !largos) {
  marca("OK", "mensajes con asunto claro y corto");
}

if (commits.some((c) => c.cuerpo.includes("This reverts commit"))) {
  marca("OK", "hay un cambio revertido con git revert");
} else {
  marca("XX", "no hay ningún commit creado con git revert");
}

const fusiones = git("log", "--merges", "--format=%h", `${inicio}..HEAD`);
if (fusiones) {
  marca("OK", "hay una rama integrada con un merge");
} else {
  marca("XX", "no hay ningún merge: usa git merge --no-ff");
}

if (git("status", "--porcelain") === "") {
  marca("OK", "el árbol de trabajo está limpio");
} else {
  marca("XX", "hay cambios sin guardar (git status)");
}

const nombres = git("log", "--all", "--name-only", "--format=");
const secreto = nombres.split("\n").find((n) =>
  /(^|\/)\.env(\.|$)|(^|\/)secrets\//.test(n));
if (secreto) {
  marca("XX", `se ha guardado en el historial «${secreto}»`);
} else {
  marca("OK", "no hay archivos de secretos en el historial");
}

const pruebas = spawnSync("node", ["--test"], { encoding: "utf8" });
if (pruebas.status === 0) {
  marca("OK", "las pruebas pasan");
} else {
  marca("XX", "las pruebas fallan (npm test)");
}
terminar();
