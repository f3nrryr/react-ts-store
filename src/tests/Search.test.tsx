import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Products from '@/pages/Products';

// Мокаем контексты
jest.mock('@/contexts/AuthContext', () => ({
  useAuth: () => ({
    user: null,
    isAuthenticated: false,
    login: jest.fn(),
    logout: jest.fn(),
  }),
}));

jest.mock('@/contexts/CartContext', () => ({
  useCart: () => ({
    addToCart: jest.fn(),
    removeFromCart: jest.fn(),
    items: [],
    totalItems: 0,
    totalPrice: 0,
  }),
}));

// Мокаем API
jest.mock('@/services/api', () => ({
  apiService: {
    getProducts: jest.fn().mockResolvedValue([
      {
        id: 1,
        name: 'iPhone 14 Pro',
        price: 99990,
        category: 'electronics',
        image: 'test.jpg',
        description: 'Latest Apple smartphone',
        popularity: 95,
        inStock: true
      },
      {
        id: 2,
        name: 'Samsung Galaxy',
        price: 79990,
        category: 'electronics',
        image: 'test2.jpg',
        description: 'Android smartphone',
        popularity: 85,
        inStock: true
      }
    ]),
  }
}));

describe('Search functionality', () => {
  test('should display products', async () => {
    render(
      <BrowserRouter>
        <Products />
      </BrowserRouter>
    );

    // Используем более специфичный текст
    await waitFor(() => {
      expect(screen.getByText('Все продукты')).toBeInTheDocument();
    });

    // Или проверяем наличие продуктов
    await waitFor(() => {
      expect(screen.getByText('iPhone 14 Pro')).toBeInTheDocument();
      expect(screen.getByText('Samsung Galaxy')).toBeInTheDocument();
    });
  });
});