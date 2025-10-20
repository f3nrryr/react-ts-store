import { Product, Category, Review, User, Order } from '@/types';

export const mockProducts: Product[] = [
  {
    id: 1,
    name: "iPhone 14 Pro",
    price: 99990,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
    description: "Latest Apple smartphone with advanced features",
    popularity: 95,
    inStock: true
  },
  {
    id: 2,
    name: "Samsung Galaxy S23",
    price: 79990,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
    description: "Powerful Android smartphone",
    popularity: 88,
    inStock: true
  },
  {
    id: 3,
    name: "MacBook Pro 16\"",
    price: 199990,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400",
    description: "Professional laptop for creatives",
    popularity: 92,
    inStock: true
  },
  {
    id: 4,
    name: "Nike Air Max",
    price: 12990,
    category: "clothing",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    description: "Comfortable running shoes",
    popularity: 85,
    inStock: true
  },
  {
    id: 5,
    name: "Adidas Hoodie",
    price: 7990,
    category: "clothing",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400",
    description: "Warm and comfortable hoodie",
    popularity: 78,
    inStock: true
  },
  {
    id: 6,
    name: "Coffee Table Book",
    price: 2990,
    category: "books",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400",
    description: "Beautiful photography book",
    popularity: 65,
    inStock: true
  }
];

export const mockCategories: Category[] = [
  {
    id: "electronics",
    name: "Electronics",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400",
    productCount: mockProducts.filter(p => p.category === "electronics").length
  },
  {
    id: "clothing",
    name: "Clothing",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400",
    productCount: mockProducts.filter(p => p.category === "clothing").length
  },
  {
    id: "books",
    name: "Books",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400",
    productCount: mockProducts.filter(p => p.category === "books").length
  }
];

export const mockReviews: Review[] = [
  {
    id: 1,
    productId: 1,
    author: "Алексей Петров",
    rating: 5,
    comment: "Отличный телефон! Батарея держит долго, камера просто супер.",
    date: "2024-01-15"
  },
  {
    id: 2,
    productId: 1,
    author: "Мария Иванова",
    rating: 4,
    comment: "Хороший аппарат, но дороговат. В целом рекомендую.",
    date: "2024-01-10"
  },
  {
    id: 3,
    productId: 2,
    author: "Дмитрий Сидоров",
    rating: 5,
    comment: "Лучший Android телефон на рынке! Быстрый и удобный.",
    date: "2024-01-12"
  },
  {
    id: 4,
    productId: 3,
    author: "Ольга Козлова",
    rating: 5,
    comment: "Идеальный ноутбук для работы. Не тормозит даже при больших нагрузках.",
    date: "2024-01-08"
  },
  {
    id: 5,
    productId: 4,
    author: "Иван Николаев",
    rating: 4,
    comment: "Удобные кроссовки, но немного жестковаты. Нужно разнашивать.",
    date: "2024-01-05"
  }
];

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@store.com',
    name: 'Admin User',
    phone: '+7 (999) 123-45-67',
    address: 'г. Москва, ул. Примерная, д. 1, кв. 1',
    isAdmin: true
  },
  {
    id: '2',
    email: 'user@store.com',
    name: 'Regular User',
    phone: '+7 (888) 765-43-21',
    address: 'г. Санкт-Петербург, пр. Примерный, д. 2, кв. 2',
    isAdmin: false
  }
];

export const mockOrders: Order[] = [
  {
    id: '1',
    userId: '2',
    items: [
      {
        product: mockProducts[0],
        quantity: 1
      }
    ],
    totalPrice: 99990,
    status: 'delivered',
    shippingAddress: 'г. Санкт-Петербург, пр. Примерный, д. 2, кв. 2',
    customerEmail: 'user@store.com',
    customerPhone: '+7 (888) 765-43-21',
    customerName: 'Regular User',
    createdAt: '2024-01-15T10:30:00Z'
  }
];