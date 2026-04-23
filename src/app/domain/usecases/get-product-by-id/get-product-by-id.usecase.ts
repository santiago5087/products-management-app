import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../../base/use-case';
import { Product } from '../../models';
import { ProductsRepository } from '../../repositories';

/**
 * Use case: Get product by ID
 * 
 * Retrieves a specific product by its unique identifier
 */
@Injectable()
export class GetProductByIdUseCase implements UseCase<string, Product> {
  private readonly productsRepository = inject(ProductsRepository);

  execute(id: string): Observable<Product> {
    return this.productsRepository.getById(id);
  }
}
