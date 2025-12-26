// src/api/auth.ts
import api from './axiosConfig';
import { ApiResponse, User } from '../types';

export const authApi = {
  // 用户注册
  register: (data: {
    username: string;
    password: string;
    phone: string;
    email: string;
    nickname: string;
  }) => api.post<ApiResponse<User>>('/api/auth/register', data),

  // 用户登录
  login: (username: string, password: string) =>
    api.post<ApiResponse<{ token: string; user: User }>>('/api/auth/login', { username, password }),

  // 获取用户信息
  getCurrentUser: () => api.get<ApiResponse<User>>('/api/users/me'),

  // 更新用户信息
  updateUser: (userId: string, data: Partial<User>) =>
    api.put<ApiResponse<User>>(`/api/users/${userId}`, data),
};