import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Admin from '@/pages/Admin';

// Мокаем контексты
jest.mock('@/contexts/AuthContext', () => ({
  useAuth: () => ({
    user: { isAdmin: true },
    isAuthenticated: true,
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
        name: 'Existing Product',
        price: 1000,
        category: 'electronics',
        image: 'test.jpg',
        description: 'Test description',
        popularity: 50,
        inStock: true
      }
    ]),
    createProduct: jest.fn(),
    updateProduct: jest.fn(),
    deleteProduct: jest.fn(),
  }
}));

describe('Admin functionality', () => {
  test('should render admin page', async () => {
    render(
      <BrowserRouter>
        <Admin />
      </BrowserRouter>
    );

    // Ждем завершения загрузки
    await waitFor(() => {
      expect(screen.getByText('Админ-панель')).toBeInTheDocument();
    });
  });
});