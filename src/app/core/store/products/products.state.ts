import { Injectable, inject } from '@angular/core';
import { State, Action, StateContext, Selector } from '@ngxs/store';
import { tap, catchError } from 'rxjs/operators';
import { of, throwError } from 'rxjs';
import { Product, PaginationMeta } from '../../../domain/models';
import {
  GetAllProductsUseCase,
  GetPaginatedProductsUseCase,
  CreateProductUseCase,
  UpdateProductUseCase,
  DeleteProductUseCase,
} from '../../../domain/usecases';
import { ProductsActions } from './products.actions';

/**
 * Products State Model
 */
export interface ProductsStateModel {
  products: Product[];
  selectedProduct: Product | null;
  loading: boolean;
  submitting: boolean;
  showForm: boolean;
  error: string | null;
  pagination: PaginationMeta;
}

/**
 * Products State
 * 
 * NGXS state for managing products
 */
@State<ProductsStateModel>({
  name: 'products',
  defaults: {
    products: [],
    selectedProduct: null,
    loading: false,
    submitting: false,
    showForm: false,
    error: null,
    pagination: {
      page: 1,
      limit: 10,
      total: 0,
      totalPages: 0,
      hasNextPage: false,
      hasPreviousPage: false,
    },
  },
})
@Injectable()
export class ProductsState {
  private readonly getAllProductsUseCase = inject(GetAllProductsUseCase);
  private readonly getPaginatedProductsUseCase = inject(GetPaginatedProductsUseCase);
  private readonly createProductUseCase = inject(CreateProductUseCase);
  private readonly updateProductUseCase = inject(UpdateProductUseCase);
  private readonly deleteProductUseCase = inject(DeleteProductUseCase);

  @Selector()
  static products(state: ProductsStateModel): Product[] {
    return state.products;
  }

  @Selector()
  static selectedProduct(state: ProductsStateModel): Product | null {
    return state.selectedProduct;
  }

  @Selector()
  static loading(state: ProductsStateModel): boolean {
    return state.loading;
  }

  @Selector()
  static submitting(state: ProductsStateModel): boolean {
    return state.submitting;
  }

  @Selector()
  static showForm(state: ProductsStateModel): boolean {
    return state.showForm;
  }

  @Selector()
  static error(state: ProductsStateModel): string | null {
    return state.error;
  }

  @Selector()
  static pagination(state: ProductsStateModel): PaginationMeta {
    return state.pagination;
  }

  @Selector()
  static currentPage(state: ProductsStateModel): number {
    return state.pagination.page;
  }

  @Selector()
  static pageSize(state: ProductsStateModel): number {
    return state.pagination.limit;
  }

  @Selector()
  static totalItems(state: ProductsStateModel): number {
    return state.pagination.total;
  }

  @Selector()
  static totalPages(state: ProductsStateModel): number {
    return state.pagination.totalPages;
  }

  @Action(ProductsActions.LoadProducts)
  loadProducts(ctx: StateContext<ProductsStateModel>) {
    ctx.patchState({ loading: true, error: null });

    return this.getAllProductsUseCase.execute().pipe(
      tap((products) => {
        ctx.dispatch(new ProductsActions.LoadProductsSuccess(products));
      }),
      catchError((error) => {
        ctx.dispatch(new ProductsActions.LoadProductsFailure(error.message));
        return of(null);
      })
    );
  }

  @Action(ProductsActions.LoadProductsSuccess)
  loadProductsSuccess(ctx: StateContext<ProductsStateModel>, action: ProductsActions.LoadProductsSuccess) {
    ctx.patchState({
      products: action.products,
      loading: false,
      error: null,
    });
  }

  @Action(ProductsActions.LoadProductsFailure)
  loadProductsFailure(ctx: StateContext<ProductsStateModel>, action: ProductsActions.LoadProductsFailure) {
    ctx.patchState({
      loading: false,
      error: action.error,
    });
  }

  @Action(ProductsActions.LoadPaginatedProducts)
  loadPaginatedProducts(ctx: StateContext<ProductsStateModel>, action: ProductsActions.LoadPaginatedProducts) {
    ctx.patchState({ loading: true, error: null });

    return this.getPaginatedProductsUseCase.execute(action.params).pipe(
      tap((response) => {
        ctx.dispatch(new ProductsActions.LoadPaginatedProductsSuccess(response));
      }),
      catchError((error) => {
        ctx.dispatch(new ProductsActions.LoadPaginatedProductsFailure(error.message));
        return of(null);
      })
    );
  }

  @Action(ProductsActions.LoadPaginatedProductsSuccess)
  loadPaginatedProductsSuccess(ctx: StateContext<ProductsStateModel>, action: ProductsActions.LoadPaginatedProductsSuccess) {
    ctx.patchState({
      products: action.response.data,
      pagination: action.response.meta,
      loading: false,
      error: null,
    });
  }

  @Action(ProductsActions.LoadPaginatedProductsFailure)
  loadPaginatedProductsFailure(ctx: StateContext<ProductsStateModel>, action: ProductsActions.LoadPaginatedProductsFailure) {
    ctx.patchState({
      loading: false,
      error: action.error,
    });
  }

  @Action(ProductsActions.ChangePage)
  changePage(ctx: StateContext<ProductsStateModel>, action: ProductsActions.ChangePage) {
    const state = ctx.getState();
    return ctx.dispatch(new ProductsActions.LoadPaginatedProducts({
      page: action.page,
      limit: state.pagination.limit,
    }));
  }

  @Action(ProductsActions.ChangePageSize)
  changePageSize(ctx: StateContext<ProductsStateModel>, action: ProductsActions.ChangePageSize) {
    return ctx.dispatch(new ProductsActions.LoadPaginatedProducts({
      page: 1, // Reset to first page when changing page size
      limit: action.limit,
    }));
  }

  @Action(ProductsActions.CreateProduct)
  createProduct(ctx: StateContext<ProductsStateModel>, action: ProductsActions.CreateProduct) {
    ctx.patchState({ submitting: true, error: null });

    return this.createProductUseCase.execute(action.product).pipe(
      tap((product) => {
        ctx.dispatch(new ProductsActions.CreateProductSuccess(product));
      }),
      catchError((error) => {
        ctx.dispatch(new ProductsActions.CreateProductFailure(error.message));
        return throwError(() => error);
      })
    );
  }

  @Action(ProductsActions.CreateProductSuccess)
  createProductSuccess(ctx: StateContext<ProductsStateModel>, action: ProductsActions.CreateProductSuccess) {
    ctx.patchState({
      submitting: false,
      showForm: false,
      error: null,
    });
  }

  @Action(ProductsActions.CreateProductFailure)
  createProductFailure(ctx: StateContext<ProductsStateModel>, action: ProductsActions.CreateProductFailure) {
    ctx.patchState({
      submitting: false,
      error: action.error,
    });
  }

  @Action(ProductsActions.UpdateProduct)
  updateProduct(ctx: StateContext<ProductsStateModel>, action: ProductsActions.UpdateProduct) {
    ctx.patchState({ submitting: true, error: null });

    return this.updateProductUseCase.execute({ id: action.id, product: action.product }).pipe(
      tap((product) => {
        ctx.dispatch(new ProductsActions.UpdateProductSuccess(product));
      }),
      catchError((error) => {
        ctx.dispatch(new ProductsActions.UpdateProductFailure(error.message));
        return throwError(() => error);
      })
    );
  }

  @Action(ProductsActions.UpdateProductSuccess)
  updateProductSuccess(ctx: StateContext<ProductsStateModel>, action: ProductsActions.UpdateProductSuccess) {
    ctx.patchState({
      submitting: false,
      showForm: false,
      selectedProduct: null,
      error: null,
    });
  }

  @Action(ProductsActions.UpdateProductFailure)
  updateProductFailure(ctx: StateContext<ProductsStateModel>, action: ProductsActions.UpdateProductFailure) {
    ctx.patchState({
      submitting: false,
      error: action.error,
    });
  }

  @Action(ProductsActions.DeleteProduct)
  deleteProduct(ctx: StateContext<ProductsStateModel>, action: ProductsActions.DeleteProduct) {
    ctx.patchState({ loading: true, error: null });

    return this.deleteProductUseCase.execute(action.id).pipe(
      tap(() => {
        ctx.dispatch(new ProductsActions.DeleteProductSuccess(action.id));
      }),
      catchError((error) => {
        ctx.dispatch(new ProductsActions.DeleteProductFailure(error.message));
        return throwError(() => error);
      })
    );
  }

  @Action(ProductsActions.DeleteProductSuccess)
  deleteProductSuccess(ctx: StateContext<ProductsStateModel>, action: ProductsActions.DeleteProductSuccess) {
    const state = ctx.getState();
    const products = state.products.filter(p => p.id !== action.id);
    
    ctx.patchState({
      products,
      loading: false,
      error: null,
    });
  }

  @Action(ProductsActions.DeleteProductFailure)
  deleteProductFailure(ctx: StateContext<ProductsStateModel>, action: ProductsActions.DeleteProductFailure) {
    ctx.patchState({
      loading: false,
      error: action.error,
    });
  }

  @Action(ProductsActions.SelectProduct)
  selectProduct(ctx: StateContext<ProductsStateModel>, action: ProductsActions.SelectProduct) {
    ctx.patchState({
      selectedProduct: action.product,
    });
  }

  @Action(ProductsActions.ShowForm)
  showForm(ctx: StateContext<ProductsStateModel>) {
    ctx.patchState({
      showForm: true,
    });
  }

  @Action(ProductsActions.HideForm)
  hideForm(ctx: StateContext<ProductsStateModel>) {
    ctx.patchState({
      showForm: false,
      selectedProduct: null,
    });
  }
}
