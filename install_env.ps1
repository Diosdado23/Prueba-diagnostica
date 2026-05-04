# Script de instalación para entorno de desarrollo (Windows)
Write-Host "Instalando entorno para Prueba Diagnóstica UNEG..." -ForegroundColor Cyan

# Instalar Chocolatey (Gestor de paquetes) si no existe
if (!(Get-Command choco -ErrorAction SilentlyContinue)) {
    Set-ExecutionPolicy Bypass -Scope Process -Force
    [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072
    iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))
}

# Instalar Node.js y VS Code
choco install nodejs -y
choco install vscode -y

Write-Host "Instalación completada. Reinicie la terminal." -ForegroundColor Green