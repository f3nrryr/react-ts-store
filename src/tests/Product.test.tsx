import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ProductDetail from '@/pages/ProductDetail';

// Мокаем useParams
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useParams: () => ({ id: '1' }),
}));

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

// Мокаем API - ИСПРАВЛЕННЫЙ МОК
jest.mock('@/services/api', () => ({
  apiService: {
    getProduct: jest.fn().mockResolvedValue({
      id: 1,
      name: 'iPhone 14 Pro',
      price: 99990,
      category: 'electronics',
      image: 'test.jpg',
      description: 'Latest Apple smartphone',
      popularity: 95,
      inStock: true
    }),
    getProductReviews: jest.fn().mockResolvedValue([
      {
        id: 1,
        userId: '1',
        author: 'Test User', // ИЗМЕНИЛИ userName НА author
        rating: 5,
        comment: 'Great product!',
        date: '2024-01-01'
      }
    ]),
  }
}));

describe('Product functionality', () => {
  test('should display product details', async () => {
    render(
      <BrowserRouter>
        <ProductDetail />
      </BrowserRouter>
    );

    // Проверяем, что продукт загрузился
    await waitFor(() => {
      expect(screen.getByTestId('product-name')).toHaveTextContent('iPhone 14 Pro');
      expect(screen.getByTestId('product-description')).toHaveTextContent('Latest Apple smartphone');
      expect(screen.getByTestId('product-price')).toHaveTextContent('99 990,00 ₽');
    }, { timeout: 3000 });
  });
});