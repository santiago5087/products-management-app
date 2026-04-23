import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { ButtonComponent } from '../../atoms/button/button.component';

/**
 * Organism: App Toolbar Component
 * 
 * Reusable application toolbar with Material Design
 */
@Component({
  selector: 'app-toolbar',
  imports: [MatToolbarModule, MatIconModule, ButtonComponent],
  templateUrl: './app-toolbar.component.html',
  styleUrls: ['./app-toolbar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppToolbarComponent {
  title = input.required<string>();
  subtitle = input<string>('');
  icon = input<string>('menu');
  showActionButton = input<boolean>(false);
  actionButtonText = input<string>('');
  actionButtonIcon = input<string>('');
  
  actionClicked = output<void>();
}
