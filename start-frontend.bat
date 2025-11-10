@echo off
echo ========================================
echo     TALLER MECANICO - FRONTEND
echo ========================================
echo.

:: Verificar Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js no está instalado o no está en el PATH
    echo Instala Node.js 18 o superior
    pause
    exit /b 1
)

echo Node.js encontrado: 
node --version

:: Verificar npm
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: npm no está disponible
    pause
    exit /b 1
)

echo npm encontrado:
npm --version

echo.
echo Navegando al directorio del frontend...
cd /d "%~dp0frontend-taller-mecanico"

echo.
echo Instalando dependencias...
call npm install

if %errorlevel% neq 0 (
    echo ERROR: Falló la instalación de dependencias
    pause
    exit /b 1
)

echo.
echo ========================================
echo      INICIANDO FRONTEND...
echo ========================================
echo.
echo La aplicación estará disponible en:
echo   - Frontend: http://localhost:4200
echo.
echo Asegúrate de que el backend esté ejecutándose en el puerto 9090
echo.
echo Presiona Ctrl+C para detener la aplicación
echo.

call npm start

pause