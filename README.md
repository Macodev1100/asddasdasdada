# Taller Mecánico - Sistema Web

## Backend (Spring Boot)

### Prerrequisitos
- Java 21 o superior
- Maven 3.6 o superior
- MySQL 8.0 o superior
- IntelliJ IDEA (recomendado)

### Configuración de Base de Datos

1. **Instalar MySQL:**
   - Descargar e instalar MySQL Server 8.0+
   - Crear usuario root sin contraseña o configurar las credenciales en `application.properties`

2. **Configurar Base de Datos:**
   ```sql
   CREATE DATABASE Backend_Taller;
   ```

### Configuración en IntelliJ IDEA

1. **Importar el proyecto:**
   - Abrir IntelliJ IDEA
   - File → Open → Seleccionar la carpeta `backend-taller-mecanica`
   - Esperar que Maven descargue las dependencias

2. **Configurar SDK:**
   - File → Project Structure → Project Settings → Project
   - Seleccionar Java 21 como Project SDK

3. **Configurar Maven:**
   - View → Tool Windows → Maven
   - Hacer clic en el botón "Reload All Maven Projects"

### Ejecutar la aplicación

#### Opción 1: Desde IntelliJ
1. Navegar a `src/main/java/com/backend_taller_mecanica/BackendTallerApplication.java`
2. Clic derecho → Run 'BackendTallerApplication'

#### Opción 2: Desde línea de comandos
```bash
cd backend-taller-mecanica
./mvnw spring-boot:run
```

#### Opción 3: Windows (PowerShell)
```powershell
cd backend-taller-mecanica
.\mvnw.cmd spring-boot:run
```

### Verificar que funciona

1. **Health Check:**
   - Abrir navegador en: `http://localhost:9090/api/health`
   - Deberías ver: `{"status":"UP","timestamp":"...","application":"Taller Mecánico Backend","version":"1.0.0"}`

2. **API Info:**
   - Abrir navegador en: `http://localhost:9090/api/health/info`

3. **Endpoints disponibles:**
   - Servicios: `http://localhost:9090/api/services`
   - Clientes: `http://localhost:9090/api/customers`
   - Citas: `http://localhost:9090/api/appointments`

### Configuración de application.properties

El archivo está configurado para:
- **Puerto:** 9090
- **Base de datos:** MySQL en localhost:3306
- **Esquema:** Backend_Taller (se crea automáticamente)
- **Usuario:** root (sin contraseña)
- **CORS:** Habilitado para frontend en puerto 4200

### Solución de Problemas Comunes

1. **Error de conexión a MySQL:**
   - Verificar que MySQL esté ejecutándose
   - Verificar credenciales en `application.properties`
   - Verificar que existe la base de datos `Backend_Taller`

2. **Error de dependencias Maven:**
   - Ejecutar: `./mvnw clean install`
   - En IntelliJ: Maven → Reload All Maven Projects

3. **Error de puerto en uso:**
   - Cambiar el puerto en `application.properties`: `server.port=8080`

4. **Problemas con Lombok:**
   - En IntelliJ: File → Settings → Plugins → Instalar "Lombok"
   - File → Settings → Build, Execution, Deployment → Compiler → Annotation Processors → Enable annotation processing

## Frontend (Angular)

### Prerrequisitos
- Node.js 18+ y npm
- Angular CLI

### Ejecutar Frontend
```bash
cd frontend-taller-mecanico
npm install
npm start
```

El frontend estará disponible en `http://localhost:4200`

## Estructura del Proyecto

```
backend-taller-mecanica/
├── src/main/java/com/backend_taller_mecanica/
│   ├── controller/          # Controladores REST
│   ├── model/              # Entidades JPA
│   ├── service/            # Interfaces de servicios
│   ├── service/implementation/  # Implementaciones
│   ├── repository/         # Repositorios JPA
│   ├── config/             # Configuraciones
│   └── BackendTallerApplication.java
├── src/main/resources/
│   └── application.properties
└── pom.xml
```

## Documentación API

### Endpoints principales:

- `GET /api/health` - Health check
- `GET /api/services` - Listar servicios
- `POST /api/services` - Crear servicio
- `GET /api/customers` - Listar clientes
- `POST /api/customers` - Crear cliente
- `GET /api/appointments` - Listar citas
- `POST /api/appointments` - Crear cita