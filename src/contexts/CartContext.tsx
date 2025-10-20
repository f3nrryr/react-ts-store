import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem, Product, CartContextType } from '@/types';

interface ToastState {
  message: string;
  type: 'success' | 'error';
}

const CartContext = createContext<CartContextType | undefined>(undefined);

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setItems(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const addToCart = (product: Product) => {
    setItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`${product.name} добавлен в корзину!`, 'success');
  };

  const removeFromCart = (productId: number) => {
    setItems(prev => prev.filter(item => item.product.id !== productId));
    showToast('Товар удален из корзины', 'error');
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    showToast('Корзина очищена', 'error');
  };

  const openCart = () => {
    console.log('Opening cart...');
    setIsCartOpen(true);
  };

  const closeCart = () => {
    console.log('Closing cart...');
    setIsCartOpen(false);
  };

  const checkout = async (): Promise<void> => {
    if (items.length === 0) {
      showToast('Корзина пуста', 'error');
      return;
    }
    
    // Имитация процесса оплаты
    showToast('Обрабатываем платеж...', 'success');
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Очищаем корзину после успешной оплаты
    clearCart();
    closeCart();
    showToast('Оплата прошла успешно! Спасибо за покупку!', 'success');
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const value: CartContextType = {
    items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
    isCartOpen,
    openCart,
    closeCart,
    checkout
  };

  return (
    <CartContext.Provider value={value}>
      {children}
      {/* Toast уведомления */}
      {toast && (
        <div className="fixed top-4 right-4 z-50">
          <div className={`${
            toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'
          } text-white px-6 py-4 rounded-lg shadow-lg max-w-sm animate-in slide-in-from-right-8 duration-300`}>
            <div className="flex items-center space-x-2">
              {toast.type === 'success' ? (
                <div className="w-5 h-5 flex-shrink-0">✅</div>
              ) : (
                <div className="w-5 h-5 flex-shrink-0">❌</div>
              )}
              <span className="text-sm">{toast.message}</span>
            </div>
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};