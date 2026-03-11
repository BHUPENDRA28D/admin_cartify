import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiResponse, CustomerResponse } from './admin-models';

@Injectable({ providedIn: 'root' })
export class AdminCustomerService {
  private readonly baseUrl = 'http://localhost:8080/api/admin/customer';

  constructor(private http: HttpClient) {}

  getAll(): Observable<CustomerResponse[]> {
    return this.http
      .get<ApiResponse<CustomerResponse[]>>(`${this.baseUrl}/all`)
      .pipe(map((res) => this.unwrap(res)));
  }

  private unwrap<T>(response: ApiResponse<T>): T {
    if (response.error) throw new Error(response.error.message || 'Request failed.');
    if (response.data == null) throw new Error('No data returned from server.');
    return response.data;
  }
}
