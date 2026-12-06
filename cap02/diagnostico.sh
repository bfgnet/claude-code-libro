#!/usr/bin/env bash
# Diagnóstico de Claude Code para macOS, Linux y WSL.
# Solo LEE información. No instala ni modifica nada.
# No muestra el valor de ninguna clave.

echo "== Diagnóstico de Claude Code =="
echo "Fecha:   $(date '+%Y-%m-%d %H:%M')"
echo "Sistema: $(uname -s) $(uname -m)"
echo "Shell:   ${SHELL:-desconocido}"
echo "Carpeta: $(pwd)"
echo

echo "1. ¿ESTÁ?"
if command -v claude >/dev/null 2>&1; then
  echo "   [OK] claude está en: $(command -v claude)"
  echo "   Versión: $(claude --version 2>&1 | head -n 1)"
else
  echo "   [XX] claude no está en el PATH de esta terminal"
  echo "   Carpeta habitual: $HOME/.local/bin"
  if [ -x "$HOME/.local/bin/claude" ]; then
    echo "   El archivo existe: falta añadir la carpeta al PATH"
  else
    echo "   El archivo no existe: la instalación no terminó"
  fi
fi
echo

echo "2. ¿SOY YO?"
echo "   Para saberlo, ejecuta /status dentro de claude."
if [ -n "${ANTHROPIC_API_KEY:-}" ]; then
  echo "   [AVISO] ANTHROPIC_API_KEY está definida (no se muestra)."
  echo "   Puede tener prioridad sobre tu suscripción."
else
  echo "   [OK] ANTHROPIC_API_KEY no está definida"
fi
echo

echo "3. ¿DÓNDE ESTOY?"
echo "   Carpeta actual: $(pwd)"
if [ "$(pwd)" = "$HOME" ]; then
  echo "   [AVISO] Estás en tu carpeta de usuario."
  echo "   Entra en la carpeta del proyecto antes de lanzar claude."
else
  echo "   [OK] No es tu carpeta de usuario"
fi
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "   [OK] Es un repositorio Git"
else
  echo "   [AVISO] No es un repositorio Git"
fi
echo

echo "Otras herramientas"
for cmd in git node npm; do
  if command -v "$cmd" >/dev/null 2>&1; then
    echo "   $cmd: $("$cmd" --version 2>&1 | head -n 1)"
  else
    echo "   $cmd: no instalado"
  fi
done
