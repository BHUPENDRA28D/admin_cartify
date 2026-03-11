import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AdminCustomerService } from '../../services/admin-customer.service';
import { CustomerResponse } from '../../services/admin-models';

@Component({
  selector: 'app-admin-customers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-customers.component.html',
  styleUrl: './admin-customers.component.css'
})
export class AdminCustomersComponent implements OnInit {
  customers: CustomerResponse[] = [];
  errorMessage = '';

  constructor(private customerService: AdminCustomerService) {}

  ngOnInit(): void {
    this.customerService.getAll().subscribe({
      next: (res) => this.customers = res,
      error: (err) => this.errorMessage = err?.error?.message || err?.message || 'Customers could not be loaded.'
    });
  }
}
