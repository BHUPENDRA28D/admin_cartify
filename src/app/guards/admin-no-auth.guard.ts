import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AdminUserService } from '../services/admin-user.service';

export const adminNoAuthGuard: CanActivateFn = () => {
  const adminUserService = inject(AdminUserService);
  const router = inject(Router);

  if (adminUserService.isLoggedIn()) {
    router.navigate(['/admin/dashboard'], { replaceUrl: true });
    return false;
  }

  return true;
};
