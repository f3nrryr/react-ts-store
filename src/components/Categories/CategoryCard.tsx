import React from 'react';
import { Link } from 'react-router-dom';
import { Category } from '@/types';

interface CategoryCardProps {
  category: Category;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link 
      to={`/products/${category.id}`} 
      className="card group overflow-hidden"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 group-hover:bg-opacity-30 transition-all duration-300" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
          <p className="text-lg">{category.productCount} продуктов</p>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;