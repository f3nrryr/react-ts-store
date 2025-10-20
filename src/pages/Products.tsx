import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { Product } from '@/types';
import { apiService } from '@/services/api';
import ProductCard from '@/components/Products/ProductCard';
import { Search, X } from 'lucide-react';

const Products: React.FC = () => {
  const { category } = useParams<{ category?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      try {
        const data = category 
          ? await apiService.getProductsByCategory(category)
          : await apiService.getProducts();
        setProducts(data);
      } catch (error) {
        console.error('Failed to load products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [category]);

  // Фильтрация товаров при изменении поискового запроса
  useEffect(() => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
      );
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts(products);
    }
  }, [products, searchQuery]);

  const clearSearch = () => {
    setSearchParams({});
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  const displayProducts = searchQuery ? filteredProducts : products;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {category ? `${category.charAt(0).toUpperCase() + category.slice(1)} Продукты` : 'Все продукты'}
            </h1>
            <p className="text-gray-600 mt-2">
              {displayProducts.length} продуктов найдено
              {searchQuery && ` для "${searchQuery}"`}
            </p>
          </div>
          
          {searchQuery && (
            <div className="flex items-center space-x-2 bg-blue-50 px-4 py-2 rounded-lg">
              <Search className="w-4 h-4 text-blue-600" />
              <span className="text-blue-700">Поиск: "{searchQuery}"</span>
              <button
                onClick={clearSearch}
                className="text-blue-600 hover:text-blue-800 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {displayProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {displayProducts.length === 0 && (
        <div className="text-center py-12">
          <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">
            {searchQuery 
              ? `Не найдено продуктов для указанных фильтров: "${searchQuery}"`
              : 'Продукты не найдены.'
            }
          </p>
          {searchQuery && (
            <button
              onClick={clearSearch}
              className="btn-primary mt-4"
            >
              Очистить поиск
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Products;