// src/App.tsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { store } from './store/store';
import { queryClient } from './api/queryClient';
import { MainLayout } from './components/layout/Layout';
import { PrivateRoute } from './components/auth/PrivateRoute';

// 使用 React.lazy 进行代码分割
const LoginPage = React.lazy(() => import('./features/auth/LoginPage'));
const RegisterPage = React.lazy(() => import('./features/auth/RegisterPage'));
const MenuPage = React.lazy(() => import('./features/menu/MenuPage'));
const CartPage = React.lazy(() => import('./features/cart/CartPage'));
const OrderPage = React.lazy(() => import('./features/orders/OrderPage'));
const KitchenDashboard = React.lazy(() => import('./features/kitchen/KitchenDashboard'));

function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ConfigProvider locale={zhCN}>
          <BrowserRouter>
            <React.Suspense fallback={<div>加载中...</div>}>
              <Routes>
                {/* 公共路由 */}
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                {/* 需要认证的路由 */}
                <Route element={<PrivateRoute />}>
                  <Route element={<MainLayout />}>
                    {/* 顾客路由 */}
                    <Route path="/" element={<MenuPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/orders" element={<OrderPage />} />
                    <Route path="/orders/:orderId" element={<div>订单详情</div>} />
                    
                    {/* 后厨路由 */}
                    <Route 
                      path="/kitchen" 
                      element={
                        <PrivateRoute roles={['KITCHEN_STAFF', 'ADMIN']}>
                          <KitchenDashboard />
                        </PrivateRoute>
                      } 
                    />
                  </Route>
                </Route>

                {/* 默认重定向 */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </React.Suspense>
          </BrowserRouter>
        </ConfigProvider>
      </QueryClientProvider>
    </Provider>
  );
}

export default App;