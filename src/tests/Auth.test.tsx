import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';

// Мок для AuthContext
const mockLogin = jest.fn();
const mockLogout = jest.fn();

jest.mock('@/contexts/AuthContext', () => ({
  useAuth: () => ({
    user: null,
    isAuthenticated: false,
    login: mockLogin,
    logout: mockLogout
  }),
  AuthProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>
}));

// Тестовый компонент
const TestComponent = () => {
  const { user, isAuthenticated, login, logout } = require('@/contexts/AuthContext').useAuth();
  return (
    <div>
      <span data-testid="user-name">{user?.name || 'No user'}</span>
      <span data-testid="auth-status">
        {isAuthenticated ? 'Authenticated' : 'Not authenticated'}
      </span>
      <button onClick={() => login('test@test.com', 'password')}>Login</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

describe('Authentication', () => {
  test('should render auth component', () => {
    render(
      <BrowserRouter>
        <TestComponent />
      </BrowserRouter>
    );

    expect(screen.getByTestId('user-name')).toHaveTextContent('No user');
    expect(screen.getByTestId('auth-status')).toHaveTextContent('Not authenticated');
  });

  test('should call login function', () => {
    render(
      <BrowserRouter>
        <TestComponent />
      </BrowserRouter>
    );

    fireEvent.click(screen.getByText('Login'));
    expect(mockLogin).toHaveBeenCalledWith('test@test.com', 'password');
  });
});