'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, ShoppingCart, Trash2, Plus, Minus, Tag } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { formatCurrency } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function CartDrawer() {
  const {
    isOpen, closeCart, items, removeItem, updateQuantity,
    subtotal, discount, shipping, total, couponCode,
    applyCoupon, removeCoupon,
  } = useCartStore();

  const [couponInput, setCouponInput] = useState('');
  const [applying, setApplying] = useState(false);

  // Prevent body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return;
    setApplying(true);
    const result = await applyCoupon(couponInput.trim());
    setApplying(false);
    if (result.success) {
      toast.success(result.message);
      setCouponInput('');
    } else {
      toast.error(result.message);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-50" onClick={closeCart} />
      <aside className="fixed inset-y-0 right-0 w-full sm:w-96 bg-zinc-900 z-50 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-zinc-800">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <ShoppingCart size={20} className="text-yellow-400" />
            Carrinho ({items.reduce((s, i) => s + i.quantity, 0)})
          </div>
          <button onClick={closeCart} className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-zinc-500 gap-4">
              <ShoppingCart size={48} className="opacity-30" />
              <p className="text-sm">Seu carrinho está vazio</p>
              <button onClick={closeCart} className="text-yellow-400 text-sm hover:underline">
                Continuar comprando
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.variantId ?? item.productId} className="flex gap-3 bg-zinc-800 rounded-xl p-3">
                <div className="w-16 h-16 bg-zinc-700 rounded-lg overflow-hidden flex-shrink-0 relative">
                  {item.product.images[0] ? (
                    <Image src={item.product.images[0].url} alt={item.product.name} fill className="object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-zinc-500 text-xs">Foto</div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium leading-tight line-clamp-2">{item.product.name}</p>
                  {item.variant && <p className="text-zinc-400 text-xs mt-0.5">{item.variant.name}</p>}
                  <p className="text-yellow-400 font-bold text-sm mt-1">{formatCurrency(item.price * item.quantity)}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)}
                      className="w-7 h-7 bg-zinc-700 hover:bg-zinc-600 rounded-lg flex items-center justify-center text-white transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="text-white text-sm w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)}
                      className="w-7 h-7 bg-zinc-700 hover:bg-zinc-600 rounded-lg flex items-center justify-center text-white transition-colors"
                    >
                      <Plus size={12} />
                    </button>
                    <button
                      onClick={() => removeItem(item.productId, item.variantId)}
                      className="ml-auto p-1.5 text-zinc-500 hover:text-red-400 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-4 border-t border-zinc-800 space-y-3">
            {/* Coupon */}
            {couponCode ? (
              <div className="flex items-center justify-between bg-green-900/30 border border-green-700 rounded-lg px-3 py-2">
                <span className="text-green-400 text-sm flex items-center gap-1.5">
                  <Tag size={14} /> {couponCode}
                </span>
                <button onClick={removeCoupon} className="text-zinc-500 hover:text-red-400">
                  <X size={14} />
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Cupom de desconto"
                  className="flex-1 bg-zinc-800 border border-zinc-700 text-white text-sm px-3 py-2 rounded-lg placeholder-zinc-500 focus:outline-none focus:border-yellow-400 transition-colors"
                  onKeyDown={(e) => e.key === 'Enter' && handleApplyCoupon()}
                />
                <button
                  onClick={handleApplyCoupon}
                  disabled={applying || !couponInput}
                  className="bg-zinc-700 hover:bg-zinc-600 disabled:opacity-50 text-white text-sm px-3 py-2 rounded-lg transition-colors"
                >
                  {applying ? '...' : 'Aplicar'}
                </button>
              </div>
            )}

            {/* Totals */}
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span><span>{formatCurrency(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>Desconto</span><span>– {formatCurrency(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-zinc-400">
                <span>Frete</span>
                <span>{shipping === 0 ? <span className="text-green-400">Grátis</span> : formatCurrency(shipping)}</span>
              </div>
              <div className="flex justify-between text-white font-bold text-base pt-1 border-t border-zinc-700">
                <span>Total</span><span className="text-yellow-400">{formatCurrency(total)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3 rounded-xl text-center transition-colors"
            >
              Finalizar Compra
            </Link>
            <button onClick={closeCart} className="block w-full text-zinc-400 text-sm text-center hover:text-white transition-colors">
              Continuar Comprando
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
