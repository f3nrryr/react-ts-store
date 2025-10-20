import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Profile from '@/pages/Profile';

// Мокаем хуки контекста
const mockUpdateUser = jest.fn();

jest.mock('@/contexts/AuthContext', () => ({
  useAuth: () => ({
    user: { 
      id: '1', 
      email: 'test@example.com', 
      name: 'Test User',
      phone: '+7 (999) 123-45-67',
      address: 'Test Address'
    },
    isAuthenticated: true,
    login: jest.fn(),
    logout: jest.fn(),
    register: jest.fn(),
    updateUser: mockUpdateUser, // Добавляем updateUser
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
    getUserProfile: jest.fn().mockResolvedValue({
      id: '1',
      email: 'test@example.com',
      name: 'Test User',
      phone: '+7 (999) 123-45-67',
      address: 'Test Address',
      isAdmin: false
    }),
    updateUserProfile: jest.fn().mockResolvedValue({
      id: '1',
      email: 'test@example.com',
      name: 'Updated User',
      phone: '+7 (888) 888-88-88',
      address: 'Updated Address'
    }),
  }
}));

describe('Profile functionality', () => {
  test('should update user profile', async () => {
    render(
      <BrowserRouter>
        <Profile />
      </BrowserRouter>
    );

    // Ждем загрузки профиля
    await waitFor(() => {
      expect(screen.getByDisplayValue('Test User')).toBeInTheDocument();
    });

    // Изменяем данные
    const nameInput = screen.getByDisplayValue('Test User');
    fireEvent.change(nameInput, { target: { value: 'Updated User' } });

    // Сохраняем
    fireEvent.click(screen.getByText('Сохранить'));

    await waitFor(() => {
      const { apiService } = require('@/services/api');
      expect(apiService.updateUserProfile).toHaveBeenCalled();
    });
  });
});