'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Package, ShoppingBag, Layers, Users,
  Tag, BarChart2, Warehouse, Settings, LogOut, ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import Image from 'next/image';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard, exact: true },
  { label: 'Produtos', href: '/admin/produtos', icon: Package },
  { label: 'Pedidos', href: '/admin/pedidos', icon: ShoppingBag },
  { label: 'Estoque', href: '/admin/estoque', icon: Warehouse },
  { label: 'Categorias', href: '/admin/categorias', icon: Layers },
  { label: 'Clientes', href: '/admin/clientes', icon: Users },
  { label: 'Cupons', href: '/admin/cupons', icon: Tag },
  { label: 'Relatórios', href: '/admin/relatorios', icon: BarChart2 },
  { label: 'Configurações', href: '/admin/configuracoes', icon: Settings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuthStore();

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  return (
    <aside className="w-64 bg-zinc-950 border-r border-zinc-800 flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="p-4 border-b border-zinc-800">
        <Link href="/admin" className="flex items-center gap-2">
          <div className="h-10 w-32 relative">
            <Image src="/images/logo.png" alt="Betinho Supply" fill className="object-contain object-left" />
          </div>
          <span className="text-xs text-zinc-500 font-medium bg-zinc-800 px-1.5 py-0.5 rounded">Admin</span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto p-3">
        <ul className="space-y-0.5">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                  isActive(item.href, item.exact)
                    ? 'bg-yellow-400 text-black'
                    : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                )}
              >
                <item.icon size={18} />
                <span className="flex-1">{item.label}</span>
                {isActive(item.href, item.exact) && <ChevronRight size={14} />}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* User */}
      <div className="p-3 border-t border-zinc-800">
        <div className="flex items-center gap-2 px-2 py-2 mb-1">
          <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-black text-xs font-bold">
              {user?.name?.charAt(0) ?? 'A'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-xs font-medium truncate">{user?.name ?? 'Admin'}</p>
            <p className="text-zinc-500 text-[10px] truncate">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-zinc-500 hover:text-red-400 hover:bg-zinc-800 rounded-lg transition-colors"
        >
          <LogOut size={15} />
          Sair
        </button>
        <Link href="/" className="w-full flex items-center gap-2 px-3 py-2 text-xs text-zinc-600 hover:text-zinc-300 hover:bg-zinc-800 rounded-lg transition-colors mt-0.5">
          ← Ver loja
        </Link>
      </div>
    </aside>
  );
}
