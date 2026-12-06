# Diagnóstico de Claude Code para Windows (PowerShell).
# Solo LEE información. No instala ni modifica nada.
# No muestra el valor de ninguna clave.
#
# Para ejecutarlo sin cambiar tu política de scripts:
#   powershell -NoProfile -ExecutionPolicy Bypass `
#     -File .\diagnostico.ps1

Write-Host "== Diagnóstico de Claude Code =="
Write-Host ("Fecha:   " + (Get-Date -Format "yyyy-MM-dd HH:mm"))
Write-Host ("Sistema: " + [System.Environment]::OSVersion.VersionString)
Write-Host ("Carpeta: " + (Get-Location).Path)
Write-Host ""

Write-Host "1. ¿ESTÁ?"
$claude = Get-Command claude -ErrorAction SilentlyContinue
if ($claude) {
  Write-Host ("   [OK] claude está en: " + $claude.Source)
  Write-Host ("   Versión: " + (claude --version 2>&1 | Select-Object -First 1))
} else {
  Write-Host "   [XX] claude no está en el PATH de esta terminal"
  $ruta = Join-Path $env:USERPROFILE ".local\bin\claude.exe"
  Write-Host ("   Carpeta habitual: " + (Split-Path $ruta))
  if (Test-Path $ruta) {
    Write-Host "   El archivo existe: falta añadir la carpeta al PATH"
  } else {
    Write-Host "   El archivo no existe: la instalación no terminó"
  }
}
Write-Host ""

Write-Host "2. ¿SOY YO?"
Write-Host "   Para saberlo, ejecuta /status dentro de claude."
if ($env:ANTHROPIC_API_KEY) {
  Write-Host "   [AVISO] ANTHROPIC_API_KEY está definida (no se muestra)."
  Write-Host "   Puede tener prioridad sobre tu suscripción."
} else {
  Write-Host "   [OK] ANTHROPIC_API_KEY no está definida"
}
Write-Host ""

Write-Host "3. ¿DÓNDE ESTOY?"
$aqui = (Get-Location).Path
Write-Host ("   Carpeta actual: " + $aqui)
if ($aqui -eq $env:USERPROFILE) {
  Write-Host "   [AVISO] Estás en tu carpeta de usuario."
  Write-Host "   Entra en la carpeta del proyecto antes de lanzar claude."
} else {
  Write-Host "   [OK] No es tu carpeta de usuario"
}
git rev-parse --is-inside-work-tree 2>$null | Out-Null
if ($LASTEXITCODE -eq 0) {
  Write-Host "   [OK] Es un repositorio Git"
} else {
  Write-Host "   [AVISO] No es un repositorio Git"
}
Write-Host ""

Write-Host "Otras herramientas"
foreach ($cmd in "git", "node", "npm") {
  if (Get-Command $cmd -ErrorAction SilentlyContinue) {
    Write-Host ("   " + $cmd + ": " + (& $cmd --version 2>&1 | Select-Object -First 1))
  } else {
    Write-Host ("   " + $cmd + ": no instalado")
  }
}
