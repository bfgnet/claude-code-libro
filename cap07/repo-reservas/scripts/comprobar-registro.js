// Revisa tu registro de sesión y tu regla de contexto.
// Uso: node scripts/comprobar-registro.js [registro.csv] [regla.md]
// Con «-» en lugar de la regla solo se revisa el registro; con «-»
// en lugar del registro, solo la regla.
// Por defecto: docs/registro-sesion.csv y docs/regla-contexto.md
// Solo caza lo que se puede medir: no sabe si tus números son ciertos.
import { existsSync, readFileSync } from "node:fs";

const rutaRegistro = process.argv[2] ?? "docs/registro-sesion.csv";
const rutaRegla = process.argv[3] ?? "docs/regla-contexto.md";
const COLUMNAS = ["paso", "caso", "accion", "contexto_tokens",
  "contexto_pct", "coste_usd", "decision"];
const DECISIONES = ["seguir", "compactar", "limpiar", "traspaso",
  "nueva-sesion"];
const REDUCEN = ["compactar", "limpiar", "traspaso", "nueva-sesion"];
const CASOS_OBLIGATORIOS = ["base", "A-entero", "B-filtrado"];
const VAGAS = ["a veces", "cuando haga falta", "cuando sea necesario",
  "si es necesario", "cuando convenga", "de vez en cuando",
  "cuando me parezca", "cuando lo vea", "pronto"];
const MIN_FILAS = 8;

const resultados = [];
const ok = (m) => resultados.push(["OK", m]);
const aviso = (m) => resultados.push(["!!", m]);
const fallo = (m) => resultados.push(["XX", m]);

function tokens(s) {
  const m = s.trim().match(/^(\d+(?:\.\d+)?)(k|M)?$/);
  if (!m) {
    return null;
  }
  return Number(m[1]) * (m[2] === "k" ? 1e3 : m[2] === "M" ? 1e6 : 1);
}

// ---- Regla ----
let umbralCompactar = 70; // valor de partida si no hay regla
if (rutaRegla === "-") {
  // sin regla: solo se revisa el registro (umbral de partida: 70 %)
} else if (!existsSync(rutaRegla)) {
  fallo(`no existe ${rutaRegla}`);
} else {
  const texto = readFileSync(rutaRegla, "utf8");
  const clave = (k) => texto.match(new RegExp(`^${k}:[ \\t]*(.*)$`, "m"));
  const num = {};
  let bien = true;
  for (const k of ["umbral_aviso_pct", "umbral_compactar_pct"]) {
    const m = clave(k);
    const n = m ? Number(m[1].trim()) : NaN;
    if (!Number.isInteger(n) || n < 1 || n > 99) {
      fallo(`${k}: debe ser un número entero entre 1 y 99`);
      bien = false;
    }
    num[k] = n;
  }
  if (bien && num.umbral_aviso_pct >= num.umbral_compactar_pct) {
    fallo("el umbral de aviso debe ser menor que el de compactar");
    bien = false;
  }
  if (bien) {
    umbralCompactar = num.umbral_compactar_pct;
    if (umbralCompactar < 30 || umbralCompactar > 90) {
      aviso(`compactar al ${umbralCompactar} %: muy ${
        umbralCompactar < 30 ? "pronto" : "tarde"} (criterio del libro)`);
    } else {
      ok(`umbrales: aviso ${num.umbral_aviso_pct} %, `
        + `compactar ${umbralCompactar} %`);
    }
  }
  for (const k of ["limpio_cuando", "traspaso_cuando",
    "sesion_nueva_si"]) {
    const m = clave(k);
    const valor = m ? m[1].trim() : "";
    const letras = valor.replace(/[_.\s-]/g, "").length;
    if (letras < 5) {
      fallo(`${k}: está vacío o sin rellenar`);
    } else if (VAGAS.some((v) => valor.toLowerCase().includes(v))) {
      aviso(`${k}: frase vaga, escribe una condición comprobable`);
    } else if (letras < 15) {
      fallo(`${k}: demasiado corta para ser una condición`);
    } else {
      ok(`${k}: escrita`);
    }
  }
}

// ---- Registro ----
if (rutaRegistro === "-") {
  // sin registro: solo se revisa la regla
} else if (!existsSync(rutaRegistro)) {
  fallo(`no existe ${rutaRegistro}`);
} else {
  const lineas = readFileSync(rutaRegistro, "utf8").split(/\r?\n/)
    .filter((l) => l.trim() !== "");
  if (lineas[0]?.trim() !== COLUMNAS.join(",")) {
    fallo(`la cabecera debe ser: ${COLUMNAS.join(",")}`);
  } else {
    const filas = [];
    let bien = true;
    lineas.slice(1).forEach((l, i) => {
      const c = l.split(",").map((x) => x.trim());
      const n = i + 1;
      if (c.length !== COLUMNAS.length) {
        fallo(`fila ${n}: ${c.length} columnas (¿una coma en accion?)`);
        bien = false;
        return;
      }
      const [, caso, , tk, pct, coste, decision] = c;
      const t = tokens(tk);
      const p = Number(pct);
      if (t === null) {
        fallo(`fila ${n}: contexto_tokens «${tk}» no es un número`);
        bien = false;
      }
      if (pct === "" || !Number.isFinite(p) || p < 0 || p > 100) {
        fallo(`fila ${n}: contexto_pct «${pct}» fuera de 0 a 100`);
        bien = false;
      }
      if (coste !== "-" && !(Number(coste) >= 0)) {
        fallo(`fila ${n}: coste_usd «${coste}» (número o -)`);
        bien = false;
      }
      if (!DECISIONES.includes(decision)) {
        fallo(`fila ${n}: decision «${decision}» no vale `
          + `(${DECISIONES.join(", ")})`);
        bien = false;
      }
      filas.push({ n, caso, t, p, decision });
    });
    if (filas.length < MIN_FILAS) {
      fallo(`${filas.length} filas: se piden al menos ${MIN_FILAS}`);
      bien = false;
    }
    const casos = filas.map((f) => f.caso);
    for (const k of CASOS_OBLIGATORIOS) {
      if (!casos.includes(k)) {
        fallo(`falta una fila con caso «${k}»`);
        bien = false;
      }
    }
    if (!filas.some((f) => f.decision === "compactar")) {
      fallo("ninguna fila con decision «compactar»");
      bien = false;
    }
    if (!filas.some((f) => ["limpiar", "traspaso", "nueva-sesion"]
      .includes(f.decision))) {
      fallo("ninguna fila con limpiar, traspaso o nueva-sesion");
      bien = false;
    }
    const a = filas.find((f) => f.caso === "A-entero");
    const b = filas.find((f) => f.caso === "B-filtrado");
    if (a?.t != null && b?.t != null && a.t <= b.t) {
      aviso("A-entero no ocupa más que B-filtrado: ¿invertidos, o "
        + "el agente ya filtró por su cuenta? Anótalo en la entrega");
    }
    for (let i = 0; i < filas.length - 1; i++) {
      const f = filas[i];
      const g = filas[i + 1];
      if (REDUCEN.includes(f.decision) && f.t != null && g.t != null
        && g.t >= f.t) {
        fallo(`filas ${f.n}-${g.n}: tras «${f.decision}» el contexto `
          + "no bajó");
        bien = false;
      }
      if (f.decision === "seguir" && f.p >= umbralCompactar) {
        aviso(`fila ${f.n}: seguiste al ${f.p} %, por encima de tu `
          + `umbral (${umbralCompactar} %)`);
      }
    }
    const ventanas = filas.filter((f) => f.t > 0 && f.p >= 5 && f.p <= 100)
      .map((f) => ({ n: f.n, v: f.t / (f.p / 100) }));
    if (ventanas.length > 1) {
      const mayor = Math.max(...ventanas.map((x) => x.v));
      for (const x of ventanas) {
        if (mayor / x.v > 1.5) {
          aviso(`fila ${x.n}: tokens y % no cuadran con el resto `
            + "(¿otra ventana, o un número mal copiado?)");
        }
      }
    }
    if (bien) {
      ok(`${filas.length} filas válidas y con los casos pedidos`);
    }
  }
}

for (const [marca, msg] of resultados) {
  console.log(`[${marca}] ${msg}`);
}
const malos = resultados.filter(([m]) => m === "XX").length;
const avisos = resultados.filter(([m]) => m === "!!").length;
console.log(`\nFallos: ${malos} · Avisos: ${avisos}`);
console.log("Esto NO comprueba que tus mediciones sean ciertas.");
process.exit(malos ? 1 : 0);
