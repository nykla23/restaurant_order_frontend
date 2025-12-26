// src/components/layout/Header.tsx
import React from 'react';
import { Layout, Avatar, Dropdown, Badge, Space } from 'antd';
import type { MenuProps } from 'antd';
import { UserOutlined, BellOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../../store/store';

const { Header: AntHeader } = Layout;

export const Header: React.FC = () => { 
  const navigate = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);
  const { items = [] } = useSelector((state: RootState) => state.cart);

  const userMenuItems: MenuProps['items'] = [
    { key: 'profile', label: <Link to="/profile">个人资料</Link> },
    { key: 'orders', label: <Link to="/orders">我的订单</Link> },
    { type: 'divider' },
    { key: 'logout', label: '退出登录' },
  ];

  const onUserMenuClick: MenuProps['onClick'] = (info) => {
    const key = String(info.key);
    if (key === 'logout') {
      // 清除本地存储的用户信息和令牌
      localStorage.removeItem('token');
      window.location.href = '/login';
    } else if (key === 'profile') {
      navigate('/profile');
    } else if (key === 'orders') {
      navigate('/orders');
    }
  };

  return (
    <AntHeader style={{ background: '#fff', padding: '0 24px', boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%' }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Link to="/" style={{ fontSize: '20px', fontWeight: 'bold', color: '#1890ff' }}>
            点餐系统
          </Link>
        </div>

        {/* 导航 */}
        <Space size="large">
          {user?.role === 'CUSTOMER' && (
            <Link to="/cart" style={{ position: 'relative' }}>
              <ShoppingCartOutlined style={{ fontSize: '20px' }} />
              {items.length > 0 && (
                <Badge
                  count={items.reduce((sum, item) => sum + item.quantity, 0)}
                  style={{ position: 'absolute', top: '-8px', right: '-8px' }}
                />
              )}
            </Link>
          )}

          {user?.role === 'KITCHEN_STAFF' && (
            <Link to="/kitchen" style={{ color: '#1890ff' }}>
              后厨管理
            </Link>
          )}

          <Link to="/notifications" style={{ position: 'relative' }}>
            <BellOutlined style={{ fontSize: '20px' }} />
            <Badge dot style={{ position: 'absolute', top: '-4px', right: '-4px' }} />
          </Link>

          <Dropdown menu={{ items: userMenuItems, onClick: onUserMenuClick }} placement="bottomRight">
            <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', gap: '8px' }}>
              <Avatar icon={<UserOutlined />} />
              <span>{user?.nickname || user?.username}</span>
            </div>
          </Dropdown>
        </Space>
      </div>
    </AntHeader>
  );
};