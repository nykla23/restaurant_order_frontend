// src/features/menu/MenuPage.tsx
import React, { useState } from 'react';
import { Tabs, Input, Row, Col, Spin, Empty } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { useQuery } from '@tanstack/react-query';
import { DishCard } from '../../components/shared/DishCard';
import { Category, Dish } from '../../types';
import { menuApi } from '../../api/menu';

const { Search } = Input;

const MenuPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchKeyword, setSearchKeyword] = useState('');

  // 获取分类：指定返回类型为 Category[]，使用对象式 useQuery
  const { data: categories = [], isLoading: isLoadingCategories } = useQuery<Category[], Error>({
    queryKey: ['categories'],
    queryFn: async () => {
      const res = await menuApi.getCategories();
      return res.data?.data || [];
    }
  });

  // 获取菜品：指定返回类型为 Dish[]
  const { data: dishes = [], isLoading: isLoadingDishes } = useQuery<Dish[], Error>({
    queryKey: ['dishes', activeCategory, searchKeyword],
    queryFn: async () => {
      const res = await menuApi.getDishes({
        categoryId: activeCategory === 'all' ? undefined : activeCategory,
        keyword: searchKeyword || undefined,
      });
      return res.data?.data || [];
    }
  });

  // 获取热门菜品
  const { data: popularDishes = [] } = useQuery<Dish[], Error>({
    queryKey: ['popular-dishes'],
    queryFn: async () => {
      const res = await menuApi.getPopularDishes();
      return res.data?.data || res.data || [];
    }
  });

  const tabItems = [
    { key: 'all', label: '全部' },
    ...categories.map((category: Category) => ({ key: String(category.id), label: category.name })),
  ];

  return (
    <div className="menu-page">
      {/* 搜索框 */}
      <div style={{ marginBottom: 24 }}>
        <Search
          placeholder="搜索菜品..."
          prefix={<SearchOutlined />}
          size="large"
          onSearch={setSearchKeyword}
          allowClear
          style={{ maxWidth: 400 }}
        />
      </div>

      {/* 热门推荐 */}
      {!searchKeyword && (
        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: 16 }}>🔥 热门推荐</h2>
          {isLoadingDishes ? (
            <Spin />
          ) : (
            <Row gutter={[16, 16]}>
              {popularDishes.slice(0, 4).map((dish: Dish) => (
                <Col xs={24} sm={12} md={6} key={dish.id}>
                  <DishCard dish={dish} />
                </Col>
              ))}
            </Row>
          )}
        </section>
      )}

      {/* 分类标签 */}
      <Tabs activeKey={activeCategory} onChange={setActiveCategory} style={{ marginBottom: 24 }} items={tabItems} />

      {/* 菜品网格 */}
      {isLoadingDishes ? (
        <div style={{ textAlign: 'center', padding: '48px 0' }}>
          <Spin size="large" />
        </div>
      ) : (
        <Row gutter={[16, 16]}>
          {dishes.map((dish: Dish) => (
            <Col xs={24} sm={12} md={8} lg={6} key={dish.id}>
              <DishCard dish={dish} />
            </Col>
          ))}
          {dishes.length === 0 && (
            <Col span={24}>
              <div style={{ textAlign: 'center', padding: '48px 0' }}>
                <Empty description="暂无菜品数据" />
              </div>
            </Col>
          )}
        </Row>
      )}
    </div>
  );
};

export default MenuPage;