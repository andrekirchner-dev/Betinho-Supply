'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Heart, ChevronRight, Star, Truck, ShieldCheck, RotateCcw, Minus, Plus, Share2 } from 'lucide-react';
import { Product, ProductVariant } from '@/types';
import { getProductBySlug, getProducts } from '@/lib/db';
import { formatCurrency, calculateDiscount } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import ProductGrid from '@/components/store/ProductGrid';
import toast from 'react-hot-toast';

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>();
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCartStore();

  useEffect(() => {
    async function load() {
      const p = await getProductBySlug(slug);
      setProduct(p);
      if (p) {
        const { data } = await getProducts({ categorySlug: p.category?.slug, perPage: 4 });
        setRelated(data.filter((r) => r.id !== p.id).slice(0, 4));
      }
      setLoading(false);
    }
    load();
  }, [slug]);

  if (loading) return <ProductSkeleton />;
  if (!product) return (
    <div className="text-center py-20 text-zinc-500">
      <p>Produto não encontrado.</p>
      <Link href="/" className="text-yellow-400 mt-4 inline-block hover:underline">← Voltar ao início</Link>
    </div>
  );

  const price = selectedVariant?.price ?? product.price;
  const stock = selectedVariant?.stock ?? product.stock;
  const discount = calculateDiscount(price, product.compareAtPrice ?? 0);
  const isOutOfStock = stock === 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addItem(product, quantity, selectedVariant);
    toast.success('Adicionado ao carrinho!');
  };

  return (
    <div className="space-y-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-zinc-500 flex-wrap">
        <Link href="/" className="hover:text-yellow-400 transition-colors">Início</Link>
        <ChevronRight size={14} />
        {product.category && (
          <>
            <Link href={`/categoria/${product.category.slug}`} className="hover:text-yellow-400 transition-colors">
              {product.category.name}
            </Link>
            <ChevronRight size={14} />
          </>
        )}
        <span className="text-white truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Product detail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Images */}
        <div className="space-y-3">
          <div className="aspect-square bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden relative">
            {product.images[selectedImage] ? (
              <Image
                src={product.images[selectedImage].url}
                alt={product.images[selectedImage].alt ?? product.name}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-zinc-600">
                <ShoppingCart size={64} />
              </div>
            )}
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                -{discount}%
              </span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {product.images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImage(i)}
                  className={`flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors ${
                    selectedImage === i ? 'border-yellow-400' : 'border-zinc-700 hover:border-zinc-500'
                  }`}
                >
                  <Image src={img.url} alt={img.alt ?? ''} width={64} height={64} className="object-cover w-full h-full" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="space-y-5">
          {product.brand && (
            <p className="text-zinc-500 text-sm uppercase tracking-wider font-medium">{product.brand}</p>
          )}
          <h1 className="text-white text-3xl font-black leading-tight">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className={i < 4 ? 'text-yellow-400 fill-yellow-400' : 'text-zinc-700'} />
              ))}
            </div>
            <span className="text-zinc-500 text-sm">4.0 (24 avaliações)</span>
          </div>

          {/* Price */}
          <div className="space-y-1">
            {product.compareAtPrice && product.compareAtPrice > price && (
              <p className="text-zinc-500 line-through text-lg">{formatCurrency(product.compareAtPrice)}</p>
            )}
            <p className="text-yellow-400 text-4xl font-black">{formatCurrency(price)}</p>
            <p className="text-zinc-400 text-sm">
              ou <strong className="text-white">12x de {formatCurrency(price / 12)}</strong> sem juros
            </p>
            <p className="text-green-400 text-sm font-medium">
              {formatCurrency(price * 0.95)} no PIX (5% off)
            </p>
          </div>

          {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div>
              <p className="text-zinc-400 text-sm mb-2">
                {Object.keys(product.variants[0].attributes)[0]}:{' '}
                <span className="text-white font-medium">{selectedVariant?.attributes[Object.keys(product.variants[0].attributes)[0]] ?? 'Selecione'}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    disabled={v.stock === 0}
                    className={`px-4 py-2 rounded-xl border text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                      selectedVariant?.id === v.id
                        ? 'border-yellow-400 bg-yellow-400/20 text-yellow-400'
                        : 'border-zinc-700 text-zinc-300 hover:border-zinc-500'
                    }`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Stock */}
          <p className={`text-sm font-medium ${isOutOfStock ? 'text-red-400' : stock <= 5 ? 'text-orange-400' : 'text-green-400'}`}>
            {isOutOfStock ? '✗ Esgotado' : stock <= 5 ? `⚠ Apenas ${stock} em estoque` : '✓ Em estoque'}
          </p>

          {/* Quantity + Add */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center border border-zinc-700 rounded-xl overflow-hidden">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="px-3 py-3 hover:bg-zinc-800 text-white transition-colors">
                <Minus size={16} />
              </button>
              <span className="px-4 text-white font-bold">{quantity}</span>
              <button onClick={() => setQuantity((q) => Math.min(stock, q + 1))} className="px-3 py-3 hover:bg-zinc-800 text-white transition-colors">
                <Plus size={16} />
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className="flex-1 flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 disabled:bg-zinc-700 disabled:text-zinc-500 text-black font-bold py-3 px-6 rounded-xl transition-colors min-w-[160px]"
            >
              <ShoppingCart size={18} />
              {isOutOfStock ? 'Esgotado' : 'Adicionar ao Carrinho'}
            </button>
            <button className="p-3 border border-zinc-700 text-zinc-400 hover:text-red-400 hover:border-red-400 rounded-xl transition-colors">
              <Heart size={18} />
            </button>
            <button className="p-3 border border-zinc-700 text-zinc-400 hover:text-white hover:border-zinc-500 rounded-xl transition-colors">
              <Share2 size={18} />
            </button>
          </div>

          {/* Shipping & guarantees */}
          <div className="space-y-2 pt-2 border-t border-zinc-800">
            {[
              { icon: Truck, text: 'Frete grátis acima de R$299' },
              { icon: ShieldCheck, text: 'Compra 100% segura' },
              { icon: RotateCcw, text: 'Devolução em até 7 dias' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm text-zinc-400">
                <Icon size={15} className="text-yellow-400 flex-shrink-0" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h2 className="text-white text-xl font-bold mb-4">Descrição do Produto</h2>
        <p className="text-zinc-400 leading-relaxed whitespace-pre-line">{product.description}</p>
        {product.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {product.tags.map((tag) => (
              <span key={tag} className="text-xs bg-zinc-800 text-zinc-400 px-2 py-1 rounded-full">{tag}</span>
            ))}
          </div>
        )}
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section>
          <h2 className="text-white text-2xl font-black mb-6">Produtos Relacionados</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}

function ProductSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 animate-pulse">
      <div className="aspect-square bg-zinc-800 rounded-2xl" />
      <div className="space-y-4">
        <div className="h-4 bg-zinc-800 rounded w-1/4" />
        <div className="h-8 bg-zinc-800 rounded w-3/4" />
        <div className="h-10 bg-zinc-800 rounded w-1/3" />
        <div className="h-12 bg-zinc-800 rounded" />
      </div>
    </div>
  );
}
