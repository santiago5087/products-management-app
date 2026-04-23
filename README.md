# Products Management App

Aplicación Angular con arquitectura limpia para gestionar productos. Consume la API REST del proyecto NestJS `products-management`.

## 🏗️ Arquitectura

Este proyecto sigue una **arquitectura limpia de 5 capas** inspirada en los principios de Clean Architecture:

```
src/app/
├── base/                    # Capa Base - Contratos genéricos
│   └── use-case.ts         # Interface genérica UseCase<S, T>
├── domain/                  # Capa de Dominio - Lógica de negocio
│   ├── models/             # Modelos de dominio (Product, DTOs)
│   ├── repositories/       # Contratos de repositorios
│   └── usecases/           # Casos de uso (5 operaciones CRUD)
├── data/                    # Capa de Datos - Implementaciones
│   ├── repositories/       # Implementaciones HTTP de repositorios
│   └── data.providers.ts   # Configuración de DI
├── presentation/            # Capa de Presentación - UI
│   ├── components/         # Componentes siguiendo Atomic Design
│   │   ├── atoms/         # Button, Spinner
│   │   ├── molecules/     # ProductCard, ProductForm
│   │   └── organisms/     # ProductsList
│   └── pages/              # Smart Components
│       └── products/       # ProductsPage (orquesta CRUD)
└── core/                    # Capa Core - Infraestructura (futuro)
    └── (servicios, estado global, interceptors)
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

- ✅ **Listar productos**: Ver todos los productos con sus detalles en tarjetas Material Design
- ✅ **Crear producto**: Formulario con campos Material para agregar nuevos productos
- ✅ **Editar producto**: Modificar productos existentes con el mismo formulario
- ✅ **Eliminar producto**: Eliminar productos con diálogo de confirmación Material
- ✅ **Validaciones**: Formularios reactivos con validaciones en tiempo real y mensajes de error
- ✅ **Estados de carga**: Progress spinners Material
- ✅ **Notificaciones**: Snackbars para feedback de éxito/error
- ✅ **Interfaz moderna**: Material Design 3 con tema Azure/Blue

## 🎨 Diseño

La aplicación utiliza **Angular Material** con Material Design 3:

- **Tema**: Azure/Blue palette
- **Componentes Material**:
  - `mat-toolbar` - Barra de navegación principal
  - `mat-card` - Tarjetas para productos y formularios
  - `mat-form-field` - Campos de formulario estilizados
  - `mat-button` - Botones con elevación y ripple effects
  - `mat-icon` - Iconos Material
  - `mat-dialog` - Diálogos modales para confirmaciones
  - `mat-snackbar` - Notificaciones toast
  - `mat-progress-spinner` - Indicadores de carga
  - `mat-chip` - Badges para estado de disponibilidad

## 🔧 Tecnologías

- **Angular** 21.2.0
- **Angular Material** 21.2.8
- **TypeScript** 5.9.2
- **RxJS** 7.8.0
- **Standalone Components** (sin NgModules)
- **Reactive Forms** con validaciones
- **Signals** para manejo de estado local
- **HttpClient** para consumo de API REST
- **Material Design 3** para UI moderna y accesible

## 📁 Estructura de Archivos Clave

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
- Los use cases son inyectables y reutilizables
- El repositorio usa HttpClient inyectado con `inject()`
- Todos los componentes son standalone (sin módulos)
- Material Design 3 para interfaz moderna y accesible
- Tema personalizable mediante variables CSS de Material
- Diálogos Material para confirmaciones en lugar de `window.confirm()`
- Snackbars Material para notificaciones en lugar de alerts HTML

## 🔗 Endpoints Consumidos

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

