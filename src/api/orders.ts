// src/api/orders.ts
import api from './axiosConfig';
import { ApiResponse, Order } from '../types';

export const ordersApi = {
  // 创建订单
  createOrder: (data: {
    userId: number;
    tableNumber: string;
    specialInstructions: string;
    items: Array<{
      dishId: number;
      quantity: number;
      specialInstructions?: string;
    }>;
  }) => api.post<ApiResponse<Order>>('/api/orders', data),

  // 获取订单详情
  getOrder: (orderId: string) => api.get<ApiResponse<Order>>(`/api/orders/${orderId}`),

  // 获取用户订单列表
  getUserOrders: (userId: string) => api.get<ApiResponse<Order[]>>(`/api/orders/user/${userId}`),

  // 更新订单状态
  updateOrderStatus: (orderId: string, status: string, cancelledReason?: string) =>
    api.put<ApiResponse<Order>>(`/api/orders/${orderId}/status`, { status, cancelledReason }),

  // 获取后厨订单队列
  getKitchenOrders: () => api.get<ApiResponse<Order[]>>('/api/kitchen/orders'),

  // 获取等待制作的订单
  getWaitingOrders: () => api.get<ApiResponse<Order[]>>('/api/kitchen/orders/waiting'),

  // 获取正在制作的订单
  getPreparingOrders: () => api.get<ApiResponse<Order[]>>('/api/kitchen/orders/preparing'),

  // 开始制作订单
  startOrder: (orderId: string) => api.post<ApiResponse<Order>>(`/api/kitchen/orders/${orderId}/start`),

  // 标记订单为已出餐
  markOrderReady: (orderId: string) => api.post<ApiResponse<Order>>(`/api/kitchen/orders/${orderId}/ready`),
};