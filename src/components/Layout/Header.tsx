import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, Shield, Search } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import Cart from '@/components/Cart/Cart';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { user, logout, isAuthenticated } = useAuth();
  const { totalItems, openCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  // Очищаем поиск при смене роута
  useEffect(() => {
    setSearchQuery('');
  }, [location.pathname]);

  return (
    <>
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Логотип и основная навигация */}
            <div className="flex items-center space-x-8 flex-1">
              {/* Logo */}
              <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">S</span>
                </div>
                <span className="text-xl font-bold text-gray-900 hidden sm:block">Store</span>
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center space-x-6">
                <Link to="/" className="text-gray-700 hover:text-primary-600 transition-colors font-medium whitespace-nowrap">
                  Главная
                </Link>
                <Link to="/products" className="text-gray-700 hover:text-primary-600 transition-colors font-medium whitespace-nowrap">
                  Товары
                </Link>
                <Link to="/offer" className="text-gray-700 hover:text-primary-600 transition-colors font-medium whitespace-nowrap">
                  Оферта
                </Link>
              </nav>
            </div>

            {/* Поиск - только на десктопе */}
            <div className="hidden lg:flex flex-1 max-w-md mx-8">
              <form onSubmit={handleSearch} className="relative w-full">
                <input
                  type="text"
                  placeholder="Поиск товаров..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                />
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              </form>
            </div>

            {/* Правая часть - действия пользователя */}
            <div className="flex items-center space-x-4 flex-shrink-0">
              {/* Админская ссылка - только иконка на десктопе */}
              {user?.isAdmin && (
                <Link 
                  to="/admin" 
                  className="hidden md:flex text-gray-700 hover:text-primary-600 transition-colors p-2"
                  title="Админка"
                >
                  <Shield className="w-5 h-5" />
                </Link>
              )}

              {/* Информация о пользователе */}
              {isAuthenticated ? (
                <div className="hidden md:flex items-center space-x-4">
                  <div className="flex flex-col items-end">
                    <span className="text-sm font-medium text-gray-900 max-w-24 truncate" title={user?.name}>
                      {user?.name}
                    </span>
                    <Link 
                      to="/profile" 
                      className="text-xs text-primary-600 hover:text-primary-800 transition-colors"
                    >
                      Мой профиль
                    </Link>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-gray-700 hover:text-primary-600 transition-colors font-medium text-sm whitespace-nowrap ml-2"
                  >
                    Выйти
                  </button>
                </div>
              ) : (
                <div className="hidden md:flex items-center space-x-3">
                  <Link to="/login" className="text-gray-700 hover:text-primary-600 transition-colors font-medium text-sm whitespace-nowrap">
                    Войти
                  </Link>
                  <Link to="/register" className="btn-primary text-sm px-3 py-1.5">
                    Регистрация
                  </Link>
                </div>
              )}
              
              {/* Корзина */}
              <button 
                onClick={openCart}
                className="relative p-2 text-gray-700 hover:text-primary-600 transition-colors flex-shrink-0"
              >
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center text-[10px]">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Мобильное меню */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 rounded-md text-gray-700 hover:text-primary-600 hover:bg-gray-100 transition-colors flex-shrink-0"
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Поиск для мобильных устройств */}
          <div className="lg:hidden pb-3">
            <form onSubmit={handleSearch}>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Поиск товаров..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                />
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              </div>
            </form>
          </div>
        </div>

        {/* Мобильное навигационное меню */}
        {isMenuOpen && (
          <div className="md:hidden border-t bg-white">
            <div className="px-4 py-3 space-y-3">
              {/* Основная навигация */}
              <nav className="grid grid-cols-2 gap-2">
                <Link 
                  to="/" 
                  className="px-3 py-2 text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded transition-colors text-sm font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Главная
                </Link>
                <Link 
                  to="/products" 
                  className="px-3 py-2 text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded transition-colors text-sm font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Товары
                </Link>
                <Link 
                  to="/offer" 
                  className="px-3 py-2 text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded transition-colors text-sm font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Оферта
                </Link>
                {user?.isAdmin && (
                  <Link 
                    to="/admin" 
                    className="px-3 py-2 text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded transition-colors text-sm font-medium flex items-center space-x-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Shield className="w-4 h-4" />
                    <span>Админка</span>
                  </Link>
                )}
              </nav>

              {/* Информация о пользователе */}
              {isAuthenticated ? (
                <div className="pt-3 border-t">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{user?.name}</div>
                      <div className="text-xs text-gray-500">
                        {user?.isAdmin ? 'Администратор' : 'Пользователь'}
                      </div>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="text-sm text-gray-700 hover:text-primary-600 transition-colors font-medium px-3 py-1 border border-gray-300 rounded hover:border-primary-600"
                    >
                      Выйти
                    </button>
                  </div>
                  <Link 
                    to="/profile" 
                    className="block w-full text-center px-3 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors text-sm font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Мой профиль
                  </Link>
                </div>
              ) : (
                <div className="pt-3 border-t grid grid-cols-2 gap-2">
                  <Link 
                    to="/login" 
                    className="px-3 py-2 text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded transition-colors text-sm font-medium text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Войти
                  </Link>
                  <Link 
                    to="/register" 
                    className="px-3 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors text-sm font-medium text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Регистрация
                  </Link>
                </div>
              )}

              {/* Корзина для мобильных */}
              <button 
                onClick={() => {
                  openCart();
                  setIsMenuOpen(false);
                }}
                className="flex items-center justify-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors font-medium pt-2 border-t w-full py-3"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Корзина ({totalItems})</span>
              </button>
            </div>
          </div>
        )}
      </header>
      
      {/* Компонент корзины */}
      <Cart />
      
    </>
  );
};

export default Header;