import React from 'react';
import { Product } from '@/types';
import { Edit, Trash2 } from 'lucide-react';
import { apiService } from '@/services/api';

interface ProductListProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onUpdate: () => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, onEdit, onUpdate }) => {
  const handleDelete = async (id: number) => {
    if (window.confirm('Подтвердить удаление продукта?')) {
      try {
        await apiService.deleteProduct(id);
        onUpdate();
      } catch (error) {
        console.error('Failed to delete product:', error);
        alert('Error deleting product');
      }
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB'
    }).format(price);
  };

  return (
    <div className="w-full">
      <table className="w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Продукт
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Стоимость
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Категория
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Статус
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Действия
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-gray-50">
              <td className="px-4 py-4">
                <div className="flex items-center">
                  <img
                    className="h-12 w-12 rounded-lg object-cover flex-shrink-0"
                    src={product.image}
                    alt={product.name}
                  />
                  <div className="ml-4 min-w-0">
                    <div className="text-sm font-medium text-gray-900 truncate">
                      {product.name}
                    </div>
                    <div className="text-sm text-gray-500 truncate">
                      {product.description}
                    </div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                {formatPrice(product.price)}
              </td>
              <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">
                {product.category}
              </td>
              <td className="px-4 py-4 whitespace-nowrap">
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  product.inStock 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {product.inStock ? 'В наличии' : 'Нет в наличии'}
                </span>
              </td>
              <td className="px-4 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                <button
                  onClick={() => onEdit(product)}
                  className="text-primary-600 hover:text-primary-900 p-1"
                  title="Изменить"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(product.id)}
                  className="text-red-600 hover:text-red-900 p-1"
                  title="Удалить"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {products.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">Продукты не найдены.</p>
        </div>
      )}
    </div>
  );
};

export default ProductList;