import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../../base/use-case';
import { Product, UpdateProductDto } from '../../models';
import { ProductsRepository } from '../../repositories';

/**
 * Parameters for updating a product
 */
export interface UpdateProductParams {
  id: string;
  product: UpdateProductDto;
}

/**
 * Use case: Update product
 * 
 * Updates an existing product's information
 */
@Injectable()
export class UpdateProductUseCase implements UseCase<UpdateProductParams, Product> {
  private readonly productsRepository = inject(ProductsRepository);

  execute(params: UpdateProductParams): Observable<Product> {
    return this.productsRepository.update(params.id, params.product);
  }
}
