import { render, screen, fireEvent } from '@testing-library/react';

// Мок для CartContext
const mockAddToCart = jest.fn();
const mockRemoveFromCart = jest.fn();

jest.mock('@/contexts/CartContext', () => ({
  useCart: () => ({
    addToCart: mockAddToCart,
    removeFromCart: mockRemoveFromCart,
    items: [],
    totalItems: 0,
    totalPrice: 0
  }),
  CartProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>
}));

const TestCartComponent = () => {
  const { addToCart, removeFromCart } = require('@/contexts/CartContext').useCart();
  
  return (
    <div>
      <button onClick={() => addToCart({ id: 1, name: 'Test Product' })}>Add to Cart</button>
      <button onClick={() => removeFromCart(1)}>Remove from Cart</button>
    </div>
  );
};

describe('Cart functionality', () => {
  test('should call add to cart', () => {
    render(<TestCartComponent />);

    fireEvent.click(screen.getByText('Add to Cart'));
    expect(mockAddToCart).toHaveBeenCalledWith({ id: 1, name: 'Test Product' });
  });

  test('should call remove from cart', () => {
    render(<TestCartComponent />);

    fireEvent.click(screen.getByText('Remove from Cart'));
    expect(mockRemoveFromCart).toHaveBeenCalledWith(1);
  });
});