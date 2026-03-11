import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminLoginService } from '../../services/admin-login.service';
import { AdminUserService } from '../../services/admin-user.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.css'
})
export class AdminLoginComponent {
  username = '';
  password = '';
  errorMessage = '';
  submitting = false;

  constructor(
    private loginService: AdminLoginService,
    private adminUserService: AdminUserService,
    private router: Router
  ) {}

  login(): void {
    if (!this.username.trim() || !this.password.trim() || this.submitting) {
      this.errorMessage = 'Enter admin email and password.';
      return;
    }

    this.submitting = true;
    this.errorMessage = '';

    this.loginService.login(this.username.trim(), this.password).subscribe({
      next: (res) => {
        this.submitting = false;
        if (res.data?.token) {
          this.adminUserService.setUser(res.data);
          this.router.navigate(['/admin/dashboard'], { replaceUrl: true });
          return;
        }
        this.errorMessage = res.error?.message || 'Admin login failed.';
      },
      error: (err) => {
        this.submitting = false;
        this.errorMessage = err?.error?.error?.message || err?.error?.message || 'Admin login failed.';
      }
    });
  }
}
