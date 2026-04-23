import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { Product, CreateProductDto, UpdateProductDto } from '../../../domain/models';
import {
  GetAllProductsUseCase,
  CreateProductUseCase,
  UpdateProductUseCase,
  DeleteProductUseCase,
} from '../../../domain/usecases';
import { ProductsListComponent, AppToolbarComponent } from '../../components/organisms';
import { ProductFormComponent, DeleteConfirmDialogComponent, JwtInputComponent } from '../../components/molecules';

/**
 * Smart Component: Products Page
 * 
 * Main page for managing products (CRUD operations) with Material Design
 */
@Component({
  selector: 'app-products-page',
  imports: [
    MatSnackBarModule,
    MatDialogModule,
    ProductsListComponent,
    ProductFormComponent,
    AppToolbarComponent,
    JwtInputComponent,
  ],
  templateUrl: './products-page.component.html',
  styleUrls: ['./products-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsPageComponent implements OnInit {
  private readonly getAllProductsUseCase = inject(GetAllProductsUseCase);
  private readonly createProductUseCase = inject(CreateProductUseCase);
  private readonly updateProductUseCase = inject(UpdateProductUseCase);
  private readonly deleteProductUseCase = inject(DeleteProductUseCase);
  private readonly snackBar = inject(MatSnackBar);
  private readonly dialog = inject(MatDialog);
  
  // State
  products = signal<Product[]>([]);
  isLoading = signal<boolean>(false);
  isSubmitting = signal<boolean>(false);
  showForm = signal<boolean>(false);
  selectedProduct = signal<Product | null>(null);
  
  ngOnInit(): void {
    this.loadProducts();
  }
  
  loadProducts(): void {
    this.isLoading.set(true);
    
    this.getAllProductsUseCase.execute().subscribe({
      next: (products) => {
        this.products.set(products);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.showError('Error al cargar los productos. Por favor, intenta de nuevo.');
        this.isLoading.set(false);
        console.error('Error loading products:', err);
      },
    });
  }
  
  handleCreateClick(): void {
    this.selectedProduct.set(null);
    this.showForm.set(true);
  }
  
  handleEditClick(product: Product): void {
    this.selectedProduct.set(product);
    this.showForm.set(true);
  }
  
  handleFormSubmit(formData: CreateProductDto | UpdateProductDto): void {
    this.isSubmitting.set(true);
    
    const product = this.selectedProduct();
    
    if (product) {
      // Update existing product
      this.updateProductUseCase.execute({ id: product.id, product: formData }).subscribe({
        next: () => {
          this.showSuccess('Producto actualizado exitosamente');
          this.isSubmitting.set(false);
          this.showForm.set(false);
          this.selectedProduct.set(null);
          this.loadProducts();
        },
        error: (err) => {
          this.showError('Error al actualizar el producto. Por favor, intenta de nuevo.');
          this.isSubmitting.set(false);
          console.error('Error updating product:', err);
        },
      });
    } else {
      // Create new product
      this.createProductUseCase.execute(formData as CreateProductDto).subscribe({
        next: () => {
          this.showSuccess('Producto creado exitosamente');
          this.isSubmitting.set(false);
          this.showForm.set(false);
          this.loadProducts();
        },
        error: (err) => {
          this.showError('Error al crear el producto. Por favor, intenta de nuevo.');
          this.isSubmitting.set(false);
          console.error('Error creating product:', err);
        },
      });
    }
  }
  
  handleFormCancel(): void {
    this.showForm.set(false);
    this.selectedProduct.set(null);
  }
  
  handleDeleteClick(product: Product): void {
    const dialogRef = this.dialog.open(DeleteConfirmDialogComponent, {
      width: '400px',
      data: { productName: product.name },
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        this.isLoading.set(true);
        
        this.deleteProductUseCase.execute(product.id).subscribe({
          next: () => {
            this.showSuccess('Producto eliminado exitosamente');
            this.isLoading.set(false);
            this.loadProducts();
          },
          error: (err) => {
            this.showError('Error al eliminar el producto. Por favor, intenta de nuevo.');
            this.isLoading.set(false);
            console.error('Error deleting product:', err);
          },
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
