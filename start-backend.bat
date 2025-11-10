@echo off
echo ========================================
echo     TALLER MECANICO - BACKEND
echo ========================================
echo.
echo Verificando prerrequisitos...
echo.

:: Verificar Java
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Java no está instalado o no está en el PATH
    echo Instala Java 21 o superior
    pause
    exit /b 1
)

:: Verificar Maven
call mvn -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ADVERTENCIA: Maven no encontrado, usando Maven wrapper...
    set MAVEN_CMD=.\mvnw.cmd
) else (
    echo Maven encontrado
    set MAVEN_CMD=mvn
)

echo.
echo Navegando al directorio del backend...
cd /d "%~dp0backend-taller-mecanica"

echo.
echo Compilando el proyecto...
call %MAVEN_CMD% clean compile

if %errorlevel% neq 0 (
    echo ERROR: Falló la compilación
    pause
    exit /b 1
)

echo.
echo ========================================
echo      INICIANDO APLICACIÓN...
echo ========================================
echo.
echo La aplicación estará disponible en:
echo   - Health Check: http://localhost:9090/api/health
echo   - API Info: http://localhost:9090/api/health/info
echo   - Servicios: http://localhost:9090/api/services
echo.
echo Presiona Ctrl+C para detener la aplicación
echo.

call %MAVEN_CMD% spring-boot:run

pause