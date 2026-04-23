import { Injectable, signal } from '@angular/core';

/**
 * Auth Service
 * 
 * Manages JWT token for authenticated requests
 */
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly tokenSignal = signal<string | null>(null);
  
  /**
   * Get current JWT token
   */
  getToken(): string | null {
    return this.tokenSignal();
  }
  
  /**
   * Set JWT token
   */
  setToken(token: string | null): void {
    this.tokenSignal.set(token);
  }
  
  /**
   * Clear JWT token
   */
  clearToken(): void {
    this.tokenSignal.set(null);
  }
  
  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return !!this.tokenSignal();
  }
}
