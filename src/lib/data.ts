import { Product, Category, User, Order, Review, InventoryItem } from '@/types';

// Sample products data
export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life and crystal-clear audio quality.',
    price: 199.99,
    originalPrice: 249.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop'
    ],
    stock: 25,
    rating: 4.5,
    reviewCount: 128,
    tags: ['wireless', 'bluetooth', 'noise-cancelling'],
    featured: true,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-20')
  },
  {
    id: '2',
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable and sustainable organic cotton t-shirt available in multiple colors and sizes.',
    price: 29.99,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=500&h=500&fit=crop'
    ],
    stock: 50,
    rating: 4.2,
    reviewCount: 89,
    tags: ['organic', 'cotton', 'sustainable'],
    featured: false,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-18')
  },
  {
    id: '3',
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracking watch with heart rate monitoring, GPS, and 7-day battery life.',
    price: 299.99,
    originalPrice: 349.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500&h=500&fit=crop'
    ],
    stock: 15,
    rating: 4.7,
    reviewCount: 203,
    tags: ['fitness', 'smartwatch', 'gps'],
    featured: true,
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-22')
  },
  {
    id: '4',
    name: 'Ceramic Coffee Mug Set',
    description: 'Beautiful handcrafted ceramic coffee mugs, perfect for your morning routine. Set of 4.',
    price: 39.99,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&h=500&fit=crop'
    ],
    stock: 30,
    rating: 4.3,
    reviewCount: 67,
    tags: ['ceramic', 'coffee', 'handcrafted'],
    featured: false,
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-16')
  },
  {
    id: '5',
    name: 'Professional Camera Lens',
    description: '85mm f/1.4 professional portrait lens with exceptional image quality and beautiful bokeh.',
    price: 899.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=500&h=500&fit=crop'
    ],
    stock: 8,
    rating: 4.9,
    reviewCount: 45,
    tags: ['camera', 'lens', 'photography'],
    featured: true,
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-25')
  },
  {
    id: '6',
    name: 'Minimalist Desk Lamp',
    description: 'Modern LED desk lamp with adjustable brightness and color temperature. Perfect for any workspace.',
    price: 79.99,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=500&fit=crop'
    ],
    stock: 20,
    rating: 4.4,
    reviewCount: 92,
    tags: ['led', 'desk', 'minimalist'],
    featured: false,
    createdAt: new Date('2024-01-14'),
    updatedAt: new Date('2024-01-21')
  }
];

// Sample categories data
export const categories: Category[] = [
  {
    id: 'electronics',
    name: 'Electronics',
    description: 'Latest gadgets and electronic devices',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=200&fit=crop',
    productCount: 3
  },
  {
    id: 'clothing',
    name: 'Clothing',
    description: 'Fashion and apparel for all occasions',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=200&fit=crop',
    productCount: 1
  },
  {
    id: 'home',
    name: 'Home & Garden',
    description: 'Everything for your home and garden',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop',
    productCount: 2
  },
  {
    id: 'books',
    name: 'Books',
    description: 'Books and educational materials',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop',
    productCount: 0
  },
  {
    id: 'sports',
    name: 'Sports & Outdoors',
    description: 'Sports equipment and outdoor gear',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
    productCount: 0
  }
];

// Sample users data
export const users: User[] = [
  {
    id: '1',
    email: 'john.doe@example.com',
    name: 'John Doe',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    createdAt: new Date('2024-01-01'),
    lastLogin: new Date('2024-01-25')
  },
  {
    id: '2',
    email: 'jane.smith@example.com',
    name: 'Jane Smith',
    role: 'customer',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop',
    createdAt: new Date('2024-01-03'),
    lastLogin: new Date('2024-01-24')
  },
  {
    id: '3',
    email: 'admin@example.com',
    name: 'Admin User',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    createdAt: new Date('2023-12-01'),
    lastLogin: new Date('2024-01-25')
  }
];

// Sample orders data
export const orders: Order[] = [
  {
    id: 'order-1',
    userId: '1',
    items: [
      {
        productId: '1',
        quantity: 1,
        price: 199.99
      },
      {
        productId: '4',
        quantity: 2,
        price: 39.99
      }
    ],
    total: 279.97,
    status: 'delivered',
    shippingAddress: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    },
    paymentMethod: 'credit_card',
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-23')
  },
  {
    id: 'order-2',
    userId: '2',
    items: [
      {
        productId: '3',
        quantity: 1,
        price: 299.99
      }
    ],
    total: 299.99,
    status: 'processing',
    shippingAddress: {
      street: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90210',
      country: 'USA'
    },
    paymentMethod: 'paypal',
    createdAt: new Date('2024-01-24'),
    updatedAt: new Date('2024-01-24')
  }
];

// Sample reviews data
export const reviews: Review[] = [
  {
    id: 'review-1',
    productId: '1',
    userId: '1',
    userName: 'John Doe',
    userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    rating: 5,
    title: 'Excellent sound quality!',
    comment: 'These headphones exceeded my expectations. The noise cancellation is fantastic and the battery life is as advertised.',
    helpful: 12,
    verified: true,
    createdAt: new Date('2024-01-22')
  },
  {
    id: 'review-2',
    productId: '1',
    userId: '2',
    userName: 'Jane Smith',
    userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop',
    rating: 4,
    title: 'Great value for money',
    comment: 'Good headphones overall. The only minor issue is that they can feel a bit heavy after extended use.',
    helpful: 8,
    verified: true,
    createdAt: new Date('2024-01-21')
  },
  {
    id: 'review-3',
    productId: '3',
    userId: '1',
    userName: 'John Doe',
    userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    rating: 5,
    title: 'Perfect fitness companion',
    comment: 'This watch has everything I need for tracking my workouts. The GPS is accurate and the heart rate monitor works great.',
    helpful: 15,
    verified: true,
    createdAt: new Date('2024-01-23')
  }
];

// Sample inventory data
export const inventory: InventoryItem[] = [
  {
    id: 'inv-1',
    productId: '1',
    sku: 'WBH-001',
    quantity: 25,
    reserved: 3,
    available: 22,
    reorderLevel: 10,
    supplier: 'TechSupplier Inc.',
    lastRestocked: new Date('2024-01-15'),
    cost: 120.00
  },
  {
    id: 'inv-2',
    productId: '2',
    sku: 'OCT-002',
    quantity: 50,
    reserved: 5,
    available: 45,
    reorderLevel: 20,
    supplier: 'Organic Textiles Co.',
    lastRestocked: new Date('2024-01-10'),
    cost: 15.00
  },
  {
    id: 'inv-3',
    productId: '3',
    sku: 'SFW-003',
    quantity: 15,
    reserved: 2,
    available: 13,
    reorderLevel: 5,
    supplier: 'Smart Devices Ltd.',
    lastRestocked: new Date('2024-01-12'),
    cost: 180.00
  },
  {
    id: 'inv-4',
    productId: '4',
    sku: 'CCM-004',
    quantity: 30,
    reserved: 4,
    available: 26,
    reorderLevel: 15,
    supplier: 'Ceramic Crafts',
    lastRestocked: new Date('2024-01-08'),
    cost: 20.00
  },
  {
    id: 'inv-5',
    productId: '5',
    sku: 'PCL-005',
    quantity: 8,
    reserved: 1,
    available: 7,
    reorderLevel: 3,
    supplier: 'Pro Camera Equipment',
    lastRestocked: new Date('2024-01-05'),
    cost: 650.00
  },
  {
    id: 'inv-6',
    productId: '6',
    sku: 'MDL-006',
    quantity: 20,
    reserved: 2,
    available: 18,
    reorderLevel: 8,
    supplier: 'Modern Lighting Co.',
    lastRestocked: new Date('2024-01-14'),
    cost: 45.00
  }
];

// Chart data for admin dashboard
export const chartData = {
  salesOverTime: [
    { month: 'Jan', sales: 12500, orders: 45 },
    { month: 'Feb', sales: 15200, orders: 52 },
    { month: 'Mar', sales: 18900, orders: 68 },
    { month: 'Apr', sales: 22100, orders: 75 },
    { month: 'May', sales: 19800, orders: 71 },
    { month: 'Jun', sales: 25600, orders: 89 }
  ],
  categoryDistribution: [
    { category: 'Electronics', value: 45, sales: 28500 },
    { category: 'Clothing', value: 25, sales: 15800 },
    { category: 'Home & Garden', value: 20, sales: 12600 },
    { category: 'Books', value: 6, sales: 3800 },
    { category: 'Sports', value: 4, sales: 2500 }
  ],
  topProducts: [
    { name: 'Wireless Headphones', sales: 156, revenue: 31200 },
    { name: 'Smart Fitness Watch', sales: 89, revenue: 26700 },
    { name: 'Camera Lens', sales: 34, revenue: 30600 },
    { name: 'Desk Lamp', sales: 67, revenue: 5360 },
    { name: 'Coffee Mug Set', sales: 45, revenue: 1800 }
  ],
  revenueByMonth: [
    { month: 'Jan', revenue: 12500, profit: 3750 },
    { month: 'Feb', revenue: 15200, profit: 4560 },
    { month: 'Mar', revenue: 18900, profit: 5670 },
    { month: 'Apr', revenue: 22100, profit: 6630 },
    { month: 'May', revenue: 19800, profit: 5940 },
    { month: 'Jun', revenue: 25600, profit: 7680 }
  ]
};

// Export aliases to avoid import name mismatches
export { products as seedProducts };
export { categories as seedCategories };
export { users as seedUsers };
export { orders as seedOrders };
export { reviews as seedReviews };
export { inventory as seedInventory };