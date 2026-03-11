import { Routes } from '@angular/router';
import { AdminLoginComponent } from './admin/admin-login/admin-login.component';
import { AdminShellComponent } from './admin/admin-shell/admin-shell.component';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard.component';
import { AdminProductsComponent } from './admin/admin-products/admin-products.component';
import { AdminOrdersComponent } from './admin/admin-orders/admin-orders.component';
import { AdminCustomersComponent } from './admin/admin-customers/admin-customers.component';
import { AdminFeedbackComponent } from './admin/admin-feedback/admin-feedback.component';
import { adminAuthGuard } from './guards/admin-auth.guard';
import { adminNoAuthGuard } from './guards/admin-no-auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'admin/login' },
  { path: 'admin/login', component: AdminLoginComponent, canActivate: [adminNoAuthGuard] },
  {
    path: 'admin',
    component: AdminShellComponent,
    canActivate: [adminAuthGuard],
    children: [
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'products', component: AdminProductsComponent },
      { path: 'orders', component: AdminOrdersComponent },
      { path: 'customers', component: AdminCustomersComponent },
      { path: 'feedback', component: AdminFeedbackComponent },
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' }
    ]
  },
  { path: '**', redirectTo: 'admin/login' }
];
