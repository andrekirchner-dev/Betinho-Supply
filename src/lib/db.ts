/**
 * Database Abstraction Layer
 * ─────────────────────────────────────────────────────────────
 * All data operations go through this layer.
 * To swap Supabase → Firebase, replace the implementations below.
 * The interface stays the same — components never import Supabase directly.
 */

import {
  Category,
  Coupon,
  DashboardStats,
  Order,
  OrderStatus,
  PaginatedResult,
  Product,
  ProductFilters,
  User,
  NewsPost,
} from '@/types';

// ─── Mock data helpers (used until backend is connected) ──────
import {
  MOCK_PRODUCTS,
  MOCK_CATEGORIES,
  MOCK_ORDERS,
  MOCK_USERS,
  MOCK_COUPONS,
} from './mock-data';

// ─── Products ─────────────────────────────────────────────────
export async function getProducts(
  filters: ProductFilters = {}
): Promise<PaginatedResult<Product>> {
  // TODO: replace with supabase query
  let results = [...MOCK_PRODUCTS];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    results = results.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    );
  }
  if (filters.categorySlug) {
    results = results.filter((p) => p.category?.slug === filters.categorySlug);
  }
  if (filters.minPrice !== undefined) {
    results = results.filter((p) => p.price >= filters.minPrice!);
  }
  if (filters.maxPrice !== undefined) {
    results = results.filter((p) => p.price <= filters.maxPrice!);
  }
  if (filters.inStock) {
    results = results.filter((p) => p.stock > 0);
  }
  if (filters.isFeatured) {
    results = results.filter((p) => p.isFeatured);
  }
  if (filters.sortBy === 'price_asc') results.sort((a, b) => a.price - b.price);
  if (filters.sortBy === 'price_desc') results.sort((a, b) => b.price - a.price);
  if (filters.sortBy === 'newest') results.sort((a, b) => (a.createdAt > b.createdAt ? -1 : 1));

  const page = filters.page ?? 1;
  const perPage = filters.perPage ?? 24;
  const total = results.length;
  const data = results.slice((page - 1) * perPage, page * perPage);

  return { data, total, page, perPage, totalPages: Math.ceil(total / perPage) };
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  // TODO: replace with supabase query
  return MOCK_PRODUCTS.find((p) => p.slug === slug) ?? null;
}

export async function getProductById(id: string): Promise<Product | null> {
  return MOCK_PRODUCTS.find((p) => p.id === id) ?? null;
}

export async function createProduct(
  data: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>
): Promise<Product> {
  // TODO: replace with supabase insert
  const product: Product = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  MOCK_PRODUCTS.push(product);
  return product;
}

export async function updateProduct(
  id: string,
  data: Partial<Product>
): Promise<Product | null> {
  // TODO: replace with supabase update
  const idx = MOCK_PRODUCTS.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  MOCK_PRODUCTS[idx] = { ...MOCK_PRODUCTS[idx], ...data, updatedAt: new Date().toISOString() };
  return MOCK_PRODUCTS[idx];
}

export async function deleteProduct(id: string): Promise<boolean> {
  // TODO: replace with supabase delete
  const idx = MOCK_PRODUCTS.findIndex((p) => p.id === id);
  if (idx === -1) return false;
  MOCK_PRODUCTS.splice(idx, 1);
  return true;
}

// ─── Categories ───────────────────────────────────────────────
export async function getCategories(): Promise<Category[]> {
  // TODO: replace with supabase query
  return MOCK_CATEGORIES;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  return MOCK_CATEGORIES.find((c) => c.slug === slug) ?? null;
}

export async function createCategory(
  data: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>
): Promise<Category> {
  const category: Category = {
    ...data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  MOCK_CATEGORIES.push(category);
  return category;
}

export async function updateCategory(
  id: string,
  data: Partial<Category>
): Promise<Category | null> {
  const idx = MOCK_CATEGORIES.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  MOCK_CATEGORIES[idx] = { ...MOCK_CATEGORIES[idx], ...data, updatedAt: new Date().toISOString() };
  return MOCK_CATEGORIES[idx];
}

export async function deleteCategory(id: string): Promise<boolean> {
  const idx = MOCK_CATEGORIES.findIndex((c) => c.id === id);
  if (idx === -1) return false;
  MOCK_CATEGORIES.splice(idx, 1);
  return true;
}

// ─── Orders ───────────────────────────────────────────────────
export async function getOrders(page = 1, perPage = 20): Promise<PaginatedResult<Order>> {
  const total = MOCK_ORDERS.length;
  const data = MOCK_ORDERS.slice((page - 1) * perPage, page * perPage);
  return { data, total, page, perPage, totalPages: Math.ceil(total / perPage) };
}

export async function getOrderById(id: string): Promise<Order | null> {
  return MOCK_ORDERS.find((o) => o.id === id) ?? null;
}

export async function getOrdersByUser(userId: string): Promise<Order[]> {
  return MOCK_ORDERS.filter((o) => o.userId === userId);
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus,
  trackingCode?: string
): Promise<Order | null> {
  const idx = MOCK_ORDERS.findIndex((o) => o.id === id);
  if (idx === -1) return null;
  MOCK_ORDERS[idx] = {
    ...MOCK_ORDERS[idx],
    status,
    ...(trackingCode ? { trackingCode } : {}),
    updatedAt: new Date().toISOString(),
  };
  return MOCK_ORDERS[idx];
}

// ─── Customers ────────────────────────────────────────────────
export async function getUsers(page = 1, perPage = 20): Promise<PaginatedResult<User>> {
  const total = MOCK_USERS.length;
  const data = MOCK_USERS.slice((page - 1) * perPage, page * perPage);
  return { data, total, page, perPage, totalPages: Math.ceil(total / perPage) };
}

export async function getUserById(id: string): Promise<User | null> {
  return MOCK_USERS.find((u) => u.id === id) ?? null;
}

// ─── Coupons ──────────────────────────────────────────────────
export async function getCoupons(): Promise<Coupon[]> {
  return MOCK_COUPONS;
}

export async function validateCoupon(
  code: string,
  orderValue: number
): Promise<{ valid: boolean; coupon?: Coupon; message?: string }> {
  const coupon = MOCK_COUPONS.find(
    (c) => c.code.toUpperCase() === code.toUpperCase() && c.isActive
  );
  if (!coupon) return { valid: false, message: 'Cupom não encontrado ou inativo.' };
  if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date())
    return { valid: false, message: 'Cupom expirado.' };
  if (coupon.maxUses && coupon.usedCount >= coupon.maxUses)
    return { valid: false, message: 'Cupom esgotado.' };
  if (coupon.minOrderValue && orderValue < coupon.minOrderValue)
    return {
      valid: false,
      message: `Pedido mínimo de R$ ${coupon.minOrderValue.toFixed(2)} para usar este cupom.`,
    };
  return { valid: true, coupon };
}

// ─── Dashboard ────────────────────────────────────────────────
export async function getDashboardStats(): Promise<DashboardStats> {
  // TODO: replace with real aggregations via supabase RPC or views
  return {
    totalRevenue: 48750.0,
    revenueGrowth: 12.5,
    totalOrders: MOCK_ORDERS.length,
    ordersGrowth: 8.2,
    totalCustomers: MOCK_USERS.length,
    customersGrowth: 5.1,
    lowStockProducts: MOCK_PRODUCTS.filter((p) => p.stock <= p.minStock).length,
    pendingOrders: MOCK_ORDERS.filter((o) => o.status === 'pending').length,
    recentOrders: MOCK_ORDERS.slice(0, 5),
    topProducts: MOCK_PRODUCTS.slice(0, 5).map((p) => ({ ...p, soldCount: Math.floor(Math.random() * 100) })),
    revenueByDay: Array.from({ length: 7 }, (_, i) => ({
      date: new Date(Date.now() - i * 86400000).toISOString().split('T')[0],
      revenue: Math.floor(Math.random() * 5000) + 1000,
    })).reverse(),
  };
}

// ─── News ─────────────────────────────────────────────────────
export async function getNewsPosts(): Promise<NewsPost[]> {
  return [];
}
