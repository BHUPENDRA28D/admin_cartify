import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiResponse, FeedbackResponse } from './admin-models';

@Injectable({ providedIn: 'root' })
export class AdminFeedbackService {
  private readonly baseUrl = 'http://localhost:8080/api/admin/feedback';

  constructor(private http: HttpClient) {}

  getAll(): Observable<FeedbackResponse[]> {
    return this.http
      .get<ApiResponse<FeedbackResponse[]>>(`${this.baseUrl}/all`)
      .pipe(map((res) => this.unwrap(res)));
  }

  getByOrderId(orderId: string): Observable<FeedbackResponse> {
    return this.http
      .get<ApiResponse<FeedbackResponse>>(`${this.baseUrl}/${orderId}`)
      .pipe(map((res) => this.unwrap(res)));
  }

  private unwrap<T>(response: ApiResponse<T>): T {
    if (response.error) throw new Error(response.error.message || 'Request failed.');
    if (response.data == null) throw new Error('No data returned from server.');
    return response.data;
  }
}
