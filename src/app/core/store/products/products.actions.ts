import { CreateProductDto, Product, UpdateProductDto, PaginationParams, PaginatedResponse } from '../../../domain/models';

/**
 * Products Actions
 * 
 * Actions for managing products state
 */

export namespace ProductsActions {
  export class LoadProducts {
    static readonly type = '[Products] Load Products';
  }

  export class LoadProductsSuccess {
    static readonly type = '[Products] Load Products Success';
    constructor(public products: Product[]) {}
  }

  export class LoadProductsFailure {
    static readonly type = '[Products] Load Products Failure';
    constructor(public error: string) {}
  }

  export class LoadPaginatedProducts {
    static readonly type = '[Products] Load Paginated Products';
    constructor(public params: PaginationParams) {}
  }

  export class LoadPaginatedProductsSuccess {
    static readonly type = '[Products] Load Paginated Products Success';
    constructor(public response: PaginatedResponse<Product>) {}
  }

  export class LoadPaginatedProductsFailure {
    static readonly type = '[Products] Load Paginated Products Failure';
    constructor(public error: string) {}
  }

  export class ChangePage {
    static readonly type = '[Products] Change Page';
    constructor(public page: number) {}
  }

  export class ChangePageSize {
    static readonly type = '[Products] Change Page Size';
    constructor(public limit: number) {}
  }

  export class CreateProduct {
    static readonly type = '[Products] Create Product';
    constructor(public product: CreateProductDto) {}
  }

  export class CreateProductSuccess {
    static readonly type = '[Products] Create Product Success';
    constructor(public product: Product) {}
  }

  export class CreateProductFailure {
    static readonly type = '[Products] Create Product Failure';
    constructor(public error: string) {}
  }

  export class UpdateProduct {
    static readonly type = '[Products] Update Product';
    constructor(public id: string, public product: UpdateProductDto) {}
  }

  export class UpdateProductSuccess {
    static readonly type = '[Products] Update Product Success';
    constructor(public product: Product) {}
  }

  export class UpdateProductFailure {
    static readonly type = '[Products] Update Product Failure';
    constructor(public error: string) {}
  }

  export class DeleteProduct {
    static readonly type = '[Products] Delete Product';
    constructor(public id: string) {}
  }

  export class DeleteProductSuccess {
    static readonly type = '[Products] Delete Product Success';
    constructor(public id: string) {}
  }

  export class DeleteProductFailure {
    static readonly type = '[Products] Delete Product Failure';
    constructor(public error: string) {}
  }

  export class SelectProduct {
    static readonly type = '[Products] Select Product';
    constructor(public product: Product | null) {}
  }

  export class ShowForm {
    static readonly type = '[Products] Show Form';
  }

  export class HideForm {
    static readonly type = '[Products] Hide Form';
  }
}
