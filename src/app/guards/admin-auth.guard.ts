import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AdminUserService } from '../services/admin-user.service';

export const adminAuthGuard: CanActivateFn = () => {
  const adminUserService = inject(AdminUserService);
  const router = inject(Router);

  if (adminUserService.isLoggedIn()) return true;

  router.navigate(['/admin/login']);
  return false;
};
