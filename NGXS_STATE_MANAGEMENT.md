# NGXS State Management

Este proyecto utiliza **NGXS** para la gestión de estado global de la aplicación.

## Estructura

```
src/app/core/store/
├── products/
│   ├── products.actions.ts    # Acciones de productos
│   ├── products.state.ts      # Estado de productos
│   └── index.ts
├── auth/
│   ├── auth.actions.ts        # Acciones de autenticación
│   ├── auth.state.ts          # Estado de autenticación
│   └── index.ts
└── index.ts
```

## Estados Implementados

### 1. **Products State** (`ProductsState`)

Maneja todo el estado relacionado con productos:

**Modelo de Estado:**
```typescript
{
  products: Product[];           // Lista de productos
  selectedProduct: Product | null; // Producto seleccionado para editar
  loading: boolean;              // Cargando lista
  submitting: boolean;           // Enviando formulario
  showForm: boolean;             // Mostrar formulario
  error: string | null;          // Error si existe
}
```

**Acciones:**
- `LoadProducts` - Cargar todos los productos
- `CreateProduct` - Crear nuevo producto
- `UpdateProduct` - Actualizar producto existente
- `DeleteProduct` - Eliminar producto
- `SelectProduct` - Seleccionar producto para editar
- `ShowForm` / `HideForm` - Controlar visibilidad del formulario

**Selectores:**
- `ProductsState.products` - Obtiene lista de productos
- `ProductsState.selectedProduct` - Obtiene producto seleccionado
- `ProductsState.loading` - Estado de carga
- `ProductsState.submitting` - Estado de envío
- `ProductsState.showForm` - Visibilidad del formulario
- `ProductsState.error` - Error actual

### 2. **Auth State** (`AuthState`)

Maneja el estado de autenticación (token JWT):

**Modelo de Estado:**
```typescript
{
  token: string | null;  // Token JWT
}
```

**Acciones:**
- `SetToken` - Guardar token JWT
- `ClearToken` - Eliminar token JWT

**Selectores:**
- `AuthState.token` - Obtiene el token actual
- `AuthState.isAuthenticated` - Verifica si hay token

## Uso en Componentes

### Inyectar el Store

```typescript
import { Store } from '@ngxs/store';
import { ProductsState, ProductsActions } from '@core/store';

export class MyComponent {
  private readonly store = inject(Store);
}
```

### Seleccionar Estado

```typescript
// Con Observables
products$ = this.store.select(ProductsState.products);

// Snapshot (valor actual sincrónico)
const products = this.store.selectSnapshot(ProductsState.products);
```

### Despachar Acciones

```typescript
// Cargar productos
this.store.dispatch(new ProductsActions.LoadProducts());

// Crear producto
this.store.dispatch(new ProductsActions.CreateProduct(productData));

// Con suscripción al resultado
this.store.dispatch(new ProductsActions.UpdateProduct(id, data))
  .subscribe({
    next: () => console.log('Success'),
    error: (err) => console.error('Error', err)
  });
```

## Configuración

El store está configurado en `app.config.ts`:

```typescript
provideStore(
  [ProductsState, AuthState],
  {
    developmentMode: isDevMode(),
  },
  withNgxsLoggerPlugin({ disabled: !isDevMode() }),
  withNgxsReduxDevtoolsPlugin({ disabled: !isDevMode() })
)
```

### Plugins Habilitados (solo en desarrollo)

1. **Logger Plugin** - Registra acciones en consola
2. **Redux DevTools** - Integración con Redux DevTools Extension

## DevTools

Para usar Redux DevTools:

1. Instalar extensión: [Redux DevTools](https://github.com/reduxjs/redux-devtools)
2. Abrir DevTools en navegador
3. Ver acciones, estado y time-travel debugging

## Flujo de Datos

```
Component
   ↓ dispatch(action)
Store
   ↓ @Action handler
Use Case (Domain Layer)
   ↓ execute()
Repository
   ↓ HTTP Request
Backend API
   ↓ Response
Repository
   ↓ Observable
Use Case
   ↓ dispatch(success/failure)
Store
   ↓ patchState()
Component (via selector)
```

## Beneficios

- ✅ **Estado centralizado**: Una única fuente de verdad
- ✅ **Debugging mejorado**: Time-travel, logging, DevTools
- ✅ **Testeable**: Acciones y estados fáciles de probar
- ✅ **Escalable**: Fácil agregar nuevos estados/acciones
- ✅ **Predecible**: Flujo unidireccional de datos
- ✅ **Performance**: Selectores memorizados, OnPush change detection

## Ejemplos

### Componente con NGXS

```typescript
@Component({
  selector: 'app-products-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsPageComponent implements OnInit {
  private readonly store = inject(Store);
  
  // Observables
  products$ = this.store.select(ProductsState.products);
  loading$ = this.store.select(ProductsState.loading);
  
  ngOnInit(): void {
    // Cargar productos al iniciar
    this.store.dispatch(new ProductsActions.LoadProducts());
  }
  
  onCreateProduct(data: CreateProductDto): void {
    // Despachar acción de creación
    this.store.dispatch(new ProductsActions.CreateProduct(data))
      .subscribe({
        next: () => this.showSuccess('Producto creado'),
        error: () => this.showError('Error al crear producto')
      });
  }
}
```

### Template con Async Pipe

```html
<app-products-list
  [products]="(products$ | async) ?? []"
  [loading]="(loading$ | async) ?? false"
  (productClicked)="onProductClick($event)"
/>
```

## Mejores Prácticas

1. **Use Observables con async pipe** en templates
2. **Use selectSnapshot** solo cuando necesite valor inmediato
3. **Despachar acciones** desde componentes, no modificar estado directamente
4. **Manejar errores** en action handlers con success/failure actions
5. **Mantener estados pequeños** y especializados
6. **Usar OnPush change detection** con observables

## Recursos

- [NGXS Documentation](https://www.ngxs.io/)
- [NGXS GitHub](https://github.com/ngxs/store)
- [Redux DevTools](https://github.com/reduxjs/redux-devtools)
