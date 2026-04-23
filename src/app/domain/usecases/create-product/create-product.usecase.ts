import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UseCase } from '../../../base/use-case';
import { CreateProductDto, Product } from '../../models';
import { ProductsRepository } from '../../repositories';

/**
 * Use case: Create product
 * 
 * Creates a new product in the system
 */
@Injectable()
export class CreateProductUseCase implements UseCase<CreateProductDto, Product> {
  private readonly productsRepository = inject(ProductsRepository);

  execute(product: CreateProductDto): Observable<Product> {
    return this.productsRepository.create(product);
  }
}
