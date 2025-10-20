import React, { useState, useEffect } from 'react';
import { Product } from '@/types';
import { apiService } from '@/services/api';
import ProductForm from '@/components/Admin/ProductForm';
import ProductList from '@/components/Admin/ProductList';

const Admin: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const loadProducts = async () => {
    try {
      const data = await apiService.getProducts();
      console.log('Loaded products:', data);
      setProducts(data);
    } catch (error) {
      console.error('Failed to load products:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleCreate = async (productData: Omit<Product, 'id'>) => {
    try {
      await apiService.createProduct(productData);
      await loadProducts();
      alert('Товар успешно создан!');
    } catch (error) {
      console.error('Failed to create product:', error);
      alert('Ошибка при создании товара');
    }
  };

  const handleUpdate = async (id: number, updates: Partial<Product>) => {
    try {
      await apiService.updateProduct(id, updates);
      setEditingProduct(null);
      await loadProducts();
      alert('Товар успешно обновлен!');
    } catch (error) {
      console.error('Failed to update product:', error);
      alert('Ошибка при обновлении товара');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Админ-панель</h1>
      
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Форма создания/редактирования - занимает 1 колонку */}
        <div className="xl:col-span-1">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </h2>
          <ProductForm
            product={editingProduct}
            onSubmit={editingProduct ? 
              (data) => handleUpdate(editingProduct.id, data) : 
              handleCreate
            }
            onCancel={() => setEditingProduct(null)}
          />
        </div>

        {/* Список товаров - занимает 2 колонки */}
        <div className="xl:col-span-2">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Продукты ({products.length})</h2>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <ProductList
              products={products}
              onEdit={setEditingProduct}
              onUpdate={loadProducts}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;