// ============================================================
// BETINHO SUPPLY — Core Types
// ============================================================

export type ProductStatus = 'active' | 'inactive' | 'out_of_stock';
export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'refunded';
export type PaymentMethod = 'credit_card' | 'pix' | 'boleto';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';
export type UserRole = 'customer' | 'admin' | 'super_admin';

// ─── Category ────────────────────────────────────────────────
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl?: string;
  parentId?: string;
  parent?: Category;
  children?: Category[];
  productCount?: number;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

// ─── Product ─────────────────────────────────────────────────
export interface ProductImage {
  id: string;
  url: string;
  alt?: string;
  isPrimary: boolean;
  sortOrder: number;
}

export interface ProductVariant {
  id: string;
  name: string;        // e.g. "Preto 3RL" / "Tamanho M"
  sku: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  attributes: Record<string, string>; // { cor: "preto", tamanho: "M" }
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  sku: string;
  price: number;
  compareAtPrice?: number;   // original price for discount display
  costPrice?: number;        // admin only
  stock: number;
  minStock: number;          // low-stock alert threshold
  categoryId: string;
  category?: Category;
  images: ProductImage[];
  variants?: ProductVariant[];
  tags: string[];
  brand?: string;
  status: ProductStatus;
  isFeatured: boolean;
  isNew: boolean;
  weight?: number;           // kg, for shipping calc
  dimensions?: { width: number; height: number; depth: number };
  createdAt: string;
  updatedAt: string;
}

// ─── Cart ─────────────────────────────────────────────────────
export interface CartItem {
  productId: string;
  variantId?: string;
  product: Product;
  variant?: ProductVariant;
  quantity: number;
  price: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  couponCode?: string;
}

// ─── Coupon ───────────────────────────────────────────────────
export type CouponType = 'percentage' | 'fixed' | 'free_shipping';

export interface Coupon {
  id: string;
  code: string;
  type: CouponType;
  value: number;
  minOrderValue?: number;
  maxUses?: number;
  usedCount: number;
  isActive: boolean;
  expiresAt?: string;
  createdAt: string;
}

// ─── Address ─────────────────────────────────────────────────
export interface Address {
  id?: string;
  name: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault?: boolean;
}

// ─── User / Customer ──────────────────────────────────────────
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  cpf?: string;
  birthDate?: string;
  role: UserRole;
  addresses?: Address[];
  loyaltyPoints: number;
  createdAt: string;
  updatedAt: string;
}

// ─── Order ────────────────────────────────────────────────────
export interface OrderItem {
  id: string;
  productId: string;
  variantId?: string;
  product: Product;
  variant?: ProductVariant;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  user?: User;
  items: OrderItem[];
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
  couponCode?: string;
  shippingAddress: Address;
  trackingCode?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Pagination ───────────────────────────────────────────────
export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  perPage: number;
  totalPages: number;
}

// ─── Filters ──────────────────────────────────────────────────
export interface ProductFilters {
  search?: string;
  categorySlug?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  isFeatured?: boolean;
  brand?: string;
  tags?: string[];
  sortBy?: 'name' | 'price_asc' | 'price_desc' | 'newest' | 'bestseller';
  page?: number;
  perPage?: number;
}

// ─── Dashboard Stats ─────────────────────────────────────────
export interface DashboardStats {
  totalRevenue: number;
  revenueGrowth: number;
  totalOrders: number;
  ordersGrowth: number;
  totalCustomers: number;
  customersGrowth: number;
  lowStockProducts: number;
  pendingOrders: number;
  recentOrders: Order[];
  topProducts: Array<Product & { soldCount: number }>;
  revenueByDay: Array<{ date: string; revenue: number }>;
}

// ─── News/Blog ────────────────────────────────────────────────
export interface NewsPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  imageUrl?: string;
  author: string;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}
