import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminProductService } from '../../services/admin-product.service';
import { ProductPayload, ProductResponse, ProductStatus } from '../../services/admin-models';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin-products.component.html',
  styleUrl: './admin-products.component.css'
})
export class AdminProductsComponent implements OnInit {
  statuses: ProductStatus[] = ['ACTIVE', 'INACTIVE'];
  products: ProductResponse[] = [];
  errorMessage = '';
  successMessage = '';
  editing = false;
  loading = false;
  saving = false;

  filterForm = this.fb.group({
    category: [''],
    status: ['' as ProductStatus | '']
  });

  productForm = this.fb.group({
    productId: [''],
    name: ['', [Validators.required, Validators.maxLength(50), Validators.pattern(/.*\S.*/)]],
    imageUrl: ['', [Validators.maxLength(500)]],
    price: [0, [Validators.required, Validators.min(0.01), Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
    category: ['', [Validators.required, Validators.maxLength(50), Validators.pattern(/.*\S.*/)]],
    description: ['', [Validators.required, Validators.maxLength(200), Validators.pattern(/.*\S.*/)]],
    quantity: [0, [Validators.required, Validators.min(0), Validators.pattern(/^\d+$/)]],
    status: ['ACTIVE' as ProductStatus, Validators.required]
  });

  constructor(private fb: FormBuilder, private productService: AdminProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.errorMessage = '';
    this.productService.getAll().subscribe({
      next: (res) => {
        this.products = res.content;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err?.message || 'Products could not be loaded.';
        this.loading = false;
      }
    });
  }

  applyFilter(): void {
    if (this.loading) return;
    this.loading = true;
    this.errorMessage = '';
    const category = (this.filterForm.value.category || '').trim();
    const status = this.filterForm.value.status || '';

    this.productService.filter(category, status).subscribe({
      next: (res) => {
        this.products = res.content;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err?.message || 'Filter failed.';
        this.loading = false;
      }
    });
  }

  editProduct(product: ProductResponse): void {
    this.editing = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.productForm.patchValue(product);
  }

  resetForm(): void {
    this.editing = false;
    this.productForm.reset({
      productId: '',
      name: '',
      imageUrl: '',
      price: 0,
      category: '',
      description: '',
      quantity: 0,
      status: 'ACTIVE'
    });
  }

  save(): void {
    if (this.productForm.invalid || this.saving) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.saving = true;
    this.errorMessage = '';
    this.successMessage = '';

    const raw = this.productForm.getRawValue();
    const payload: ProductPayload = {
      productId: raw.productId || undefined,
      name: raw.name!.trim(),
      imageUrl: raw.imageUrl?.trim() || '',
      price: Number(raw.price),
      category: raw.category!.trim(),
      description: raw.description!.trim(),
      quantity: Number(raw.quantity),
      status: raw.status!
    };

    const request = this.editing ? this.productService.update(payload) : this.productService.add(payload);

    request.subscribe({
      next: () => {
        this.successMessage = this.editing ? 'Product updated successfully.' : 'Product added successfully.';
        this.saving = false;
        this.resetForm();
        this.loadProducts();
      },
      error: (err) => {
        this.successMessage = '';
        this.errorMessage = err?.message || 'Save failed.';
        this.saving = false;
      }
    });
  }

  remove(product: ProductResponse): void {
    if (this.saving) return;
    this.productService.delete(product.productId, product.name).subscribe({
      next: () => {
        this.successMessage = 'Product deleted successfully.';
        this.errorMessage = '';
        this.loadProducts();
      },
      error: (err) => {
        this.successMessage = '';
        this.errorMessage = err?.message || 'Delete failed.';
      }
    });
  }
}
