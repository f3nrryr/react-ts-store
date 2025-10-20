import React, { useEffect, useState } from 'react';
import { X, Plus, Minus, ShoppingBag, Trash2, User, MapPin } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { apiService } from '@/services/api';

interface GuestFormData {
  email: string;
  phone: string;
  name: string;
  address: string;
}

const Cart: React.FC = () => {
  const { 
    items, 
    removeFromCart, 
    updateQuantity, 
    totalPrice, 
    totalItems, 
    clearCart,
    isCartOpen,
    closeCart,
    checkout
  } = useCart();

  const { user, isAuthenticated } = useAuth();
  const [step, setStep] = useState<'cart' | 'guest-info' | 'address-confirm'>('cart');
  const [guestForm, setGuestForm] = useState<GuestFormData>({
    email: '',
    phone: '',
    name: '',
    address: ''
  });
  const [useDefaultAddress, setUseDefaultAddress] = useState(true);
  const [customAddress, setCustomAddress] = useState('');

  useEffect(() => {
    if (isCartOpen) {
      setStep('cart');
      setGuestForm({ email: '', phone: '', name: '', address: '' });
      setUseDefaultAddress(true);
      setCustomAddress('');
    }
  }, [isCartOpen]);

  // Закрытие по ESC
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeCart();
      }
    };

    if (isCartOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen, closeCart]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB'
    }).format(price);
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeCart();
    }
  };

  const handleProceedToCheckout = () => {
    if (!isAuthenticated) {
      setStep('guest-info');
    } else {
      setStep('address-confirm');
    }
  };

  const handleGuestFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('address-confirm');
  };

  const handleGuestFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setGuestForm(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckout = async () => {
    if (items.length === 0) return;

    let orderData;

    if (isAuthenticated && user) {
      // Для авторизованных пользователей
      const userProfile = await apiService.getUserProfile(user.id);
      const shippingAddress = useDefaultAddress ? userProfile.address! : customAddress;
      
      orderData = {
        userId: user.id,
        items,
        totalPrice,
        shippingAddress,
        customerEmail: userProfile.email,
        customerPhone: userProfile.phone!,
        customerName: userProfile.name
      };
    } else {
      // Для гостей
      orderData = {
        userId: 'guest',
        items,
        totalPrice,
        shippingAddress: guestForm.address,
        customerEmail: guestForm.email,
        customerPhone: guestForm.phone,
        customerName: guestForm.name || undefined
      };
    }

    try {
      await apiService.createOrder(orderData);
      await checkout();
      setStep('cart');
    } catch (error) {
      console.error('Failed to create order:', error);
    }
  };

  const handleBackToCart = () => {
    setStep('cart');
  };

  if (!isCartOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end transition-opacity duration-300"
      onClick={handleOverlayClick}
    >
      <div className="bg-white w-full max-w-md h-full overflow-y-auto transform transition-transform duration-300">
        <div className="p-4 border-b flex justify-between items-center bg-white sticky top-0 z-10">
          <h2 className="text-lg font-semibold">
            {step === 'cart' && `Корзина (${totalItems})`}
            {step === 'guest-info' && 'Данные для заказа'}
            {step === 'address-confirm' && 'Подтверждение заказа'}
          </h2>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {step === 'cart' && (
          <>
            {items.length === 0 ? (
              <div className="p-8 text-center flex flex-col items-center justify-center h-96">
                <ShoppingBag className="w-16 h-16 text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg mb-4">Ваша корзина пуста</p>
                <button
                  onClick={closeCart}
                  className="btn-primary"
                >
                  Продолжить покупки
                </button>
              </div>
            ) : (
              <>
                <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex space-x-4 bg-white rounded-lg border p-4 hover:shadow-md transition-shadow">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="flex-grow min-w-0">
                        <h3 className="font-medium text-gray-900 truncate">{item.product.name}</h3>
                        <p className="text-primary-600 font-semibold text-lg">
                          {formatPrice(item.product.price)}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-red-500 hover:text-red-700 p-1 transition-colors"
                            title="Удалить из корзины"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 border-t bg-white sticky bottom-0">
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-lg">
                      <span className="font-semibold">Итого:</span>
                      <span className="font-bold text-primary-600">{formatPrice(totalPrice)}</span>
                    </div>
                    {totalPrice > 10000 && (
                      <div className="text-green-600 text-sm">
                        🎉 Бесплатная доставка!
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <button 
                      onClick={handleProceedToCheckout}
                      className="w-full btn-primary py-3 text-lg"
                    >
                      Оформить заказ
                    </button>
                    <button
                      onClick={clearCart}
                      className="w-full btn-secondary py-2"
                    >
                      Очистить корзину
                    </button>
                  </div>
                </div>
              </>
            )}
          </>
        )}

        {step === 'guest-info' && (
          <div className="p-4">
            <form onSubmit={handleGuestFormSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={guestForm.email}
                  onChange={handleGuestFormChange}
                  required
                  className="input-field"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Телефон *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={guestForm.phone}
                  onChange={handleGuestFormChange}
                  required
                  className="input-field"
                  placeholder="+7 (999) 123-45-67"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Имя (необязательно)
                </label>
                <input
                  type="text"
                  name="name"
                  value={guestForm.name}
                  onChange={handleGuestFormChange}
                  className="input-field"
                  placeholder="Ваше имя"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Адрес доставки *
                </label>
                <textarea
                  name="address"
                  value={guestForm.address}
                  onChange={handleGuestFormChange}
                  required
                  rows={3}
                  className="input-field resize-none"
                  placeholder="Полный адрес доставки"
                />
              </div>

              <div className="flex space-x-4 pt-4">
                <button
                  type="button"
                  onClick={handleBackToCart}
                  className="flex-1 btn-secondary py-2"
                >
                  Назад
                </button>
                <button
                  type="submit"
                  className="flex-1 btn-primary py-2"
                >
                  Продолжить
                </button>
              </div>
            </form>
          </div>
        )}

        {step === 'address-confirm' && (
          <div className="p-4">
            <div className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2 flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  Адрес доставки
                </h3>
                
                {isAuthenticated ? (
                  <>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-2">
                        <input
                          type="radio"
                          id="default-address"
                          checked={useDefaultAddress}
                          onChange={() => setUseDefaultAddress(true)}
                          className="mt-1"
                        />
                        <label htmlFor="default-address" className="text-sm text-blue-800">
                          Использовать адрес из профиля
                        </label>
                      </div>
                      
                      <div className="flex items-start space-x-2">
                        <input
                          type="radio"
                          id="custom-address"
                          checked={!useDefaultAddress}
                          onChange={() => setUseDefaultAddress(false)}
                          className="mt-1"
                        />
                        <label htmlFor="custom-address" className="text-sm text-blue-800">
                          Использовать другой адрес
                        </label>
                      </div>

                      {!useDefaultAddress && (
                        <textarea
                          value={customAddress}
                          onChange={(e) => setCustomAddress(e.target.value)}
                          rows={3}
                          className="input-field resize-none text-sm"
                          placeholder="Укажите новый адрес доставки"
                        />
                      )}
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-blue-800">{guestForm.address}</p>
                )}
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">Ваш заказ</h4>
                {items.map((item) => (
                  <div key={item.product.id} className="flex justify-between text-sm mb-1">
                    <span>{item.product.name} × {item.quantity}</span>
                    <span>{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                ))}
                <div className="border-t mt-2 pt-2 font-semibold flex justify-between">
                  <span>Итого:</span>
                  <span>{formatPrice(totalPrice)}</span>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleBackToCart}
                  className="flex-1 btn-secondary py-2"
                >
                  Назад
                </button>
                <button
                  onClick={handleCheckout}
                  className="flex-1 btn-primary py-2"
                >
                  Подтвердить заказ
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;