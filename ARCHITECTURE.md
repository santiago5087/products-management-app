# Arquitectura Limpia - Products Management App

## 📋 Resumen de la Estructura

Este proyecto implementa una arquitectura limpia de 5 capas, donde cada capa tiene responsabilidades específicas y dependencias unidireccionales (de afuera hacia adentro).

```
┌─────────────────────────────────────────────────────────────┐
│                   PRESENTATION LAYER                        │
│  (UI Components, Pages, Templates)                          │
│  - Componentes Atoms, Molecules, Organisms                  │
│  - Smart Components (Pages)                                 │
│  - Maneja interacciones del usuario                         │
└────────────────────┬────────────────────────────────────────┘
                     │ Depende de ↓
┌─────────────────────────────────────────────────────────────┐
│                      DOMAIN LAYER                           │
│  (Business Logic, Entities, Use Cases)                      │
│  - Models (Product, DTOs)                                   │
│  - Repository Contracts (Abstract)                          │
│  - Use Cases (Lógica de negocio)                           │
└────────────────────┬────────────────────────────────────────┘
                     │ Implementado por ↓
┌─────────────────────────────────────────────────────────────┐
│                      DATA LAYER                             │
│  (Repository Implementations)                               │
│  - ProductsImplementationRepository (HTTP)                  │
│  - Data Providers (DI Configuration)                        │
│  - Adaptadores para fuentes de datos externas             │
└────────────────────┬────────────────────────────────────────┘
                     │ Usa ↓
┌─────────────────────────────────────────────────────────────┐
│                      CORE LAYER                             │
│  (Infrastructure, Services, State)                          │
│  - Servicios compartidos                                    │
│  - Estado global (NGXS/NgRx)                               │
│  - Interceptors HTTP                                        │
│  - Guards, etc.                                             │
└─────────────────────────────────────────────────────────────┘
```

## 🎯 Principios Aplicados

### 1. **Separation of Concerns**
Cada capa tiene una responsabilidad única y bien definida.

### 2. **Dependency Rule**
Las dependencias fluyen hacia adentro. Las capas internas no conocen las externas:
- Presentation → Domain → Data → Core
- El Domain define contratos (interfaces)
- Data implementa esos contratos
- Presentation consume Use Cases del Domain

### 3. **Inversion of Control**
- Domain define `ProductsRepository` (abstract)
- Data implementa `ProductsImplementationRepository` (concrete)
- La inyección de dependencias conecta abstract → concrete

## 📦 Contenido por Capa

### BASE Layer
```
base/
└── use-case.ts              # Interface genérica UseCase<S, T>
```

### DOMAIN Layer
```
domain/
├── models/
│   ├── product.model.ts     # Product, CreateProductDto, UpdateProductDto
│   └── index.ts
├── repositories/
│   ├── products.repository.ts  # Abstract class (contrato)
│   └── index.ts
└── usecases/
    ├── get-all-products/
    ├── get-product-by-id/
    ├── create-product/
    ├── update-product/
    ├── delete-product/
    └── index.ts
```

**Responsabilidades:**
- Definir entidades de negocio (Product)
- Definir contratos de repositorios (abstract)
- Implementar lógica de negocio (Use Cases)
- Sin dependencias externas (solo RxJS)

### DATA Layer
```
data/
├── repositories/
│   └── products/
│       └── products-implementation.repository.ts  # HTTP implementation
└── data.providers.ts        # DI configuration
```

**Responsabilidades:**
- Implementar contratos del Domain
- Manejar comunicación HTTP con backend
- Transformar datos entre API y Domain models
- Configurar inyección de dependencias

### PRESENTATION Layer
```
presentation/
├── components/
│   ├── atoms/
│   │   ├── button/          # ButtonComponent
│   │   ├── spinner/         # SpinnerComponent
│   │   └── index.ts
│   ├── molecules/
│   │   ├── product-card/    # ProductCardComponent
│   │   ├── product-form/    # ProductFormComponent
│   │   └── index.ts
│   ├── organisms/
│   │   ├── products-list/   # ProductsListComponent
│   │   └── index.ts
│   └── index.ts
└── pages/
    └── products/
        └── products-page.component.ts  # Smart Component
```

**Responsabilidades:**
- Renderizar UI
- Manejar eventos de usuario
- Orquestar Use Cases (en Pages)
- Atomic Design: atoms → molecules → organisms → pages

### CORE Layer (Futuro)
```
core/                        # No implementado aún
├── services/                # Servicios compartidos
├── store/                   # Estado global (NGXS)
├── guards/                  # Route guards
└── interceptors/            # HTTP interceptors
```

## 🔄 Flujo de Datos (Ejemplo: Crear Producto)

```
User clicks "Crear Producto" button
    ↓
ProductsPage (Presentation)
    ↓
CreateProductUseCase (Domain)
    ↓
ProductsRepository (Domain - Abstract)
    ↓
ProductsImplementationRepository (Data - Concrete)
    ↓
HttpClient → Backend API
    ↓
Response flows back up through the layers
    ↓
UI updates with new product
```

## 🧪 Testing Strategy

Cada capa se puede probar de forma aislada:

1. **Domain Layer**
   - Unit tests para Use Cases
   - Mock del ProductsRepository

2. **Data Layer**
   - Integration tests para Repository implementations
   - HttpClientTestingModule para simular API

3. **Presentation Layer**
   - Component tests (isolated)
   - Mock de Use Cases

## 📚 Beneficios de esta Arquitectura

✅ **Testeable**: Cada capa se prueba independientemente
✅ **Mantenible**: Cambios en UI no afectan lógica de negocio
✅ **Escalable**: Fácil agregar nuevas features
✅ **Reusable**: Use Cases reutilizables en múltiples componentes
✅ **Flexible**: Cambiar de HTTP a WebSocket sin tocar Domain
✅ **Clean Code**: Separación clara de responsabilidades

## 🔗 Referencias

- [Clean Architecture - Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [Hexagonal Architecture](https://alistair.cockburn.us/hexagonal-architecture/)
- [Angular Architecture Best Practices](https://angular.dev/style-guide#application-structure-and-ngmodules)
