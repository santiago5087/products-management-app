import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../../base/use-case';
import { ProductsRepository } from '../../repositories';

/**
 * Use case: Delete product
 * 
 * Removes a product from the system
 */
@Injectable()
export class DeleteProductUseCase implements UseCase<string, void> {
  private readonly productsRepository = inject(ProductsRepository);

  execute(id: string): Observable<void> {
    return this.productsRepository.delete(id);
  }
}
