import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { Product } from '../../../../domain/models';
import { ButtonComponent } from '../../atoms';

/**
 * Molecule: Product Card Component
 * 
 * Displays product information in a Material Design card
 */
@Component({
  selector: 'app-product-card',
  imports: [
    CurrencyPipe,
    DatePipe,
    MatCardModule,
    MatChipsModule,
    MatIconModule,
    MatDividerModule,
    ButtonComponent,
  ],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCardComponent {
  product = input.required<Product>();
  
  editClicked = output<Product>();
  deleteClicked = output<Product>();
}
