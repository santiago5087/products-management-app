import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../../../core/services';

/**
 * JWT Input Component
 * 
 * Component for entering JWT token for authenticated requests
 */
@Component({
  selector: 'app-jwt-input',
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
  ],
  templateUrl: './jwt-input.component.html',
  styleUrls: ['./jwt-input.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class JwtInputComponent {
  private readonly authService = inject(AuthService);
  
  tokenInput = signal<string>('');
  showToken = signal<boolean>(false);
  
  onSaveToken(): void {
    const token = this.tokenInput().trim();
    if (token) {
      this.authService.setToken(token);
    }
  }
  
  onClearToken(): void {
    this.tokenInput.set('');
    this.authService.clearToken();
  }
  
  toggleShowToken(): void {
    this.showToken.update(show => !show);
  }
}
