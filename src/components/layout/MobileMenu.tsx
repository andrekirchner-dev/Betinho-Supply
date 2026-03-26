'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { X, ChevronRight, User, ShoppingCart, Share2, Globe } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/authStore';

const NAV = [
  { label: 'Tatuagem', href: '/categoria/tatuagem' },
  { label: 'Piercing', href: '/categoria/piercing' },
  { label: 'Barbearia', href: '/categoria/barbearia' },
  { label: 'Biossegurança', href: '/categoria/biosseguranca' },
  { label: 'Kits Iniciantes', href: '/kits-para-iniciar' },
  { label: 'Notícias', href: '/noticias' },
];

export default function MobileMenu() {
  const { isMobileMenuOpen, closeMobileMenu } = useUIStore();
  const { user } = useAuthStore();

  useEffect(() => {
    if (isMobileMenuOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  if (!isMobileMenuOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 z-50 lg:hidden"
        onClick={closeMobileMenu}
      />
      {/* Drawer */}
      <aside className="fixed inset-y-0 left-0 w-80 max-w-full bg-zinc-900 z-50 flex flex-col shadow-2xl lg:hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-zinc-800">
          <span className="text-white font-bold text-lg">Menu</span>
          <button onClick={closeMobileMenu} className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400">
            <X size={22} />
          </button>
        </div>

        {/* User */}
        <div className="p-4 border-b border-zinc-800">
          <Link
            href={user ? '/conta' : '/auth/login'}
            onClick={closeMobileMenu}
            className="flex items-center gap-3 p-3 bg-zinc-800 rounded-lg hover:bg-zinc-700 transition-colors"
          >
            <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
              <User size={20} className="text-black" />
            </div>
            <div>
              <p className="text-white text-sm font-medium">{user ? user.name : 'Fazer login'}</p>
              <p className="text-zinc-500 text-xs">{user ? user.email : 'ou criar conta'}</p>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          <p className="text-zinc-500 text-xs uppercase tracking-wider mb-3">Categorias</p>
          <ul className="space-y-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="flex items-center justify-between px-3 py-3 rounded-lg text-zinc-200 hover:text-yellow-400 hover:bg-zinc-800 transition-colors"
                >
                  <span className="font-medium">{item.label}</span>
                  <ChevronRight size={16} className="text-zinc-600" />
                </Link>
              </li>
            ))}
          </ul>

          <p className="text-zinc-500 text-xs uppercase tracking-wider mt-6 mb-3">Atendimento</p>
          <ul className="space-y-1">
            {[
              { label: 'Rastrear Pedido', href: '/rastrear-pedido' },
              { label: 'Meus Pedidos', href: '/conta/pedidos' },
              { label: 'Central de Atendimento', href: '/central-de-atendimento' },
              { label: 'Trocas e Devoluções', href: '/trocas-e-devolucoes' },
            ].map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={closeMobileMenu}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-zinc-400 hover:text-yellow-400 hover:bg-zinc-800 transition-colors">
                  {item.label}
                  <ChevronRight size={14} className="text-zinc-600" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-zinc-800 flex items-center gap-3">
          <a href="https://instagram.com/betinhosupply" target="_blank" rel="noreferrer"
            className="p-2 bg-zinc-800 hover:bg-yellow-400 hover:text-black text-zinc-400 rounded-lg transition-colors" aria-label="Instagram">
            <Share2 size={18} />
          </a>
          <a href="https://facebook.com/betinhosupply" target="_blank" rel="noreferrer"
            className="p-2 bg-zinc-800 hover:bg-yellow-400 hover:text-black text-zinc-400 rounded-lg transition-colors" aria-label="Facebook">
            <Globe size={18} />
          </a>
          <Link href="/carrinho" onClick={closeMobileMenu}
            className="ml-auto flex items-center gap-2 bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold text-sm hover:bg-yellow-300 transition-colors">
            <ShoppingCart size={16} />
            Ver Carrinho
          </Link>
        </div>
      </aside>
    </>
  );
}
