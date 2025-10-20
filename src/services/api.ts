import { Product, Category, User, Review, Order, UserProfile } from '@/types';
import { mockProducts, mockCategories, mockReviews, mockUsers, mockOrders } from '@/mocks/data';

// Mock implementation
export const apiService = {
  
  // Auth
  async login(email: string, password: string): Promise<User> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (email === 'admin@store.com' && password === 'admin') {
      return {
        id: '1',
        email: 'admin@store.com',
        name: 'Admin User',
        phone: '+7 (999) 123-45-67',
        address: 'г. Москва, ул. Примерная, д. 1, кв. 1',
        isAdmin: true
      };
    }
    if (email === 'user@store.com' && password === 'user') {
      return {
        id: '2',
        email: 'user@store.com',
        name: 'Regular User',
        phone: '+7 (888) 765-43-21',
        address: 'г. Санкт-Петербург, пр. Примерный, д. 2, кв. 2',
        isAdmin: false
      };
    }
    throw new Error('Invalid credentials');
  },

  async register(email: string, password: string, name: string): Promise<User> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
      phone: '',
      address: '',
      isAdmin: false
    };

    // Сохраняем пользователя в моки
    mockUsers.push(newUser);

    return newUser;
  },

  // Products
  async getProducts(): Promise<Product[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [...mockProducts].sort((a, b) => b.popularity - a.popularity);
  },

  async getProductsByCategory(category: string): Promise<Product[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockProducts
      .filter(product => product.category === category)
      .sort((a, b) => b.popularity - a.popularity);
  },

  async getProduct(id: number): Promise<Product> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const product = mockProducts.find(p => p.id === id);
    if (!product) throw new Error('Product not found');
    return product;
  },

  // Categories
  async getCategories(): Promise<Category[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockCategories;
  },

  // Reviews
  async getProductReviews(productId: number): Promise<Review[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockReviews.filter(review => review.productId === productId);
  },

  async createReview(productId: number, review: Omit<Review, 'id' | 'productId' | 'date'>): Promise<Review> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newReview: Review = {
      ...review,
      id: Math.max(0, ...mockReviews.map(r => r.id)) + 1,
      productId,
      date: new Date().toISOString()
    };
    mockReviews.push(newReview);
    return newReview;
  },

  // User Profile
  async getUserProfile(userId: string): Promise<User> {
    await new Promise(resolve => setTimeout(resolve, 500));
    const user = mockUsers.find(u => u.id === userId);
    if (!user) throw new Error('User not found');
    return user;
  },

  async updateUserProfile(userId: string, profile: UserProfile): Promise<User> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const userIndex = mockUsers.findIndex(u => u.id === userId);
    if (userIndex === -1) throw new Error('User not found');

    mockUsers[userIndex] = { ...mockUsers[userIndex], ...profile };
    return mockUsers[userIndex];
  },

  // Orders
  async createOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'status'>): Promise<Order> {
    await new Promise(resolve => setTimeout(resolve, 1500));
    const newOrder: Order = {
      ...orderData,
      id: Math.random().toString(36).substr(2, 9),
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    mockOrders.push(newOrder);
    return newOrder;
  },

  async getUserOrders(userId: string): Promise<Order[]> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockOrders.filter(order => order.userId === userId);
  },

  // Admin
  async createProduct(product: Omit<Product, 'id'>): Promise<Product> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newId = mockProducts.length > 0 ? Math.max(...mockProducts.map(p => p.id)) + 1 : 1;
    const newProduct: Product = {
      ...product,
      id: newId,
      popularity: product.popularity || 50
    };

    console.log('Creating product:', newProduct);
    mockProducts.push(newProduct);
    console.log('Products after creation:', mockProducts);

    return newProduct;
  },

  async updateProduct(id: number, updates: Partial<Product>): Promise<Product> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const index = mockProducts.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Product not found');
    mockProducts[index] = { ...mockProducts[index], ...updates };
    return mockProducts[index];
  },

  async deleteProduct(id: number): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const index = mockProducts.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Product not found');
    mockProducts.splice(index, 1);
  }
};