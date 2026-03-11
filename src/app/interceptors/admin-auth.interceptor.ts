import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AdminUserService } from '../services/admin-user.service';

export const adminAuthInterceptor: HttpInterceptorFn = (req, next) => {
  const adminUserService = inject(AdminUserService);
  const token = adminUserService.getToken();
  const isAdminRequest = req.url.includes('/api/admin') || req.url.includes('/api/auth/admin');

  let authReq = req;
  if (isAdminRequest && token && !req.url.includes('/api/auth/admin/login')) {
    authReq = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && isAdminRequest) {
        adminUserService.logout();
      }
      return throwError(() => error);
    })
  );
};
