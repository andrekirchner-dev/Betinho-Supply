import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Cart, CartItem, Coupon, Product, ProductVariant } from '@/types';
import { validateCoupon } from '@/lib/db';

interface CartStore extends Cart {
  isOpen: boolean;
  addItem: (product: Product, quantity?: number, variant?: ProductVariant) => void;
  removeItem: (productId: string, variantId?: string) => void;
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  applyCoupon: (code: string) => Promise<{ success: boolean; message: string }>;
  removeCoupon: () => void;
  couponData: Coupon | null;
}

function recalculate(items: CartItem[], couponData: Coupon | null): Omit<Cart, 'items' | 'couponCode'> {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  let discount = 0;
  let shipping = subtotal > 0 ? 19.9 : 0;

  if (couponData) {
    if (couponData.type === 'percentage') {
      discount = (subtotal * couponData.value) / 100;
    } else if (couponData.type === 'fixed') {
      discount = couponData.value;
    } else if (couponData.type === 'free_shipping') {
      shipping = 0;
    }
  }

  // Free shipping thresholds
  if (subtotal >= 299) shipping = 0;
  else if (subtotal >= 199) shipping = 0; // SP region — simplified

  const total = Math.max(0, subtotal - discount + shipping);
  return { subtotal, discount, shipping, total };
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      subtotal: 0,
      discount: 0,
      shipping: 0,
      total: 0,
      couponCode: undefined,
      couponData: null,
      isOpen: false,

      addItem: (product, quantity = 1, variant) => {
        const { items, couponData } = get();
        const key = variant ? variant.id : product.id;
        const existing = items.find(
          (i) => (variant ? i.variantId === key : i.productId === product.id && !i.variantId)
        );
        let newItems: CartItem[];
        if (existing) {
          newItems = items.map((i) =>
            (variant ? i.variantId === key : i.productId === product.id && !i.variantId)
              ? { ...i, quantity: i.quantity + quantity }
              : i
          );
        } else {
          const price = variant ? variant.price : product.price;
          newItems = [...items, { productId: product.id, variantId: variant?.id, product, variant, quantity, price }];
        }
        set({ items: newItems, isOpen: true, ...recalculate(newItems, couponData) });
      },

      removeItem: (productId, variantId) => {
        const { items, couponData } = get();
        const newItems = items.filter((i) =>
          variantId ? i.variantId !== variantId : i.productId !== productId
        );
        set({ items: newItems, ...recalculate(newItems, couponData) });
      },

      updateQuantity: (productId, quantity, variantId) => {
        const { items, couponData } = get();
        if (quantity <= 0) {
          get().removeItem(productId, variantId);
          return;
        }
        const newItems = items.map((i) =>
          (variantId ? i.variantId === variantId : i.productId === productId && !i.variantId)
            ? { ...i, quantity }
            : i
        );
        set({ items: newItems, ...recalculate(newItems, couponData) });
      },

      clearCart: () =>
        set({ items: [], subtotal: 0, discount: 0, shipping: 0, total: 0, couponCode: undefined, couponData: null }),

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),

      applyCoupon: async (code) => {
        const { items, subtotal } = get();
        if (items.length === 0) return { success: false, message: 'Adicione produtos ao carrinho primeiro.' };
        const result = await validateCoupon(code, subtotal);
        if (result.valid && result.coupon) {
          set((s) => ({
            couponCode: code.toUpperCase(),
            couponData: result.coupon!,
            ...recalculate(s.items, result.coupon!),
          }));
          return { success: true, message: 'Cupom aplicado com sucesso!' };
        }
        return { success: false, message: result.message ?? 'Cupom inválido.' };
      },

      removeCoupon: () => {
        const { items } = get();
        set({ couponCode: undefined, couponData: null, ...recalculate(items, null) });
      },
    }),
    { name: 'betinho-cart', skipHydration: true }
  )
);
