import { Injectable, inject } from '@angular/core';
import { Store } from '@ngxs/store';
import { AuthState, AuthActions } from '../store';

/**
 * Auth Service
 * 
 * Manages JWT token for authenticated requests using NGXS Store
 */
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly store = inject(Store);
  
  /**
   * Get current JWT token
   */
  getToken(): string | null {
    return this.store.selectSnapshot(AuthState.token);
  }
  
  /**
   * Set JWT token
   */
  setToken(token: string): void {
    this.store.dispatch(new AuthActions.SetToken(token));
  }
  
  /**
   * Clear JWT token
   */
  clearToken(): void {
    this.store.dispatch(new AuthActions.ClearToken());
  }
  
  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return this.store.selectSnapshot(AuthState.isAuthenticated);
  }
}
