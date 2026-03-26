'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Search, User, Menu, Phone, MapPin, ChevronDown } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  {
    label: 'Tatuagem',
    href: '/categoria/tatuagem',
    children: [
      { label: 'Máquinas e Acessórios', href: '/categoria/maquinas-e-acessorios' },
      { label: 'Cartuchos e Acessórios', href: '/categoria/cartuchos-e-acessorios' },
      { label: 'Tintas', href: '/categoria/tintas' },
      { label: 'Peles Artificiais', href: '/categoria/peles-artificiais' },
      { label: 'Borrifadores', href: '/categoria/borrifadores-e-almotolias' },
    ],
  },
  {
    label: 'Piercing',
    href: '/categoria/piercing',
    children: [
      { label: 'Joias', href: '/categoria/joias-piercing' },
      { label: 'Ferramentas', href: '/categoria/ferramentas-piercing' },
    ],
  },
  {
    label: 'Barbearia',
    href: '/categoria/barbearia',
    children: [
      { label: 'Lâminas e Navalhas', href: '/categoria/laminas-e-navalhas' },
      { label: 'Máquinas de Corte', href: '/categoria/maquinas-de-corte' },
    ],
  },
  { label: 'Biossegurança', href: '/categoria/biosseguranca' },
  { label: 'Kits Iniciantes', href: '/kits-para-iniciar' },
];

export default function Header() {
  const { items, toggleCart } = useCartStore();
  const { user } = useAuthStore();
  const { openMobileMenu, openSearch } = useUIStore();

  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-black text-white shadow-lg">
      {/* Top bar */}
      <div className="bg-zinc-900 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between text-xs text-zinc-400">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Phone size={11} />
              (11) 99999-0001
            </span>
            <span className="hidden sm:flex items-center gap-1">
              <MapPin size={11} />
              São Paulo – SP
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-yellow-400 font-medium">🔥 Frete grátis acima de R$299</span>
            <span className="hidden md:inline">PIX com 5% de desconto</span>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        {/* Mobile menu button */}
        <button
          onClick={openMobileMenu}
          className="lg:hidden p-2 hover:bg-zinc-800 rounded-lg transition-colors"
          aria-label="Menu"
        >
          <Menu size={22} />
        </button>

        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <div className="h-12 w-40 relative">
            <Image
              src="/images/logo.png"
              alt="Betinho Supply"
              fill
              className="object-contain"
              priority
            />
          </div>
        </Link>

        {/* Search bar (desktop) */}
        <div className="flex-1 hidden md:flex max-w-xl mx-auto">
          <SearchBar />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 ml-auto">
          {/* Search (mobile) */}
          <button
            onClick={openSearch}
            className="md:hidden p-2 hover:bg-zinc-800 rounded-lg transition-colors"
            aria-label="Buscar"
          >
            <Search size={22} />
          </button>

          {/* Account */}
          <Link
            href={user ? '/conta' : '/auth/login'}
            className="hidden sm:flex flex-col items-center p-2 hover:bg-zinc-800 rounded-lg transition-colors min-w-[56px]"
          >
            <User size={20} />
            <span className="text-[10px] mt-0.5 text-zinc-400">
              {user ? user.name.split(' ')[0] : 'Entrar'}
            </span>
          </Link>

          {/* Cart */}
          <button
            onClick={toggleCart}
            className="relative flex flex-col items-center p-2 hover:bg-zinc-800 rounded-lg transition-colors min-w-[56px]"
            aria-label="Carrinho"
          >
            <ShoppingCart size={20} />
            <span className="text-[10px] mt-0.5 text-zinc-400">Carrinho</span>
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-yellow-400 text-black text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="hidden lg:block bg-zinc-900 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex items-center">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="group relative">
                <Link
                  href={link.href}
                  className="flex items-center gap-1 px-4 py-3 text-sm font-medium hover:text-yellow-400 transition-colors whitespace-nowrap"
                >
                  {link.label}
                  {link.children && <ChevronDown size={14} className="group-hover:rotate-180 transition-transform" />}
                </Link>
                {link.children && (
                  <div className="absolute top-full left-0 hidden group-hover:block bg-zinc-900 border border-zinc-700 rounded-b-lg min-w-[220px] shadow-xl z-50">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm text-zinc-300 hover:text-yellow-400 hover:bg-zinc-800 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}

function SearchBar() {
  return (
    <form action="/produtos" method="get" className="flex w-full">
      <input
        type="text"
        name="q"
        placeholder="Buscar produtos, marcas..."
        className="flex-1 bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 px-4 py-2 rounded-l-lg text-sm focus:outline-none focus:border-yellow-400 transition-colors"
      />
      <button
        type="submit"
        className="bg-yellow-400 hover:bg-yellow-300 text-black px-4 py-2 rounded-r-lg transition-colors"
        aria-label="Buscar"
      >
        <Search size={18} />
      </button>
    </form>
  );
}
