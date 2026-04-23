import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../../base/use-case';
import { PaginatedResponse, PaginationParams, Product } from '../../models';
import { ProductsRepository } from '../../repositories';

/**
 * Use case: Get paginated products
 * 
 * Retrieves a paginated list of products from the repository
 */
@Injectable()
export class GetPaginatedProductsUseCase implements UseCase<PaginationParams, PaginatedResponse<Product>> {
  private readonly productsRepository = inject(ProductsRepository);

  execute(params: PaginationParams): Observable<PaginatedResponse<Product>> {
    return this.productsRepository.getPaginated(params);
  }
}
