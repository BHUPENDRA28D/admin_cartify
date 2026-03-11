import { Injectable } from '@angular/core';
import { AdminSession } from './admin-models';

@Injectable({ providedIn: 'root' })
export class AdminUserService {
  private readonly key = 'cartify.admin';
  private user: AdminSession | null = null;

  setUser(data: AdminSession): void {
    this.user = data;
    localStorage.setItem(this.key, JSON.stringify(data));
  }

  getUser(): AdminSession | null {
    if (!this.user) {
      const raw = localStorage.getItem(this.key);
      if (raw) this.user = JSON.parse(raw);
    }
    return this.user;
  }

  getToken(): string | null {
    return this.getUser()?.token ?? null;
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    if (!token) return false;
    try {
      const payload = JSON.parse(atob(token.split('.')[1])) as { exp?: number };
      return !!payload.exp && payload.exp > Math.floor(Date.now() / 1000);
    } catch {
      return false;
    }
  }

  clearUser(): void {
    this.user = null;
    localStorage.removeItem(this.key);
  }

  logout(): void {
    this.clearUser();
    window.location.href = '/admin/login';
  }
}
