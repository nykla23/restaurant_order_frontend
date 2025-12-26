// src/components/shared/DishCard.tsx
import React from 'react';
import { Card, Button, Tag, Badge } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { Dish } from '../../types';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';

interface DishCardProps {
  dish: Dish;
}

export const DishCard: React.FC<DishCardProps> = ({ dish }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        dishId: dish.id,
        name: dish.name,
        price: dish.price,
        quantity: 1,
      })
    );
  };

  return (
    <Card
      hoverable
      cover={
        <div style={{ height: '200px', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {dish.imageUrl ? (
            <img
              src={dish.imageUrl}
              alt={dish.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <div style={{ color: '#999' }}>暂无图片</div>
          )}
        </div>
      }
      style={{ height: '100%' }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {dish.name}
          </h3>
          {dish.isPopular && <Tag color="red">热门</Tag>}
        </div>

        <p style={{ color: '#666', fontSize: '14px', marginBottom: '12px', flex: 1 }}>
          {dish.description || '暂无描述'}
        </p>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#1890ff' }}>
              ¥{dish.price.toFixed(2)}
            </span>
            {dish.preparationTime && (
              <span style={{ marginLeft: '8px', color: '#999', fontSize: '12px' }}>
                {dish.preparationTime}分钟
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Badge
              count={dish.stock}
              overflowCount={999}
              style={{
                backgroundColor: dish.stock < 10 ? '#ff4d4f' : dish.stock < 20 ? '#fa8c16' : '#52c41a'
              }}
            />
            <Button
              type="primary"
              icon={<ShoppingCartOutlined />}
              onClick={handleAddToCart}
              disabled={!dish.isAvailable || dish.stock === 0}
            >
              {dish.stock === 0 ? '已售罄' : '加入购物车'}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};