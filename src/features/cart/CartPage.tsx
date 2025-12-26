// src/features/cart/CartPage.tsx
import React from 'react';
import { Button, List, Empty, Typography } from 'antd';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';

const { Title } = Typography;

const CartPage: React.FC = () => {
  const { items, total } = useSelector((state: RootState) => state.cart);

  return (
    <div>
      <Title level={2}>我的购物车</Title>
      {items.length === 0 ? (
        <Empty description="购物车为空" />
      ) : (
        <div>
          <List
            dataSource={items}
            renderItem={(item) => (
              <List.Item>
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <span>{item.name} x {item.quantity}</span>
                  <span>¥{item.price * item.quantity}</span>
                </div>
              </List.Item>
            )}
          />
          <div style={{ marginTop: 24, textAlign: 'right' }}>
            <Title level={4}>总计: ¥{total.toFixed(2)}</Title>
            <Button type="primary" size="large">
              去结算
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;