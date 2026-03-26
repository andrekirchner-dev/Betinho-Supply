'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { Product } from '@/types';
import { formatCurrency, calculateDiscount } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import toast from 'react-hot-toast';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className }: ProductCardProps) {
  const { addItem } = useCartStore();
  const discount = calculateDiscount(product.price, product.compareAtPrice ?? 0);
  const primaryImage = product.images.find((i) => i.isPrimary) ?? product.images[0];
  const isOutOfStock = product.stock === 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;
    addItem(product);
    toast.success('Produto adicionado ao carrinho!', { duration: 2000 });
  };

  return (
    <Link
      href={`/produto/${product.slug}`}
      className={cn(
        'group relative bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden flex flex-col hover:border-yellow-400/50 hover:shadow-lg hover:shadow-yellow-400/10 transition-all duration-300',
        className
      )}
    >
      {/* Badges */}
      <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
        {product.isNew && (
          <span className="bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">NOVO</span>
        )}
        {discount > 0 && (
          <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-{discount}%</span>
        )}
        {isOutOfStock && (
          <span className="bg-zinc-600 text-zinc-300 text-[10px] font-bold px-2 py-0.5 rounded-full">ESGOTADO</span>
        )}
      </div>

      {/* Wishlist */}
      <button
        className="absolute top-2 right-2 z-10 p-1.5 bg-black/50 hover:bg-black/80 rounded-full text-zinc-400 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
        onClick={(e) => { e.preventDefault(); toast.success('Adicionado aos favoritos'); }}
        aria-label="Favoritar"
      >
        <Heart size={14} />
      </button>

      {/* Image */}
      <div className="aspect-square bg-zinc-800 overflow-hidden relative">
        {primaryImage ? (
          <Image
            src={primaryImage.url}
            alt={primaryImage.alt ?? product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-zinc-600">
            <ShoppingCart size={32} />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3 flex flex-col flex-1">
        {product.brand && (
          <p className="text-zinc-500 text-[11px] uppercase tracking-wider mb-1">{product.brand}</p>
        )}
        <p className="text-white text-sm font-medium leading-snug line-clamp-2 flex-1">{product.name}</p>

        {/* Rating placeholder */}
        <div className="flex items-center gap-1 mt-1.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={11} className={i < 4 ? 'text-yellow-400 fill-yellow-400' : 'text-zinc-700'} />
          ))}
          <span className="text-zinc-600 text-[10px] ml-0.5">(4.0)</span>
        </div>

        {/* Price */}
        <div className="mt-2">
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <p className="text-zinc-600 text-xs line-through">{formatCurrency(product.compareAtPrice)}</p>
          )}
          <p className="text-yellow-400 font-bold text-lg leading-tight">{formatCurrency(product.price)}</p>
          <p className="text-zinc-500 text-[11px]">ou 12x de {formatCurrency(product.price / 12)}</p>
        </div>

        {/* Add to cart */}
        <button
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className={cn(
            'mt-3 w-full flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-semibold transition-colors',
            isOutOfStock
              ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed'
              : 'bg-yellow-400 hover:bg-yellow-300 text-black'
          )}
        >
          <ShoppingCart size={15} />
          {isOutOfStock ? 'Esgotado' : 'Comprar'}
        </button>
      </div>
    </Link>
  );
}
