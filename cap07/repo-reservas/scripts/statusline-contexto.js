#!/usr/bin/env node
// Barra de estado para Claude Code: modelo, contexto, coste, tiempo.
// Claude Code le pasa un JSON por la entrada estándar (stdin).
// Los colores usan tu regla: docs/regla-contexto.md (si existe).
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

let texto = "";
process.stdin.on("data", (c) => (texto += c));
process.stdin.on("end", () => {
  try {
    console.log(linea(JSON.parse(texto)));
  } catch {
    console.log("[barra de estado: entrada no válida]");
  }
});

function formato(n) {
  if (!Number.isFinite(n)) {
    return "?";
  }
  if (n >= 1e6) {
    return `${(n / 1e6).toFixed(1).replace(/\.0$/, "")}M`;
  }
  return n >= 1000 ? `${Math.round(n / 1000)}k` : String(n);
}

function umbrales(carpeta) {
  const res = { aviso: 50, compactar: 70 }; // valores de partida
  try {
    const ruta = join(carpeta, "docs", "regla-contexto.md");
    if (existsSync(ruta)) {
      const t = readFileSync(ruta, "utf8");
      const a = t.match(/^umbral_aviso_pct:\s*(\d+)/m);
      const c = t.match(/^umbral_compactar_pct:\s*(\d+)/m);
      res.aviso = a ? Number(a[1]) : res.aviso;
      res.compactar = c ? Number(c[1]) : res.compactar;
    }
  } catch {
    // sin regla legible: se quedan los valores de partida
  }
  return res;
}

function linea(d) {
  const modelo = d.model?.display_name ?? "?";
  const cw = d.context_window ?? {};
  if (cw.used_percentage == null) {
    return `[${modelo}] sin datos de contexto todavía`;
  }
  // Desde Claude Code 2.1.336, used_percentage se mide contra la
  // ventana de compactación automática (400k por defecto en los
  // modelos de 1M), no contra context_window_size.
  const pct = Math.round(cw.used_percentage);
  const u = umbrales(d.workspace?.current_dir ?? d.cwd ?? ".");
  const lleno = Math.min(10, Math.floor(pct / 10));
  const barra = "▓".repeat(lleno) + "░".repeat(10 - lleno);
  const color = pct >= u.compactar ? "31" : pct >= u.aviso ? "33" : "32";
  const pinta = (s) => (process.env.NO_COLOR ? s : `\x1b[${color}m${s}\x1b[0m`);
  const coste = d.cost?.total_cost_usd;
  const min = Math.floor((d.cost?.total_duration_ms ?? 0) / 60000);
  return [
    `[${modelo}] ${pinta(`${barra} ${pct}%`)}`,
    `${formato(cw.total_input_tokens)}/${formato(cw.context_window_size)}`,
    coste == null ? "" : `~$${coste.toFixed(2)}`,
    `${min}m`,
  ].filter(Boolean).join(" · ");
}
