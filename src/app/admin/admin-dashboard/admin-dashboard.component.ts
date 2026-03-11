import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { AdminCustomerService } from '../../services/admin-customer.service';
import { AdminFeedbackService } from '../../services/admin-feedback.service';
import { AdminOrderService } from '../../services/admin-order.service';
import { AdminProductService } from '../../services/admin-product.service';
import { ProductResponse, ProductStatus } from '../../services/admin-models';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent implements OnInit {
  loading = true;
  loadingProducts = false;
  errorMessage = '';
  summary = { products: 0, orders: 0, customers: 0, feedback: 0 };
  statuses: ProductStatus[] = ['ACTIVE', 'INACTIVE'];
  categoryFilter = '';
  statusFilter: ProductStatus | '' = '';
  products: ProductResponse[] = [];

  constructor(
    private productService: AdminProductService,
    private orderService: AdminOrderService,
    private customerService: AdminCustomerService,
    private feedbackService: AdminFeedbackService
  ) {}

  ngOnInit(): void {
    forkJoin({
      products: this.productService.getAll(),
      orders: this.orderService.getAll(),
      customers: this.customerService.getAll(),
      feedback: this.feedbackService.getAll()
    }).subscribe({
      next: (res) => {
        this.summary.products = res.products.totalElements;
        this.summary.orders = res.orders.totalElements;
        this.summary.customers = res.customers.length;
        this.summary.feedback = res.feedback.length;
        this.products = res.products.content;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err?.message || 'Dashboard could not be loaded.';
        this.loading = false;
      }
    });
  }

  applyFilter(): void {
    this.loadingProducts = true;
    this.errorMessage = '';

    this.productService.filter(this.categoryFilter.trim(), this.statusFilter).subscribe({
      next: (res) => {
        this.products = res.content;
        this.loadingProducts = false;
      },
      error: (err) => {
        this.errorMessage = err?.message || 'Product filter failed.';
        this.loadingProducts = false;
      }
    });
  }

  resetFilter(): void {
    this.categoryFilter = '';
    this.statusFilter = '';
    this.applyFilter();
  }
}
