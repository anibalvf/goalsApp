# Goals API - NestJS DDD & Hexagonal Architecture

Una API REST construida con NestJS siguiendo los principios de Domain-Driven Design (DDD) y Arquitectura Hexagonal para el control de objetivos/metas (goals) personales.

## 🎯 Descripción del Proyecto

Esta aplicación permite a los usuarios:
- Registrar y autenticar usuarios
- Crear tipos de objetivos (press banca, sentadillas, etc.)
- Crear objetivos específicos con metas
- Registrar progreso diario (kg levantados, repeticiones, etc.)
- Consultar récords personales y progreso histórico

## 🏗️ Arquitectura

### Domain-Driven Design (DDD)
- **Entidades**: User, GoalType, Goal
- **Value Objects**: UniqueId, Email
- **Repositorios**: Interfaces en el dominio, implementaciones en infraestructura
- **Casos de Uso**: Lógica de aplicación separada del dominio

### Arquitectura Hexagonal
- **Dominio**: Entidades y lógica de negocio pura
- **Aplicación**: Casos de uso y orquestación
- **Infraestructura**: TypeORM, Controllers, DTOs

## 🛠️ Tecnologías

- **NestJS** - Framework backend
- **TypeScript** - Lenguaje principal
- **PostgreSQL** - Base de datos
- **TypeORM** - ORM
- **Docker** - Containerización
- **class-validator** - Validación de DTOs
- **bcrypt** - Hash de contraseñas

## 🚀 Instalación y Uso

### Prerequisitos
- Node.js 18+
- Docker y Docker Compose
- Yarn

### 1. Instalación de dependencias
```bash
yarn install
```

### 2. Levantar la base de datos con Docker
```bash
docker-compose up postgres -d
```

### 3. Ejecutar la aplicación
```bash
# Desarrollo
yarn start:dev

# Producción
yarn build
yarn start:prod
```

### 4. Levantar todo el stack con Docker
```bash
docker-compose up -d
```

## 📊 Base de Datos

### Esquema de tablas:
- **users**: id, username, email, password, created_at, updated_at
- **goal_types**: id, name, user_id, created_at, updated_at
- **goals**: id, name, description, user_id, goal_type_id, target_value, unit, progress_records (JSONB), created_at, updated_at

### Relaciones:
- User (1) → (N) GoalType
- User (1) → (N) Goal
- GoalType (1) → (N) Goal

## 🔗 API Endpoints

### Autenticación
```bash
# Registrar usuario
POST /auth/register
{
  "username": "usuario123",
  "email": "user@email.com",
  "password": "password123"
}

# Login
POST /auth/login
{
  "email": "user@email.com", 
  "password": "password123"
}

# Test
GET /auth/test
```

### Tipos de Goals
```bash
# Crear tipo de goal
POST /goal-types
{
  "name": "Press Banca"
}

# Test
GET /goal-types/test
```

### Goals
```bash
# Crear goal (módulo disponible, falta controller)
# POST /goals
# {
#   "name": "Press Banca Personal",
#   "description": "Mejorar mi press banca",
#   "goalTypeId": "uuid-del-tipo",
#   "targetValue": 100,
#   "unit": "kg"
# }

# Añadir progreso (módulo disponible, falta controller)
# POST /goals/:id/progress
# {
#   "value": 85,
#   "notes": "Buena sesión"
# }
```

## 🗂️ Estructura del Proyecto

```
src/
├── shared/                          # Código compartido
│   ├── domain/
│   │   ├── aggregate-root.ts       # Clase base para agregados
│   │   └── value-objects/          # Value objects compartidos
│   └── constants/                  # Tokens de inyección
├── modules/
│   ├── user/                       # Módulo de usuarios
│   │   ├── domain/
│   │   │   ├── entities/          # Entidad User
│   │   │   └── repositories/      # Interface UserRepository
│   │   ├── application/
│   │   │   └── use-cases/         # RegisterUser, AuthenticateUser
│   │   └── infrastructure/
│   │       ├── http/              # Controller y DTOs
│   │       └── persistence/       # TypeORM entities y repos
│   ├── goal-type/                  # Módulo de tipos de goals
│   └── goal/                       # Módulo de goals
└── config/                         # Configuración de DB
```

## 🐳 Docker

### docker-compose.yml incluye:
- **PostgreSQL**: Base de datos principal
- **NestJS App**: API backend

### Variables de entorno:
- `DATABASE_HOST=postgres`
- `DATABASE_PORT=5432`
- `DATABASE_NAME=goals_db`
- `DATABASE_USER=goals_user`
- `DATABASE_PASSWORD=goals_password`
- `JWT_SECRET=your-super-secret-jwt-key`

## 🧪 Testing

```bash
# Tests unitarios
yarn test

# Tests e2e
yarn test:e2e

# Coverage
yarn test:cov
```

## 📈 Ejemplo de Uso

1. **Registrar usuario**
2. **Crear tipo "Press Banca"**
3. **Crear goal "Mejorar Press Banca" con meta de 100kg**
4. **Registrar progreso diario**: 70kg, 75kg, 80kg...
5. **Consultar récord personal y progreso**

## 🎨 Extensiones Futuras

- [ ] Autenticación JWT completa
- [ ] Controllers para Goals
- [ ] Filtros por tipos de goals  
- [ ] Estadísticas y gráficos
- [ ] Frontend en Angular
- [ ] Tests unitarios y e2e
- [ ] Validaciones de negocio adicionales
- [ ] API documentation con Swagger

## 🤝 Principios Seguidos

- **Single Responsibility**: Cada clase tiene una responsabilidad
- **Repository Pattern**: Separación entre dominio e infraestructura
- **Dependency Injection**: Usando tokens para desacoplar
- **Clean Architecture**: Capas bien definidas
- **Value Objects**: Para encapsular validaciones
- **Aggregate Root**: Para mantener consistencia
