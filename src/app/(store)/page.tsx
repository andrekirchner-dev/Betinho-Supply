import { getProducts, getCategories } from '@/lib/db';
import HeroBanner from '@/components/store/HeroBanner';
import CategoryGrid from '@/components/store/CategoryGrid';
import ProductGrid from '@/components/store/ProductGrid';
import { ArrowRight, Truck, CreditCard, ShieldCheck, Headphones } from 'lucide-react';
import Link from 'next/link';

const FEATURES = [
  { icon: Truck, title: 'Frete Grátis', desc: 'Acima de R$299 para todo Brasil' },
  { icon: CreditCard, title: '12x Sem Juros', desc: 'No cartão de crédito' },
  { icon: ShieldCheck, title: 'Compra Segura', desc: 'SSL certificado' },
  { icon: Headphones, title: 'Suporte', desc: 'Seg–Sex 8h30–17h45' },
];

export default async function HomePage() {
  const [{ data: featured }, categories] = await Promise.all([
    getProducts({ isFeatured: true, perPage: 8 }),
    getCategories(),
  ]);
  const { data: newest } = await getProducts({ sortBy: 'newest', perPage: 8 });

  return (
    <div className="space-y-12">
      {/* Hero */}
      <HeroBanner />

      {/* Features */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {FEATURES.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-xl p-4">
            <div className="p-2 bg-yellow-400/10 rounded-lg flex-shrink-0">
              <Icon size={20} className="text-yellow-400" />
            </div>
            <div>
              <p className="text-white text-sm font-semibold leading-tight">{title}</p>
              <p className="text-zinc-500 text-xs mt-0.5">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Categories */}
      <CategoryGrid categories={categories} />

      {/* Featured products */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white text-2xl font-black">Produtos em Destaque</h2>
          <Link href="/produtos" className="flex items-center gap-1 text-yellow-400 text-sm hover:gap-2 transition-all">
            Ver todos <ArrowRight size={14} />
          </Link>
        </div>
        <ProductGrid products={featured} />
      </section>

      {/* Banner CTA */}
      <div className="bg-gradient-to-r from-yellow-400/10 via-yellow-400/5 to-transparent border border-yellow-400/20 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <p className="text-yellow-400 text-sm font-bold uppercase tracking-wider mb-1">Desconto Especial</p>
          <h3 className="text-white text-2xl font-black">5% de desconto no PIX</h3>
          <p className="text-zinc-400 text-sm mt-1">Em todos os produtos, sem valor mínimo.</p>
        </div>
        <Link href="/como-realizar-pagamentos" className="flex-shrink-0 bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-xl transition-colors text-sm">
          Saiba mais
        </Link>
      </div>

      {/* Newest products */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-white text-2xl font-black">Novidades</h2>
          <Link href="/produtos?sortBy=newest" className="flex items-center gap-1 text-yellow-400 text-sm hover:gap-2 transition-all">
            Ver todos <ArrowRight size={14} />
          </Link>
        </div>
        <ProductGrid products={newest} />
      </section>
    </div>
  );
}
