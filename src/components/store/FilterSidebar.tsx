'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SlidersHorizontal, ChevronDown, X } from 'lucide-react';
import { Category } from '@/types';
import { cn } from '@/lib/utils';

interface FilterSidebarProps {
  categories: Category[];
  currentCategorySlug?: string;
}

export default function FilterSidebar({ categories, currentCategorySlug }: FilterSidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [priceMin, setPriceMin] = useState(searchParams.get('minPrice') ?? '');
  const [priceMax, setPriceMax] = useState(searchParams.get('maxPrice') ?? '');
  const [openSections, setOpenSections] = useState<string[]>(['categorias', 'preco']);

  const toggleSection = (key: string) =>
    setOpenSections((prev) => prev.includes(key) ? prev.filter((s) => s !== key) : [...prev, key]);

  const applyFilters = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (priceMin) params.set('minPrice', priceMin); else params.delete('minPrice');
    if (priceMax) params.set('maxPrice', priceMax); else params.delete('maxPrice');
    router.push(`?${params.toString()}`);
  };

  const clearFilters = () => {
    setPriceMin('');
    setPriceMax('');
    router.push('?');
  };

  const hasFilters = priceMin || priceMax || searchParams.get('minPrice') || searchParams.get('maxPrice');

  return (
    <aside className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-bold flex items-center gap-2">
          <SlidersHorizontal size={16} className="text-yellow-400" />
          Filtros
        </h3>
        {hasFilters && (
          <button onClick={clearFilters} className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1">
            <X size={12} /> Limpar
          </button>
        )}
      </div>

      {/* Categorias */}
      <div className="border border-zinc-800 rounded-xl overflow-hidden mb-3">
        <button
          onClick={() => toggleSection('categorias')}
          className="w-full flex items-center justify-between p-3 text-sm font-medium text-white bg-zinc-900 hover:bg-zinc-800 transition-colors"
        >
          Categorias
          <ChevronDown size={16} className={cn('transition-transform', openSections.includes('categorias') ? 'rotate-180' : '')} />
        </button>
        {openSections.includes('categorias') && (
          <div className="bg-zinc-950 p-2 space-y-0.5">
            {categories.map((cat) => (
              <a
                key={cat.slug}
                href={`/categoria/${cat.slug}`}
                className={cn(
                  'block px-3 py-2 rounded-lg text-sm transition-colors',
                  currentCategorySlug === cat.slug
                    ? 'bg-yellow-400/20 text-yellow-400'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                )}
              >
                {cat.name}
                {cat.productCount !== undefined && (
                  <span className="ml-1 text-zinc-600 text-xs">({cat.productCount})</span>
                )}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Preço */}
      <div className="border border-zinc-800 rounded-xl overflow-hidden mb-3">
        <button
          onClick={() => toggleSection('preco')}
          className="w-full flex items-center justify-between p-3 text-sm font-medium text-white bg-zinc-900 hover:bg-zinc-800 transition-colors"
        >
          Faixa de Preço
          <ChevronDown size={16} className={cn('transition-transform', openSections.includes('preco') ? 'rotate-180' : '')} />
        </button>
        {openSections.includes('preco') && (
          <div className="bg-zinc-950 p-3 space-y-2">
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="Mín"
                value={priceMin}
                onChange={(e) => setPriceMin(e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 text-white text-sm px-2 py-1.5 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors"
              />
              <span className="text-zinc-600">–</span>
              <input
                type="number"
                placeholder="Máx"
                value={priceMax}
                onChange={(e) => setPriceMax(e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 text-white text-sm px-2 py-1.5 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors"
              />
            </div>
            <button
              onClick={applyFilters}
              className="w-full bg-yellow-400 hover:bg-yellow-300 text-black text-sm font-semibold py-1.5 rounded-lg transition-colors"
            >
              Aplicar
            </button>
          </div>
        )}
      </div>

      {/* Disponibilidade */}
      <div className="border border-zinc-800 rounded-xl overflow-hidden">
        <button
          onClick={() => toggleSection('estoque')}
          className="w-full flex items-center justify-between p-3 text-sm font-medium text-white bg-zinc-900 hover:bg-zinc-800 transition-colors"
        >
          Disponibilidade
          <ChevronDown size={16} className={cn('transition-transform', openSections.includes('estoque') ? 'rotate-180' : '')} />
        </button>
        {openSections.includes('estoque') && (
          <div className="bg-zinc-950 p-3 space-y-2">
            {['Em estoque', 'Todos os produtos'].map((opt) => (
              <label key={opt} className="flex items-center gap-2 cursor-pointer group">
                <input type="radio" name="stock" className="accent-yellow-400" />
                <span className="text-sm text-zinc-400 group-hover:text-white transition-colors">{opt}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
