import { Product, User, Order, Review, FilterState } from '@/types';
import { sampleProducts, sampleUser, sampleOrders } from '@/data/products';

// Simulates network delay
const delay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  // Products
  async getProducts(filters?: Partial<FilterState>, search?: string): Promise<Product[]> {
    await delay();
    let products = [...sampleProducts];

    if (search) {
      const q = search.toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
      );
    }

    if (filters) {
      if (filters.category && filters.category !== 'All') {
        products = products.filter(p => p.category === filters.category);
      }
      if (filters.brand && filters.brand !== 'All') {
        products = products.filter(p => p.brand === filters.brand);
      }
      if (filters.priceRange) {
        products = products.filter(p => p.price >= filters.priceRange![0] && p.price <= filters.priceRange![1]);
      }
      if (filters.rating) {
        products = products.filter(p => p.rating >= filters.rating!);
      }
      if (filters.inStock) {
        products = products.filter(p => p.inStock);
      }
      if (filters.sortBy) {
        switch (filters.sortBy) {
          case 'price-low': products.sort((a, b) => a.price - b.price); break;
          case 'price-high': products.sort((a, b) => b.price - a.price); break;
          case 'rating': products.sort((a, b) => b.rating - a.rating); break;
          case 'newest': products.sort((a, b) => b.reviewCount - a.reviewCount); break;
        }
      }
    }

    return products;
  },

  async getProduct(id: string): Promise<Product | undefined> {
    await delay();
    return sampleProducts.find(p => p.id === id);
  },

  // Auth
  async login(email: string, _password: string): Promise<User> {
    await delay(500);
    if (email === 'demo@shop.com') {
      return sampleUser;
    }
    // Accept any credentials for demo
    return { ...sampleUser, email, name: email.split('@')[0] };
  },

  async register(name: string, email: string, _password: string): Promise<User> {
    await delay(500);
    return { ...sampleUser, name, email, id: 'u_' + Date.now() };
  },

  async getUser(): Promise<User> {
    await delay();
    return sampleUser;
  },

  // Orders
  async getOrders(): Promise<Order[]> {
    await delay();
    return sampleOrders;
  },

  // Reviews
  async addReview(productId: string, review: Omit<Review, 'id' | 'date' | 'helpful'>): Promise<Review> {
    await delay(400);
    return {
      ...review,
      id: 'r_' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      helpful: 0,
    };
  },

  // Payments (dummy)
  async processPayment(_amount: number, _cardDetails: any): Promise<{ success: boolean; orderId: string }> {
    await delay(1000);
    return { success: true, orderId: 'ORD-' + Date.now() };
  },
};
