import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AdminSession, ApiResponse } from './admin-models';

@Injectable({ providedIn: 'root' })
export class AdminLoginService {
  private readonly baseUrl = 'http://localhost:8080/api/auth/admin';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<ApiResponse<AdminSession>> {
    return this.http.post<ApiResponse<AdminSession>>(`${this.baseUrl}/login`, { username, password });
  }
}
