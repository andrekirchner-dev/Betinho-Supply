'use client';

import Link from 'next/link';
import { ArrowRight, Zap } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    tag: 'Novidade',
    title: 'Cartuchos Premium',
    subtitle: 'Black Bird',
    description: 'Precisão máxima para seus traços. Anti-refluxo garantido.',
    cta: 'Ver Cartuchos',
    href: '/categoria/cartuchos-e-acessorios',
    accent: 'text-yellow-400',
    bg: 'from-zinc-900 via-zinc-900 to-zinc-800',
  },
  {
    id: 2,
    tag: '🔥 Oferta',
    title: 'Kit Iniciante',
    subtitle: 'Completo',
    description: 'Tudo que você precisa para começar a tatuar. Economize até 30%.',
    cta: 'Ver Kits',
    href: '/kits-para-iniciar',
    accent: 'text-orange-400',
    bg: 'from-zinc-900 via-zinc-900 to-zinc-800',
  },
];

export default function HeroBanner() {
  // For skeleton: static first slide; swap with Swiper when ready
  const slide = SLIDES[0];

  return (
    <section className={`bg-gradient-to-r ${slide.bg} rounded-2xl overflow-hidden`}>
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 flex flex-col md:flex-row items-center gap-8">
        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          <span className="inline-block bg-yellow-400/20 text-yellow-400 text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
            {slide.tag}
          </span>
          <h1 className="text-white text-4xl md:text-6xl font-black leading-tight">
            {slide.title}<br />
            <span className={slide.accent}>{slide.subtitle}</span>
          </h1>
          <p className="text-zinc-400 text-lg mt-4 max-w-md mx-auto md:mx-0">
            {slide.description}
          </p>
          <div className="flex items-center gap-3 mt-8 justify-center md:justify-start flex-wrap">
            <Link
              href={slide.href}
              className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-xl transition-colors text-sm"
            >
              {slide.cta} <ArrowRight size={16} />
            </Link>
            <Link
              href="/categoria/tatuagem"
              className="flex items-center gap-2 border border-zinc-700 text-zinc-300 hover:border-yellow-400 hover:text-yellow-400 font-medium px-6 py-3 rounded-xl transition-colors text-sm"
            >
              Ver Tudo
            </Link>
          </div>
        </div>

        {/* Visual placeholder — replace with actual image */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-64 h-64 md:w-80 md:h-80 bg-zinc-800 border-2 border-dashed border-zinc-700 rounded-2xl flex flex-col items-center justify-center text-zinc-600 gap-3">
            <Zap size={48} className="text-yellow-400/30" />
            <p className="text-sm text-center px-4">Banner image<br />(replace in /public/images/banner-1.jpg)</p>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="border-t border-zinc-800 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { value: '+10.000', label: 'Produtos' },
            { value: 'Grátis', label: 'Frete acima R$299' },
            { value: '5%', label: 'Desconto no PIX' },
            { value: 'Seg-Sex', label: '8h30–17h45' },
          ].map((s) => (
            <div key={s.label}>
              <p className="text-yellow-400 font-bold text-lg">{s.value}</p>
              <p className="text-zinc-500 text-xs">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
