import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminOrderService } from '../../services/admin-order.service';
import { OrderResponse, OrderStatus } from '../../services/admin-models';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-orders.component.html',
  styleUrl: './admin-orders.component.css'
})
export class AdminOrdersComponent implements OnInit {
  statuses: OrderStatus[] = ['PENDING', 'CONFIRMED', 'IN_TRANSIT', 'DELIVERED', 'CANCELLED'];
  orders: OrderResponse[] = [];
  errorMessage = '';
  successMessage = '';

  constructor(private orderService: AdminOrderService) {}

  ngOnInit(): void {
    this.orderService.getAll().subscribe({
      next: (res) => this.orders = res.content,
      error: (err) => this.errorMessage = err?.error?.message || err?.message || 'Orders could not be loaded.'
    });
  }

  update(order: OrderResponse): void {
    this.orderService.updateStatus(order.orderId, order.status).subscribe({
      next: () => {
        this.successMessage = `Order ${order.orderId} updated successfully.`;
        this.errorMessage = '';
      },
      error: (err) => {
        this.successMessage = '';
        this.errorMessage = err?.error?.message || err?.message || 'Order update failed.';
      }
    });
  }
}
