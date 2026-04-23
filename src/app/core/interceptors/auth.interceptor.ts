import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services';

/**
 * Auth Interceptor
 * 
 * Adds JWT token to Authorization header for authenticated requests
 * Only applies to POST, PUT, and DELETE methods
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();
  
  // Only add token for POST, PUT, DELETE requests
  const requiresAuth = ['POST', 'PUT', 'DELETE'].includes(req.method);
  
  if (requiresAuth && token) {
    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
    return next(authReq);
  }
  
  return next(req);
};
