import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { Product, CreateProductDto, UpdateProductDto } from '../../../domain/models';
import { ProductsState, ProductsActions } from '../../../core/store';
import { ProductsListComponent, ToolbarComponent, FooterComponent } from '../../components/organisms';
import { ProductFormComponent, DeleteConfirmDialogComponent, JwtInputComponent } from '../../components/molecules';
import { AsyncPipe } from '@angular/common';

/**
 * Smart Component: Products Page
 * 
 * Main page for managing products (CRUD operations) with NGXS state management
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
  
  ngOnInit(): void {
    this.store.dispatch(new ProductsActions.LoadProducts());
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
          next: () => this.showSuccess('Producto actualizado exitosamente'),
          error: () => this.showError('Error al actualizar el producto. Por favor, intenta de nuevo.'),
        });
    } else {
      // Create new product
      this.store.dispatch(new ProductsActions.CreateProduct(formData as CreateProductDto))
        .subscribe({
          next: () => this.showSuccess('Producto creado exitosamente'),
          error: () => this.showError('Error al crear el producto. Por favor, intenta de nuevo.'),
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
            next: () => this.showSuccess('Producto eliminado exitosamente'),
            error: () => this.showError('Error al eliminar el producto. Por favor, intenta de nuevo.'),
          });
      }
    });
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
