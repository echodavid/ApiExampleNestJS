# API de Productos - NestJS

API REST para gestión de productos desarrollada con NestJS, TypeORM y PostgreSQL.

## 📋 Características

- ✅ CRUD completo de productos
- ✅ Validación de datos con `class-validator`
- ✅ Base de datos PostgreSQL con TypeORM
- ✅ Variables de entorno con `@nestjs/config`
- ✅ Transformación automática de datos

## 🚀 Instalación y Configuración

### 1. Instalar dependencias
```bash
yarn install
```

### 2. Configurar base de datos PostgreSQL

Crea una base de datos PostgreSQL y configura las variables de entorno en el archivo `.env`:

```bash
PORT=3000

# PostgreSQL Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=tu_password
DB_DATABASE=productos_db
DB_TYPE=postgres
DB_LOGGING=false
DB_SYNCHRONIZE=true
```

### 3. Ejecutar la aplicación

```bash
# Desarrollo
yarn run start:dev

# Producción
yarn run start:prod
```

La API estará disponible en: `http://localhost:3000`

## 🛠️ API Endpoints

### General
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/ping` | Endpoint de prueba para verificar que la API funciona |

### Productos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/productos` | Obtener todos los productos |
| GET | `/productos/:id` | Obtener producto por ID |
| POST | `/productos` | Crear nuevo producto |
| PATCH | `/productos/:id` | Actualizar producto |
| DELETE | `/productos/:id` | Eliminar producto |

### Estructura de Producto

```json
{
  "id": 1,
  "nombre": "Producto ejemplo",
  "descripcion": "Descripción del producto",
  "precio": 29.99,
  "stock": 100,
  "createdAt": "2025-10-03T10:00:00.000Z",
  "updatedAt": "2025-10-03T10:00:00.000Z"
}
```

## 📝 Ejemplo de uso

### Probar conexión
```bash
curl http://localhost:3000/ping
```

### Crear producto
```bash
curl -X POST http://localhost:3000/productos \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Laptop Gaming",
    "descripcion": "Laptop para gaming de alta gama",
    "precio": 1299.99,
    "stock": 50
  }'
```

### Obtener todos los productos
```bash
curl http://localhost:3000/productos
```

## 🧪 Testing

```bash
# Unit tests
yarn run test

# E2E tests
yarn run test:e2e

# Test coverage
yarn run test:cov
```

## 🏗️ Estructura del Proyecto

```
src/
├── config/
│   └── configuration.ts    # Configuración de variables de entorno
├── productos/
│   ├── dto/               # Data Transfer Objects
│   ├── entities/          # Entidades de TypeORM
│   ├── productos.controller.ts
│   ├── productos.service.ts
│   └── productos.module.ts
├── app.module.ts          # Módulo principal
└── main.ts               # Punto de entrada
```

## 🔧 Tecnologías Utilizadas

- **NestJS** - Framework de Node.js
- **TypeORM** - ORM para bases de datos
- **PostgreSQL** - Base de datos
- **class-validator** - Validación de datos
- **class-transformer** - Transformación de objetos

---
