import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { Product, CreateProductDto, UpdateProductDto, PaginationMeta } from '../../../domain/models';
import { ProductsState, ProductsActions } from '../../../core/store';
import { ProductsListComponent, ToolbarComponent, FooterComponent } from '../../components/organisms';
import { ProductFormComponent, DeleteConfirmDialogComponent, JwtInputComponent, PaginatorComponent } from '../../components/molecules';
import { AsyncPipe } from '@angular/common';

/**
 * Smart Component: Products Page
 * 
 * Main page for managing products (CRUD operations) with NGXS state management and pagination
 */
@Component({
  selector: 'app-products-page',
  imports: [
    MatSnackBarModule,
    MatDialogModule,
    ProductsListComponent,
    ProductFormComponent,
    ToolbarComponent,
    FooterComponent,
    JwtInputComponent,
    PaginatorComponent,
    AsyncPipe,
  ],
  templateUrl: './products-page.component.html',
  styleUrls: ['./products-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsPageComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly snackBar = inject(MatSnackBar);
  private readonly dialog = inject(MatDialog);
  
  // Observables from store
  products$: Observable<Product[]> = this.store.select(ProductsState.products);
  selectedProduct$: Observable<Product | null> = this.store.select(ProductsState.selectedProduct);
  isLoading$: Observable<boolean> = this.store.select(ProductsState.loading);
  isSubmitting$: Observable<boolean> = this.store.select(ProductsState.submitting);
  showForm$: Observable<boolean> = this.store.select(ProductsState.showForm);
  pagination$: Observable<PaginationMeta> = this.store.select(ProductsState.pagination);
  
  ngOnInit(): void {
    // Load first page with default limit
    this.store.dispatch(new ProductsActions.LoadPaginatedProducts({ page: 1, limit: 10 }));
  }
  
  handleCreateClick(): void {
    this.store.dispatch(new ProductsActions.SelectProduct(null));
    this.store.dispatch(new ProductsActions.ShowForm());
  }
  
  handleEditClick(product: Product): void {
    this.store.dispatch(new ProductsActions.SelectProduct(product));
    this.store.dispatch(new ProductsActions.ShowForm());
  }
  
  handleFormSubmit(formData: CreateProductDto | UpdateProductDto): void {
    const selectedProduct = this.store.selectSnapshot(ProductsState.selectedProduct);
    
    if (selectedProduct) {
      // Update existing product
      this.store.dispatch(new ProductsActions.UpdateProduct(selectedProduct.id, formData))
        .subscribe({
          next: () => {
            this.showSuccess('Producto actualizado exitosamente');
            // Reload current page to reflect changes and maintain pagination
            const currentPage = this.store.selectSnapshot(ProductsState.currentPage);
            const pageSize = this.store.selectSnapshot(ProductsState.pageSize);
            this.store.dispatch(new ProductsActions.LoadPaginatedProducts({ page: currentPage, limit: pageSize }));
          },
          error: (error) => {
            const errorMessage = this.getErrorMessage(error);
            this.showError(errorMessage);
          },
        });
    } else {
      // Create new product
      this.store.dispatch(new ProductsActions.CreateProduct(formData as CreateProductDto))
        .subscribe({
          next: () => {
            this.showSuccess('Producto creado exitosamente');
            // Reload current page to show the new product (respecting pagination)
            const currentPage = this.store.selectSnapshot(ProductsState.currentPage);
            const pageSize = this.store.selectSnapshot(ProductsState.pageSize);
            this.store.dispatch(new ProductsActions.LoadPaginatedProducts({ page: currentPage, limit: pageSize }));
          },
          error: (error) => {
            const errorMessage = this.getErrorMessage(error);
            this.showError(errorMessage);
          },
        });
    }
  }
  
  handleFormCancel(): void {
    this.store.dispatch(new ProductsActions.HideForm());
  }
  
  handleDeleteClick(product: Product): void {
    const dialogRef = this.dialog.open(DeleteConfirmDialogComponent, {
      width: '400px',
      data: { productName: product.name },
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        this.store.dispatch(new ProductsActions.DeleteProduct(product.id))
          .subscribe({
            next: () => {
              this.showSuccess('Producto eliminado exitosamente');
              // Reload current page after deletion
              const currentPage = this.store.selectSnapshot(ProductsState.currentPage);
              const pageSize = this.store.selectSnapshot(ProductsState.pageSize);
              this.store.dispatch(new ProductsActions.LoadPaginatedProducts({ page: currentPage, limit: pageSize }));
            },
            error: (error) => {
              const errorMessage = this.getErrorMessage(error);
              this.showError(errorMessage);
            },
          });
      }
    });
  }

  handlePageChange(params: { page: number; limit: number }): void {
    this.store.dispatch(new ProductsActions.LoadPaginatedProducts(params));
  }

  /**
   * Extract user-friendly error message from error object
   */
  private getErrorMessage(error: any): string {
    // Check for 401 Unauthorized
    if (error.status === 401 || error.error?.statusCode === 401) {
      return 'No autorizado. Por favor, ingresa un token JWT válido.';
    }

    // Check for 403 Forbidden
    if (error.status === 403 || error.error?.statusCode === 403) {
      return 'Acceso denegado. No tienes permisos para realizar esta acción.';
    }

    // Check for specific error message from backend
    if (error.error?.message) {
      return typeof error.error.message === 'string' 
        ? error.error.message 
        : Array.isArray(error.error.message) 
          ? error.error.message.join(', ')
          : 'Error al procesar la solicitud.';
    }

    // Check for generic error message
    if (error.message) {
      return error.message;
    }

    // Default error message
    return 'Error al procesar la solicitud. Por favor, intenta de nuevo.';
  }
  
  private showSuccess(message: string): void {
    this.snackBar.open(message, 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: ['success-snackbar'],
    });
  }
  
  private showError(message: string): void {
    this.snackBar.open(message, 'Cerrar', {
      duration: 5000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: ['error-snackbar'],
    });
  }
}
