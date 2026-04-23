import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../../base/use-case';
import { Product } from '../../models';
import { ProductsRepository } from '../../repositories';

/**
 * Use case: Get all products
 * 
 * Retrieves the complete list of products from the repository
 */
@Injectable()
export class GetAllProductsUseCase implements UseCase<void, Product[]> {
  private readonly productsRepository = inject(ProductsRepository);

  execute(): Observable<Product[]> {
    return this.productsRepository.getAll();
  }
}
