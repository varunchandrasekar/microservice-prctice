import { Product, User, Order } from '@/types';

export const categories = [
  'Electronics', 'Clothing', 'Home & Kitchen', 'Books', 'Sports', 'Beauty', 'Toys'
];

export const brands = [
  'TechPro', 'StyleCraft', 'HomeEssentials', 'BookWorm', 'ActiveLife', 'GlowUp', 'PlayTime'
];

export const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio. Perfect for music lovers and professionals who need to focus.',
    price: 249.99,
    originalPrice: 349.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    category: 'Electronics',
    brand: 'TechPro',
    rating: 4.7,
    reviewCount: 2341,
    inStock: true,
    features: ['Active Noise Cancellation', '30-hour battery', 'Bluetooth 5.2', 'Foldable design'],
    reviews: [
      { id: 'r1', userId: 'u1', userName: 'Alex M.', rating: 5, title: 'Best headphones ever!', comment: 'Incredible sound quality and the noise cancellation is amazing.', date: '2025-12-15', helpful: 42 },
      { id: 'r2', userId: 'u2', userName: 'Sarah K.', rating: 4, title: 'Great but pricey', comment: 'Sound is fantastic. Wish they were a bit cheaper though.', date: '2025-11-20', helpful: 18 },
    ]
  },
  {
    id: '2',
    name: 'Slim Fit Casual Blazer',
    description: 'Modern slim-fit blazer crafted from premium Italian cotton blend. Versatile enough for office or evening wear.',
    price: 129.99,
    originalPrice: 189.99,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    category: 'Clothing',
    brand: 'StyleCraft',
    rating: 4.3,
    reviewCount: 876,
    inStock: true,
    features: ['Italian cotton blend', 'Slim fit', 'Two-button closure', 'Interior pockets'],
    reviews: [
      { id: 'r3', userId: 'u3', userName: 'James L.', rating: 5, title: 'Perfect fit', comment: 'Fits like a glove. Great quality fabric.', date: '2025-10-05', helpful: 31 },
    ]
  },
  {
    id: '3',
    name: 'Smart Home Coffee Maker',
    description: 'WiFi-enabled coffee maker with programmable brewing, temperature control, and app integration. Wake up to perfectly brewed coffee.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop',
    category: 'Home & Kitchen',
    brand: 'HomeEssentials',
    rating: 4.5,
    reviewCount: 1543,
    inStock: true,
    features: ['WiFi enabled', '12-cup capacity', 'Programmable timer', 'Auto shut-off'],
    reviews: [
      { id: 'r4', userId: 'u4', userName: 'Maria G.', rating: 5, title: 'Love the app control!', comment: 'Being able to start my coffee from bed is life-changing.', date: '2026-01-10', helpful: 55 },
    ]
  },
  {
    id: '4',
    name: 'The Art of Programming',
    description: 'A comprehensive guide to modern software development practices, design patterns, and clean code principles.',
    price: 39.99,
    originalPrice: 54.99,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop',
    category: 'Books',
    brand: 'BookWorm',
    rating: 4.8,
    reviewCount: 3210,
    inStock: true,
    features: ['500+ pages', 'Code examples', 'Exercise problems', 'Updated 2026 edition'],
    reviews: [
      { id: 'r5', userId: 'u5', userName: 'Dev R.', rating: 5, title: 'Must read for developers', comment: 'Changed how I think about code architecture.', date: '2026-02-01', helpful: 89 },
    ]
  },
  {
    id: '5',
    name: 'Professional Yoga Mat',
    description: 'Extra-thick 6mm eco-friendly yoga mat with alignment lines. Non-slip surface for all types of practice.',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop',
    category: 'Sports',
    brand: 'ActiveLife',
    rating: 4.6,
    reviewCount: 987,
    inStock: true,
    features: ['6mm thick', 'Eco-friendly TPE', 'Alignment lines', 'Carrying strap included'],
    reviews: []
  },
  {
    id: '6',
    name: 'Luxury Skincare Set',
    description: 'Complete skincare routine with cleanser, toner, serum, and moisturizer. Made with natural ingredients.',
    price: 79.99,
    originalPrice: 119.99,
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop',
    category: 'Beauty',
    brand: 'GlowUp',
    rating: 4.4,
    reviewCount: 2156,
    inStock: true,
    features: ['Natural ingredients', '4-piece set', 'Dermatologist tested', 'Cruelty-free'],
    reviews: []
  },
  {
    id: '7',
    name: '4K Ultra HD Smart TV - 55"',
    description: 'Stunning 4K display with HDR10+, built-in streaming apps, and Dolby Atmos sound. Cinema experience at home.',
    price: 599.99,
    originalPrice: 799.99,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop',
    category: 'Electronics',
    brand: 'TechPro',
    rating: 4.6,
    reviewCount: 4532,
    inStock: true,
    features: ['4K UHD', 'HDR10+', 'Dolby Atmos', 'Smart TV with apps'],
    reviews: [
      { id: 'r6', userId: 'u1', userName: 'Alex M.', rating: 5, title: 'Stunning picture', comment: 'The colors are incredible. Best TV I have owned.', date: '2026-01-25', helpful: 67 },
    ]
  },
  {
    id: '8',
    name: 'Mechanical Keyboard - RGB',
    description: 'Premium mechanical keyboard with Cherry MX switches, per-key RGB lighting, and aircraft-grade aluminum frame.',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&h=400&fit=crop',
    category: 'Electronics',
    brand: 'TechPro',
    rating: 4.5,
    reviewCount: 1876,
    inStock: false,
    features: ['Cherry MX Blue switches', 'Per-key RGB', 'Aluminum frame', 'Detachable USB-C'],
    reviews: []
  },
  {
    id: '9',
    name: 'Running Shoes - Ultralight',
    description: 'Engineered mesh upper with responsive foam cushioning. Designed for speed and comfort on every run.',
    price: 119.99,
    originalPrice: 159.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    category: 'Sports',
    brand: 'ActiveLife',
    rating: 4.7,
    reviewCount: 3421,
    inStock: true,
    features: ['Engineered mesh', 'Responsive foam', 'Reflective details', 'Lightweight 220g'],
    reviews: []
  },
  {
    id: '10',
    name: 'Cast Iron Dutch Oven',
    description: 'Enameled cast iron dutch oven, perfect for slow cooking, braising, and baking. Oven-safe up to 500°F.',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop',
    category: 'Home & Kitchen',
    brand: 'HomeEssentials',
    rating: 4.8,
    reviewCount: 2987,
    inStock: true,
    features: ['5.5 quart', 'Enameled cast iron', 'Oven-safe 500°F', 'Dishwasher safe'],
    reviews: []
  },
  {
    id: '11',
    name: 'Building Blocks Mega Set',
    description: '1000-piece creative building block set for kids and adults. Compatible with all major brands.',
    price: 44.99,
    originalPrice: 59.99,
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d7dd0?w=400&h=400&fit=crop',
    category: 'Toys',
    brand: 'PlayTime',
    rating: 4.9,
    reviewCount: 5678,
    inStock: true,
    features: ['1000 pieces', 'Compatible with major brands', 'Storage box included', 'Ages 4+'],
    reviews: []
  },
  {
    id: '12',
    name: 'Wireless Charging Pad',
    description: 'Fast wireless charging pad compatible with all Qi-enabled devices. Sleek minimalist design.',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1586953208270-767889fa9b6a?w=400&h=400&fit=crop',
    category: 'Electronics',
    brand: 'TechPro',
    rating: 4.2,
    reviewCount: 1234,
    inStock: true,
    features: ['15W fast charge', 'Qi compatible', 'LED indicator', 'Anti-slip surface'],
    reviews: []
  },
];

export const sampleUser: User = {
  id: 'u1',
  name: 'Alex Morgan',
  email: 'alex.morgan@email.com',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  joinDate: '2024-06-15',
};

export const sampleOrders: Order[] = [
  {
    id: 'ORD-2026-001',
    items: [{ product: sampleProducts[0], quantity: 1 }],
    total: 249.99,
    date: '2026-02-20',
    status: 'delivered',
  },
  {
    id: 'ORD-2026-002',
    items: [{ product: sampleProducts[3], quantity: 2 }, { product: sampleProducts[11], quantity: 1 }],
    total: 109.97,
    date: '2026-02-25',
    status: 'shipped',
  },
  {
    id: 'ORD-2026-003',
    items: [{ product: sampleProducts[6], quantity: 1 }],
    total: 599.99,
    date: '2026-02-27',
    status: 'processing',
  },
];
