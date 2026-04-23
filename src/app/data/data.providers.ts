import { Provider } from '@angular/core';
import { ProductsRepository } from '../domain/repositories';
import { ProductsImplementationRepository } from './repositories/products/products-implementation.repository';
import {
  GetAllProductsUseCase,
  GetProductByIdUseCase,
  CreateProductUseCase,
  UpdateProductUseCase,
  DeleteProductUseCase,
  GetPaginatedProductsUseCase,
} from '../domain/usecases';

/**
 * Data layer dependency injection providers
 * 
 * Configures the injection of concrete implementations for repositories and use cases
 */
export const DATA_PROVIDERS: Provider[] = [
  // Repository implementations
  {
    provide: ProductsRepository,
    useClass: ProductsImplementationRepository,
  },

  // Use cases
  GetAllProductsUseCase,
  GetProductByIdUseCase,
  CreateProductUseCase,
  UpdateProductUseCase,
  DeleteProductUseCase,
  GetPaginatedProductsUseCase
];
