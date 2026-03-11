import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminFeedbackService } from '../../services/admin-feedback.service';
import { FeedbackResponse } from '../../services/admin-models';

@Component({
  selector: 'app-admin-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-feedback.component.html',
  styleUrl: './admin-feedback.component.css'
})
export class AdminFeedbackComponent implements OnInit {
  feedbackList: FeedbackResponse[] = [];
  selectedOrderId = '';
  singleFeedback: FeedbackResponse | null = null;
  errorMessage = '';
  loading = false;

  constructor(private feedbackService: AdminFeedbackService) {}

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll(): void {
    this.loading = true;
    this.errorMessage = '';
    this.singleFeedback = null;
    this.selectedOrderId = this.selectedOrderId.trim().toUpperCase();

    this.feedbackService.getAll().subscribe({
      next: (res) => {
        this.feedbackList = res;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err?.message || 'Feedback could not be loaded.';
        this.loading = false;
      }
    });
  }

  search(): void {
    const orderId = this.selectedOrderId.trim().toUpperCase();
    this.selectedOrderId = orderId;

    if (!orderId) {
      this.loadAll();
      return;
    }

    if (!/^ORD[A-Z0-9]+$/.test(orderId)) {
      this.errorMessage = 'Enter a valid order ID in ORD format.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.feedbackService.getByOrderId(orderId).subscribe({
      next: (res) => {
        this.singleFeedback = res;
        this.feedbackList = [];
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err?.message || 'Feedback not found.';
        this.loading = false;
      }
    });
  }
}
