import { ChangeDetectionStrategy, Component, effect, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Product, CreateProductDto, UpdateProductDto } from '../../../../domain/models';
import { ButtonComponent } from '../../atoms';

/**
 * Molecule: Product Form Component
 * 
 * Form for creating and editing products with Material Design
 */
@Component({
  selector: 'app-product-form',
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    MatIconModule,
    ButtonComponent,
  ],
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductFormComponent {
  private readonly fb = new FormBuilder();
  
  product = input<Product | null>(null);
  isSubmitting = input<boolean>(false);
  
  submitted = output<CreateProductDto | UpdateProductDto>();
  cancelled = output<void>();
  
  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
    price: [0, [Validators.required, Validators.min(0)]],
    stock: [0, [Validators.required, Validators.min(0)]],
  });
  
  constructor() {
    effect(() => {
      const product = this.product();
      if (product) {
        this.form.patchValue({
          name: product.name,
          description: product.description,
          price: product.price,
          stock: product.stock,
        });
      }
    });
  }
  
  handleSubmit(): void {
    if (this.form.valid) {
      this.submitted.emit(this.form.value as CreateProductDto);
    }
  }
  
  getErrorMessage(controlName: string): string {
    const control = this.form.get(controlName);
    if (!control) return '';
    
    if (control.hasError('required')) {
      return 'Este campo es requerido';
    }
    if (control.hasError('minlength')) {
      const minLength = control.getError('minlength').requiredLength;
      return `Mínimo ${minLength} caracteres`;
    }
    if (control.hasError('maxlength')) {
      const maxLength = control.getError('maxlength').requiredLength;
      return `Máximo ${maxLength} caracteres`;
    }
    if (control.hasError('min')) {
      return 'El valor debe ser mayor o igual a 0';
    }
    
    return '';
  }
}
