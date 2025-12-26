// src/types/index.ts
export interface User {
  id: number;
  username: string;
  phone: string | null;
  email: string;
  nickname: string;
  avatar: string | null;
  role: 'CUSTOMER' | 'KITCHEN_STAFF' | 'ADMIN';
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
}

export interface Dish {
  id: number;
  name: string;
  categoryId: number;
  price: number;
  description: string;
  imageUrl: string;
  stock: number;
  preparationTime: number;
  isAvailable: boolean;
  isPopular: boolean;
  createdAt: string;
}

export interface Category {
  id: number;
  name: string;
  description: string;
  sortOrder: number;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Order {
  id: number;
  userId: number;
  orderNumber: string;
  tableNumber: string;
  specialInstructions: string;
  status: 'PENDING' | 'CONFIRMED' | 'PREPARING' | 'READY' | 'COMPLETED' | 'CANCELLED';
  totalAmount: number;
  createdAt: string;
  items: OrderItem[];
}

export interface OrderItem {
  id: number;
  dishId: number;
  dishName: string;
  quantity: number;
  price: number;
  specialInstructions: string;
  status: 'PENDING' | 'PREPARING' | 'READY' | 'SERVED';
}

export interface CartItem {
  id: number;
  dishId: number;
  name: string;
  price: number;
  quantity: number;
  specialInstructions?: string;
}

export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
}