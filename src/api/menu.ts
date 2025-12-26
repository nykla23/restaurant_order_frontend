// src/api/menu.ts
import axios from 'axios';
import api from './axiosConfig';
import { ApiResponse, Dish, Category } from '../types';

export const menuApi = {
  // 获取所有分类
  getCategories: () => api.get<ApiResponse<Category[]>>('/api/categories'),

  // 获取所有菜品
  getDishes: (params?: { categoryId?: string; keyword?: string }) =>
    api.get<ApiResponse<Dish[]>>('/api/dishes', { params }),

  // 获取菜品详情
  getDish: (dishId: string) => api.get<ApiResponse<Dish>>(`/api/dishes/${dishId}`),

  // 获取热门菜品
  getPopularDishes: () => api.get<ApiResponse<Dish[]>>('/api/dishes/popular'),

  // 搜索菜品
  searchDishes: (keyword: string) =>
    api.get<ApiResponse<Dish[]>>('/api/dishes/search', { params: { keyword } }),

  // 获取分类菜品
  getCategoryDishes: (categoryId: string) =>
    api.get<ApiResponse<Dish[]>>(`/api/dishes/category/${categoryId}`),

  // 创建菜品
  createDish: (data: Omit<Dish, 'id' | 'createdAt'>) =>
    api.post<ApiResponse<Dish>>('/api/dishes', data),

  // 更新菜品
  updateDish: (dishId: string, data: Partial<Dish>) =>
    api.put<ApiResponse<Dish>>(`/api/dishes/${dishId}`, data),
};