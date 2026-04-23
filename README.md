# Products Management App

Aplicación Angular con arquitectura limpia para gestionar productos. Consume la API REST del proyecto NestJS `products-management`.

## ✨ Características Principales

- 🏗️ **Clean Architecture** - Arquitectura de 5 capas (Base, Domain, Data, Presentation, Core)
- 🔷 **NGXS State Management** - Gestión centralizada del estado con Redux DevTools
- 📄 **Paginación** - Sistema completo de paginación con Material Paginator
- 🎨 **Material Design 3** - Interfaz moderna con tema Azure/Blue
- 🧩 **Atomic Design** - Componentes organizados (Atoms → Molecules → Organisms → Pages)
- 🔐 **JWT Authentication** - Sistema de autenticación con interceptor HTTP
- ✅ **Reactive Forms** - Formularios con validaciones en tiempo real
- 📱 **Responsive Design** - Diseño adaptable para todos los dispositivos
- 🚀 **Standalone Components** - Sin NgModules (Angular moderno)

## 🏗️ Arquitectura

Este proyecto sigue una **arquitectura limpia de 5 capas** inspirada en los principios de Clean Architecture:

```
src/app/
├── base/                    # Capa Base - Contratos genéricos
│   └── use-case.ts         # Interface genérica UseCase<S, T>
├── domain/                  # Capa de Dominio - Lógica de negocio
│   ├── models/             # Modelos de dominio (Product, Pagination, DTOs)
│   ├── repositories/       # Contratos de repositorios
│   └── usecases/           # Casos de uso (6 operaciones: CRUD + paginated)
├── data/                    # Capa de Datos - Implementaciones
│   ├── repositories/       # Implementaciones HTTP de repositorios
│   └── data.providers.ts   # Configuración de DI
├── presentation/            # Capa de Presentación - UI
│   ├── components/         # Componentes siguiendo Atomic Design
│   │   ├── atoms/         # Button, Spinner
│   │   ├── molecules/     # ProductCard, ProductForm, Paginator, JwtInput
│   │   └── organisms/     # ProductsList, Toolbar, Footer
│   └── pages/              # Smart Components
│       └── products/       # ProductsPage (orquesta CRUD + paginación)
└── core/                    # Capa Core - Infraestructura
    ├── store/              # NGXS State Management (ProductsState, AuthState)
    └── interceptors/       # HTTP Interceptors (authInterceptor)
```

### Atomic Design

Los componentes de UI siguen el patrón de **Atomic Design**:

- **Atoms**: Componentes básicos reutilizables (botones, inputs)
- **Molecules**: Combinaciones de atoms (tarjetas, formularios)
- **Organisms**: Componentes complejos (listas, grids)
- **Pages**: Smart components que orquestan la lógica de negocio

## 🚀 Prerequisitos

1. **Backend NestJS corriendo**: Asegúrate de que el proyecto `products-management` esté ejecutándose en `http://localhost:3000`
2. **Node.js**: v18 o superior
3. **Angular CLI**: v21.2.0

## 📦 Instalación

```bash
# Instalar dependencias
npm install
```

## 🏃 Ejecución Local

### 1. Levantar el Backend (NestJS)

Primero, navega al proyecto backend y levántalo:

```bash
cd ../products-management
npm run start:dev
```

El backend debe estar corriendo en `http://localhost:3000`.

### 2. Levantar el Frontend (Angular)

En otra terminal, desde la carpeta `products-management-app`:

```bash
npm start
# o alternativamente
ng serve
```

La aplicación estará disponible en `http://localhost:4200`.

## 🎯 Funcionalidades
 con paginación**: Ver productos con controles de paginación Material (siguiente, anterior, página, tamaño)
- ✅ **Crear producto**: Formulario con campos Material para agregar nuevos productos
- ✅ **Editar producto**: Modificar productos existentes con el mismo formulario
- ✅ **Eliminar producto**: Eliminar productos con diálogo de confirmación Material
- ✅ **Autenticación JWT**: Sistema completo con input para token JWT que se aplica automáticamente a peticiones POST/PUT/DELETE
- ✅ **Validaciones**: Formularios reactivos con validaciones en tiempo real y mensajes de error
- ✅ **Estados de carga**: Progress spinners Material durante peticiones HTTP
- ✅ **Notificaciones inteligentes**: Snackbars con mensajes específicos según el código de error (401, 403, etc.)
- ✅ **Interfaz moderna**: Material Design 3 con tema Azure/Blue, toolbar con gradientes y footer personalizado
- ✅ **Responsive**: Diseño adaptable con breakpoints para tablet (768px) y móvil (480px)
- ✅ **State Management**: NGXS con Redux DevTools para debugging del estado
- ✅ **Interfaz moderna**: Material Design 3 con tema Azure/Blue

## 🎨 Diseño
 con gradientes modernos
- **Componentes Material**:
  - `mat-toolbar` - Barra de navegación principal con gradiente triple
  - `mat-card` - Tarjetas para productos y formularios
  - `mat-form-field` - Campos de formulario estilizados
  - `mat-button` - Botones con elevación y ripple effects
  - `mat-icon` - Iconos Material con animaciones
  - `mat-dialog` - Diálogos modales para confirmaciones
  - `mat-snackbar` - Notificaciones toast con colores contextuales
  - `mat-progress-spinner` - Indicadores de carga
  - `mat-chip` - Badges para estado de disponibilidad
  - `mat-paginator` - Control de paginación completo
- **Animaciones**: Gradientes con shimmer, pulse effects, hover transitions
- **Responsive**: 3 breakpoints (1200px, 768px, 480px) con grid adaptativoes
  - `mat-snackbar` - Notificaciones toast
  - `mat-progress-spinner` - Indicadores de carga
  - NGXS** 18.1.9 (State Management con Redux DevTools)
- **TypeScript** 5.9.2
- **RxJS** 7.8.0
- **Standalone Components** (sin NgModules)
- **Reactive Forms** con validaciones
- **Signals** para inputs/outputs modernos
- **HttpClient** con interceptores para JW
- **TypeScript** 5.9.2
- **RxJS** 7.8.0
- **Standalone Components** (sin NgModules)
- **Reactive Forms** con validaciones
- **Signals** para manejo de estado local
- **HttpClient** para consumo de API REST
- **Material Design 3** para UI moderna y accesible
, NGXS y HttpClient
- [src/app/app.routes.ts](src/app/app.routes.ts) - Definición de rutas (lazy loading)
- [src/app/data/data.providers.ts](src/app/data/data.providers.ts) - Inyección de dependencias
- [src/app/core/store/](src/app/core/store/) - NGXS states y actions
- [src/app/core/interceptors/](src/app/core/interceptors/) - HTTP interceptor
- [src/environments/environment.ts](src/environments/environment.ts) - Configuración de API URL
- [src/app/app.config.ts](src/app/app.config.ts) - Configuración de providers y HttpClient
- [src/app/app.routes.ts](src/app/app.routes.ts) - Definición de rutas (lazy loading)
- [src/app/data/data.providers.ts](src/app/data/data.providers.ts) - Inyección de dependencias

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## 📝 Notas de Desarrollo

- Los componentes usan `ChangeDetectionStrategy.OnPush` para mejor performance
- Las funciones `input()` y `output()` reemplazan a los decoradores `@Input` y `@Output`
- NGXS para state management centralizado (reemplaza signals reactivos)
- Material Design 3 para interfaz moderna y accesible
- Tema personalizable mediante variables CSS de Material
- Diálogos Material para confirmaciones en lugar de `window.confirm()`
- Snackbars Material para notificaciones en lugar de alerts HTML
- Interceptor HTTP agrega automáticamente JWT a peticiones POST/PUT/DELETE
- Manejo de errores con mensajes específicos por código de estado (401, 403, etc.)
### Productos

- `GET /products?page=1&limit=10` - Obtener productos paginados
  - Query params: `page`, `limit`, `sortBy`, `order`
  - Respuesta: `{ data: Product[], meta: PaginationMeta }`
- `GET /products` - Obtener todos los productos (legacy, devuelve paginación por defecto)
- `GET /products/:id` - Obtener un producto por ID
- `POST /products` - Crear un nuevo producto (requiere JWT admin)
- `PUT /products/:id` - Actualizar un producto (requiere JWT admin)
- `DELETE /products/:id` - Eliminar un producto (requiere JWT admin)

### Paginación

El frontend envía los siguientes query paramete, PaginationParams) sean compatibles
4. El backend soporte paginación en GET /products con query parameters
5. Los endpoints protegidos (POST, PUT, DELETE) validen el JWT correctamente

## 🔐 Autenticación

La aplicación incluye un sistema de autenticación JWT:

1. **Input de JWT**: Componente en la interfaz para ingresar el token
2. **Almacenamiento**: El token se guarda en NGXS AuthState
3. **Interceptor**: HTTP interceptor agrega automáticamente el header `Authorization: Bearer <token>` a peticiones POST, PUT y DELETE
4. **Manejo de errores**: 
   - 401 Unauthorized → "No autorizado. Por favor, ingresa un token JWT válido."
   - 403 Forbidden → "Acceso denegado. No tienes permisos para realizar esta acción."

Para obtener un token JWT, inicia sesión en el backend con las credenciales de admin:
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'
```
- `page`: Número de página (por defecto: 1)
- `limit`: Items por página (por defecto: 10, opciones: 5, 10, 25, 50)
- `sortBy`: Campo de ordenamiento (opcional)
- `order`: Orden ascendente/descendente - `asc` | `desc` (opcional)

El backend responde con:
```json
{
  "data": [ /* array de productos */ ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3,
    "hasNextPage": true,
    "hasPreviousPage": false
  }
}
```

- `GET /products` - Obtener todos los productos
- `GET /products/:id` - Obtener un producto por ID
- `POST /products` - Crear un nuevo producto
- `PUT /products/:id` - Actualizar un producto
- `DELETE /products/:id` - Eliminar un producto

## 🤝 Relación con el Backend

Este frontend consume la API del proyecto NestJS `products-management`. Asegúrate de que:

1. El backend esté corriendo en el puerto 3000
2. Las entidades Product coincidan entre frontend y backend
3. Los DTOs (CreateProductDto, UpdateProductDto) sean compatibles

## 📚 Referencias

- [Angular Documentation](https://angular.dev)
- [Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Atomic Design](https://atomicdesign.bradfrost.com/)

