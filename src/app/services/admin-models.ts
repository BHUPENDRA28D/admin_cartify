export interface ApiError {
  message?: string;
  status?: string;
  errorList?: string[];
}

export interface ApiResponse<T> {
  data?: T | null;
  error?: ApiError | null;
}

export interface AdminSession {
  name: string;
  message: string;
  token: string;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export type ProductStatus = 'ACTIVE' | 'INACTIVE';
export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'IN_TRANSIT' | 'DELIVERED' | 'CANCELLED';

export interface ProductResponse {
  productId: string;
  name: string;
  imageUrl: string;
  price: number;
  category: string;
  description: string;
  quantity: number;
  status: ProductStatus;
}

export interface ProductPayload {
  productId?: string;
  name: string;
  imageUrl: string;
  price: number;
  category: string;
  description: string;
  quantity: number;
  status: ProductStatus;
}

export interface OrderItemResponse {
  productName?: string;
  category?: string;
  quantity: number;
  price: number;
}

export interface OrderResponse {
  orderId: string;
  items: OrderItemResponse[];
  orderDate: string;
  arrivingDate: string;
  shippingAddress: string;
  status: OrderStatus;
}

export interface CustomerResponse {
  customerId: string;
  name: string;
  country: string;
  state: string;
  city: string;
  address1: string;
  address2: string;
  zipCode: string;
  phone: string;
  email: string;
}

export interface FeedbackResponse {
  orderId: string;
  customerId: string;
  description: string;
  rating: number;
  createdAt: string;
}
