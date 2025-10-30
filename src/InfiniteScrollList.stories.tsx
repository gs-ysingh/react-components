import type { Meta, StoryObj } from '@storybook/react';
import { useState, useEffect } from 'react';
import InfiniteScrollList from './InfiniteScrollList';

const meta: Meta<typeof InfiniteScrollList> = {
  title: 'Components/InfiniteScrollList',
  component: InfiniteScrollList,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof InfiniteScrollList>;

// Types
type Item = {
  id: number;
  name: string;
};

type UserItem = {
  id: number;
  name: string;
  email: string;
  avatar: string;
};

type ProductItem = {
  id: number;
  title: string;
  price: number;
  category: string;
};

// Mock fetch functions
const fetchItems = async (page: number): Promise<Item[]> => {
  await new Promise((res) => setTimeout(res, 1000));
  return Array.from({ length: 10 }, (_, i) => ({
    id: page * 10 + i,
    name: `Item ${page * 10 + i}`,
  }));
};

const fetchUsers = async (page: number): Promise<UserItem[]> => {
  await new Promise((res) => setTimeout(res, 800));
  return Array.from({ length: 8 }, (_, i) => ({
    id: page * 8 + i,
    name: `User ${page * 8 + i}`,
    email: `user${page * 8 + i}@example.com`,
    avatar: `https://i.pravatar.cc/150?img=${(page * 8 + i) % 70}`,
  }));
};

const fetchProducts = async (page: number): Promise<ProductItem[]> => {
  await new Promise((res) => setTimeout(res, 1200));
  const categories = ['Electronics', 'Clothing', 'Books', 'Food', 'Toys'];
  return Array.from({ length: 12 }, (_, i) => ({
    id: page * 12 + i,
    title: `Product ${page * 12 + i}`,
    price: Math.floor(Math.random() * 1000) + 10,
    category: categories[Math.floor(Math.random() * categories.length)],
  }));
};

// Wrapper components for stories
const BasicInfiniteScroll = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const loadMore = async () => {
    setIsLoading(true);
    const newItems = await fetchItems(page);
    setItems((prev) => [...prev, ...newItems]);
    setPage((p) => p + 1);
    if (page >= 4) setHasMore(false); // Limit to 5 pages
    setIsLoading(false);
  };

  useEffect(() => {
    loadMore();
  }, []);

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2>Basic Infinite Scroll</h2>
      <InfiniteScrollList
        items={items}
        hasMore={hasMore}
        isLoading={isLoading}
        loadMore={loadMore}
        renderItem={(item) => (
          <div
            style={{
              padding: '16px',
              margin: '8px 0',
              border: '1px solid #e0e0e0',
              borderRadius: '4px',
              backgroundColor: '#fff',
            }}
          >
            {item.name}
          </div>
        )}
      />
    </div>
  );
};

const UserListScroll = () => {
  const [items, setItems] = useState<UserItem[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const loadMore = async () => {
    setIsLoading(true);
    const newItems = await fetchUsers(page);
    setItems((prev) => [...prev, ...newItems]);
    setPage((p) => p + 1);
    if (page >= 3) setHasMore(false);
    setIsLoading(false);
  };

  useEffect(() => {
    loadMore();
  }, []);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2>User List with Infinite Scroll</h2>
      <InfiniteScrollList
        items={items}
        hasMore={hasMore}
        isLoading={isLoading}
        loadMore={loadMore}
        renderItem={(user) => (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '16px',
              margin: '8px 0',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              backgroundColor: '#fff',
              gap: '16px',
            }}
          >
            <img
              src={user.avatar}
              alt={user.name}
              style={{ width: '50px', height: '50px', borderRadius: '50%' }}
            />
            <div>
              <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>{user.name}</div>
              <div style={{ color: '#666', fontSize: '14px' }}>{user.email}</div>
            </div>
          </div>
        )}
        loader={
          <div style={{ textAlign: 'center', padding: '20px', color: '#2196F3' }}>
            Loading more users...
          </div>
        }
      />
    </div>
  );
};

const ProductListScroll = () => {
  const [items, setItems] = useState<ProductItem[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const loadMore = async () => {
    setIsLoading(true);
    const newItems = await fetchProducts(page);
    setItems((prev) => [...prev, ...newItems]);
    setPage((p) => p + 1);
    if (page >= 2) setHasMore(false);
    setIsLoading(false);
  };

  useEffect(() => {
    loadMore();
  }, []);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h2>Product Catalog with Infinite Scroll</h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '16px',
        }}
      >
        {items.map((product, index) => (
          <div
            key={index}
            style={{
              padding: '16px',
              border: '1px solid #e0e0e0',
              borderRadius: '8px',
              backgroundColor: '#fff',
            }}
          >
            <div
              style={{
                height: '150px',
                backgroundColor: '#f5f5f5',
                borderRadius: '4px',
                marginBottom: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#999',
              }}
            >
              Product Image
            </div>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '16px' }}>{product.title}</h3>
            <div style={{ color: '#666', fontSize: '14px', marginBottom: '8px' }}>
              {product.category}
            </div>
            <div style={{ fontWeight: 'bold', color: '#4CAF50', fontSize: '18px' }}>
              ${product.price}
            </div>
          </div>
        ))}
      </div>
      {isLoading && (
        <div style={{ textAlign: 'center', padding: '20px', color: '#2196F3', gridColumn: '1 / -1' }}>
          Loading more products...
        </div>
      )}
    </div>
  );
};

const CustomStyledScroll = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const loadMore = async () => {
    setIsLoading(true);
    const newItems = await fetchItems(page);
    setItems((prev) => [...prev, ...newItems]);
    setPage((p) => p + 1);
    if (page >= 3) setHasMore(false);
    setIsLoading(false);
  };

  useEffect(() => {
    loadMore();
  }, []);

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h2>Custom Styled Infinite Scroll</h2>
      <InfiniteScrollList
        items={items}
        hasMore={hasMore}
        isLoading={isLoading}
        loadMore={loadMore}
        renderItem={(item, index) => (
          <div
            style={{
              padding: '20px',
              margin: '12px 0',
              background: `linear-gradient(135deg, ${index % 2 === 0 ? '#667eea' : '#764ba2'} 0%, ${
                index % 2 === 0 ? '#764ba2' : '#667eea'
              } 100%)`,
              borderRadius: '12px',
              color: '#fff',
              fontWeight: 'bold',
              fontSize: '18px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            {item.name}
          </div>
        )}
        loader={
          <div
            style={{
              textAlign: 'center',
              padding: '30px',
              fontSize: '16px',
              fontWeight: 'bold',
              color: '#667eea',
            }}
          >
            🔄 Loading more amazing items...
          </div>
        }
        threshold={200}
      />
    </div>
  );
};

// Story exports
export const BasicList: Story = {
  render: () => <BasicInfiniteScroll />,
};

export const UserList: Story = {
  render: () => <UserListScroll />,
};

export const ProductCatalog: Story = {
  render: () => <ProductListScroll />,
};

export const CustomStyled: Story = {
  render: () => <CustomStyledScroll />,
};
