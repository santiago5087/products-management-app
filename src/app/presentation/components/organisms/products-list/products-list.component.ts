import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Product } from '../../../../domain/models';
import { ProductCardComponent } from '../../molecules';
import { SpinnerComponent } from '../../atoms';

/**
 * Organism: Products List Component
 * 
 * Displays a grid of product cards with Material Design
 */
@Component({
  selector: 'app-products-list',
  imports: [ProductCardComponent, SpinnerComponent, MatIconModule],
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsListComponent {
  products = input.required<Product[]>();
  loading = input<boolean>(false);
  
  productEditClicked = output<Product>();
  productDeleteClicked = output<Product>();
}
