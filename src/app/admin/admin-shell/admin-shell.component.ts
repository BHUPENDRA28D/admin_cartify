import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AdminUserService } from '../../services/admin-user.service';

@Component({
  selector: 'app-admin-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-shell.component.html',
  styleUrl: './admin-shell.component.css'
})
export class AdminShellComponent {
  constructor(private adminUserService: AdminUserService, private router: Router) {}

  get adminName(): string {
    return this.adminUserService.getUser()?.name || 'Admin';
  }

  logout(): void {
    this.adminUserService.clearUser();
    this.router.navigate(['/admin/login'], { replaceUrl: true });
  }
}
