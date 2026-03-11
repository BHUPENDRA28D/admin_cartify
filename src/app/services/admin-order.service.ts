import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiResponse, OrderResponse, OrderStatus, PageResponse } from './admin-models';

@Injectable({ providedIn: 'root' })
export class AdminOrderService {
  private readonly baseUrl = 'http://localhost:8080/api/admin/order';

  constructor(private http: HttpClient) {}

  getAll(page = 0, size = 100): Observable<PageResponse<OrderResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http
      .get<ApiResponse<PageResponse<OrderResponse>>>(`${this.baseUrl}/all`, { params })
      .pipe(map((res) => this.unwrap(res)));
  }

  updateStatus(orderId: string, status: OrderStatus): Observable<OrderResponse> {
    return this.http
      .put<ApiResponse<OrderResponse>>(`${this.baseUrl}/update`, { orderId, status })
      .pipe(map((res) => this.unwrap(res)));
  }

  private unwrap<T>(response: ApiResponse<T>): T {
    if (response.error) throw new Error(response.error.message || 'Request failed.');
    if (response.data == null) throw new Error('No data returned from server.');
    return response.data;
  }
}
