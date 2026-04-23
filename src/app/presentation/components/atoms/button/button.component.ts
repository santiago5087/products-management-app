import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'success';

/**
 * Atom: Button Component
 * 
 * Reusable button with Material Design styling
 */
@Component({
  selector: 'app-button',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  variant = input<ButtonVariant>('primary');
  type = input<'button' | 'submit' | 'reset'>('button');
  disabled = input<boolean>(false);
  icon = input<string>('');
  
  clicked = output<Event>();

  getColor(): 'primary' | 'warn' | undefined {
    switch (this.variant()) {
      case 'primary':
        return 'primary';
      case 'danger':
        return 'warn';
      case 'secondary':
      case 'success':
      default:
        return undefined;
    }
  }
}
