$ErrorActionPreference = "Stop"
Set-Location -LiteralPath $PSScriptRoot

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Host "Node.js is not installed or not added to PATH."
  Write-Host "Please install Node.js, then run OPEN_APP.bat again."
  Read-Host "Press Enter to close"
  exit 1
}

Start-Process "http://localhost:5173"
node server.mjs
