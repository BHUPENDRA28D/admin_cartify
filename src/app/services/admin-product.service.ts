import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiResponse, PageResponse, ProductPayload, ProductResponse, ProductStatus } from './admin-models';

@Injectable({ providedIn: 'root' })
export class AdminProductService {
  private readonly baseUrl = 'http://localhost:8080/api/admin/product';

  constructor(private http: HttpClient) {}

  getAll(page = 0, size = 100): Observable<PageResponse<ProductResponse>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http
      .get<ApiResponse<PageResponse<ProductResponse>>>(`${this.baseUrl}/all`, { params })
      .pipe(map((res) => this.unwrap(res)));
  }

  filter(category: string, status: ProductStatus | '', page = 0, size = 100): Observable<PageResponse<ProductResponse>> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (category.trim()) params = params.set('category', category.trim());
    if (status) params = params.set('status', status);
    return this.http
      .get<ApiResponse<PageResponse<ProductResponse>>>(`${this.baseUrl}/filter`, { params })
      .pipe(map((res) => this.unwrap(res)));
  }

  add(payload: ProductPayload): Observable<ProductResponse> {
    return this.http
      .post<ApiResponse<ProductResponse>>(`${this.baseUrl}/add`, payload)
      .pipe(map((res) => this.unwrap(res)));
  }

  update(payload: ProductPayload): Observable<ProductResponse> {
    return this.http
      .put<ApiResponse<ProductResponse>>(`${this.baseUrl}/update`, payload)
      .pipe(map((res) => this.unwrap(res)));
  }

  delete(productId: string, name: string): Observable<string> {
    return this.http
      .put<ApiResponse<string>>(`${this.baseUrl}/delete`, { productId, name })
      .pipe(map((res) => this.unwrap(res)));
  }

  private unwrap<T>(response: ApiResponse<T>): T {
    if (response.error) throw new Error(response.error.message || 'Request failed.');
    if (response.data == null) throw new Error('No data returned from server.');
    return response.data;
  }
}
