'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Trash2, Plus, Minus, ArrowLeft, Tag, X } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { formatCurrency } from '@/lib/utils';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function CartPage() {
  const {
    items, removeItem, updateQuantity, subtotal, discount, shipping, total,
    couponCode, applyCoupon, removeCoupon,
  } = useCartStore();
  const [couponInput, setCouponInput] = useState('');
  const [applying, setApplying] = useState(false);

  const handleApply = async () => {
    if (!couponInput.trim()) return;
    setApplying(true);
    const r = await applyCoupon(couponInput.trim());
    setApplying(false);
    r.success ? toast.success(r.message) : toast.error(r.message);
    if (r.success) setCouponInput('');
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-5 text-center">
        <ShoppingCart size={64} className="text-zinc-700" />
        <h1 className="text-white text-2xl font-bold">Carrinho vazio</h1>
        <p className="text-zinc-500">Adicione produtos para continuar.</p>
        <Link href="/" className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-xl transition-colors">
          Continuar Comprando
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <Link href="/" className="text-zinc-400 hover:text-white transition-colors"><ArrowLeft size={20} /></Link>
        <h1 className="text-white text-2xl font-black">Carrinho ({items.reduce((s, i) => s + i.quantity, 0)} itens)</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-3">
          {items.map((item) => (
            <div key={item.variantId ?? item.productId} className="flex gap-4 bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
              <div className="w-24 h-24 bg-zinc-800 rounded-xl overflow-hidden flex-shrink-0 relative">
                {item.product.images[0] ? (
                  <Image src={item.product.images[0].url} alt={item.product.name} fill className="object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-600 text-xs">Foto</div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <Link href={`/produto/${item.product.slug}`} className="text-white font-semibold hover:text-yellow-400 transition-colors line-clamp-2">
                  {item.product.name}
                </Link>
                {item.variant && <p className="text-zinc-500 text-sm mt-0.5">{item.variant.name}</p>}
                <p className="text-yellow-400 font-bold text-lg mt-2">{formatCurrency(item.price * item.quantity)}</p>
                <div className="flex items-center gap-3 mt-3 flex-wrap">
                  <div className="flex items-center border border-zinc-700 rounded-lg overflow-hidden">
                    <button onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)} className="px-2.5 py-1.5 hover:bg-zinc-800 text-white transition-colors"><Minus size={14} /></button>
                    <span className="px-3 text-white text-sm">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)} className="px-2.5 py-1.5 hover:bg-zinc-800 text-white transition-colors"><Plus size={14} /></button>
                  </div>
                  <p className="text-zinc-600 text-sm">{formatCurrency(item.price)} un.</p>
                  <button onClick={() => removeItem(item.productId, item.variantId)} className="ml-auto text-zinc-600 hover:text-red-400 transition-colors p-1">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          <Link href="/" className="flex items-center gap-2 text-zinc-400 hover:text-yellow-400 text-sm transition-colors mt-2">
            <ArrowLeft size={14} /> Continuar Comprando
          </Link>
        </div>

        {/* Summary */}
        <div className="space-y-4">
          {/* Coupon */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4">
            <p className="text-white font-semibold mb-3 flex items-center gap-2"><Tag size={16} className="text-yellow-400" />Cupom de Desconto</p>
            {couponCode ? (
              <div className="flex items-center justify-between bg-green-900/30 border border-green-700 rounded-xl px-4 py-2.5">
                <span className="text-green-400 font-semibold">{couponCode}</span>
                <button onClick={removeCoupon} className="text-zinc-500 hover:text-red-400"><X size={16} /></button>
              </div>
            ) : (
              <div className="flex gap-2">
                <input value={couponInput} onChange={(e) => setCouponInput(e.target.value.toUpperCase())} placeholder="Código do cupom"
                  className="flex-1 bg-zinc-800 border border-zinc-700 text-white text-sm px-3 py-2.5 rounded-xl placeholder-zinc-500 focus:outline-none focus:border-yellow-400 transition-colors"
                  onKeyDown={(e) => e.key === 'Enter' && handleApply()} />
                <button onClick={handleApply} disabled={applying || !couponInput}
                  className="bg-zinc-700 hover:bg-zinc-600 disabled:opacity-50 text-white text-sm px-4 py-2.5 rounded-xl font-semibold transition-colors">
                  {applying ? '...' : 'OK'}
                </button>
              </div>
            )}
          </div>

          {/* Totals */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3">
            <h2 className="text-white font-bold text-lg">Resumo do Pedido</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span><span>{formatCurrency(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>Desconto (cupom)</span><span>– {formatCurrency(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-zinc-400">
                <span>Frete</span>
                <span>{shipping === 0 ? <span className="text-green-400">Grátis</span> : formatCurrency(shipping)}</span>
              </div>
            </div>
            <div className="border-t border-zinc-800 pt-3 flex justify-between text-white font-black text-xl">
              <span>Total</span><span className="text-yellow-400">{formatCurrency(total)}</span>
            </div>
            <p className="text-zinc-500 text-xs">12x de {formatCurrency(total / 12)} sem juros</p>
            <Link href="/checkout" className="block w-full bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3.5 rounded-xl text-center transition-colors">
              Finalizar Compra
            </Link>
          </div>

          {/* Free shipping info */}
          {subtotal < 299 && (
            <div className="bg-blue-900/20 border border-blue-800/40 rounded-xl p-3 text-sm text-blue-300">
              Faltam <strong>{formatCurrency(299 - subtotal)}</strong> para frete grátis!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
