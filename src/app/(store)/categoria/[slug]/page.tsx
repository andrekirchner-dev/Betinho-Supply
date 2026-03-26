import { notFound } from 'next/navigation';
import { getCategories, getCategoryBySlug, getProducts } from '@/lib/db';
import ProductGrid from '@/components/store/ProductGrid';
import FilterSidebar from '@/components/store/FilterSidebar';
import { ChevronRight, SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Mais Recentes' },
  { value: 'price_asc', label: 'Menor Preço' },
  { value: 'price_desc', label: 'Maior Preço' },
  { value: 'name', label: 'A–Z' },
];

interface Props {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string>>;
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = await searchParams;

  const [category, categories] = await Promise.all([
    getCategoryBySlug(slug),
    getCategories(),
  ]);
  if (!category) notFound();

  const { data: products, total } = await getProducts({
    categorySlug: slug,
    minPrice: sp.minPrice ? Number(sp.minPrice) : undefined,
    maxPrice: sp.maxPrice ? Number(sp.maxPrice) : undefined,
    inStock: sp.inStock === 'true',
    sortBy: (sp.sortBy as never) ?? 'newest',
    page: sp.page ? Number(sp.page) : 1,
    perPage: 24,
  });

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-zinc-500 mb-6">
        <Link href="/" className="hover:text-yellow-400 transition-colors">Início</Link>
        <ChevronRight size={14} />
        <span className="text-white font-medium">{category.name}</span>
      </nav>

      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className="hidden lg:block w-56 flex-shrink-0">
          <FilterSidebar categories={categories} currentCategorySlug={slug} />
        </aside>

        {/* Main */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-6 gap-4">
            <div>
              <h1 className="text-white text-2xl font-black">{category.name}</h1>
              <p className="text-zinc-500 text-sm mt-1">{total} produto{total !== 1 ? 's' : ''}</p>
            </div>
            <div className="flex items-center gap-2">
              {/* Mobile filter button */}
              <button className="lg:hidden flex items-center gap-2 border border-zinc-700 text-zinc-300 text-sm px-3 py-2 rounded-lg hover:border-yellow-400 transition-colors">
                <SlidersHorizontal size={14} /> Filtros
              </button>
              {/* Sort */}
              <select
                defaultValue={sp.sortBy ?? 'newest'}
                className="bg-zinc-900 border border-zinc-700 text-zinc-300 text-sm px-3 py-2 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          <ProductGrid products={products} emptyMessage="Nenhum produto nesta categoria." />
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ slug: c.slug }));
}
