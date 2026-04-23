import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Store } from '@ngxs/store';
import { AuthState, AuthActions } from '../../../../core/store';
import { Observable } from 'rxjs';

/**
 * JWT Input Component
 * 
 * Component for entering JWT token for authenticated requests using NGXS Store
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
  private readonly store = inject(Store);
  
  tokenInput = signal<string>('');
  showToken = signal<boolean>(false);
  
  // Observable from store
  isAuthenticated$: Observable<boolean> = this.store.select(AuthState.isAuthenticated);
  
  onSaveToken(): void {
    const token = this.tokenInput().trim();
    if (token) {
      this.store.dispatch(new AuthActions.SetToken(token));
    }
  }
  
  onClearToken(): void {
    this.tokenInput.set('');
    this.store.dispatch(new AuthActions.ClearToken());
  }
  
  toggleShowToken(): void {
    this.showToken.update(show => !show);
  }
}
