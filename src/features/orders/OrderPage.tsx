// src/features/orders/OrderPage.tsx
import React from 'react';
import { Empty } from 'antd';

const OrderPage: React.FC = () => {
  return (
    <div>
      <h2>我的订单</h2>
      <Empty description="暂无订单" />
    </div>
  );
};

export default OrderPage;