import Link from 'next/link';
import Image from 'next/image';
import { Category } from '@/types';
import { ArrowRight } from 'lucide-react';

interface CategoryGridProps {
  categories: Category[];
}

export default function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white text-2xl font-black">Comprar por Categoria</h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/categoria/${cat.slug}`}
            className="group relative bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden aspect-square flex items-end hover:border-yellow-400/50 transition-all duration-300"
          >
            {/* Background image */}
            {cat.imageUrl ? (
              <Image
                src={cat.imageUrl}
                alt={cat.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-60"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900" />
            )}

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

            {/* Content */}
            <div className="relative w-full p-4">
              <p className="text-white font-bold text-sm leading-tight">{cat.name}</p>
              {cat.productCount !== undefined && (
                <p className="text-zinc-400 text-xs mt-0.5">{cat.productCount} produtos</p>
              )}
              <div className="flex items-center gap-1 text-yellow-400 text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Ver todos</span>
                <ArrowRight size={12} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
