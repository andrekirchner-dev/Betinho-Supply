'use client';

import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import { User, ShoppingBag, MapPin, Star, LogOut, ChevronRight, Settings } from 'lucide-react';
import { useRouter } from 'next/navigation';

const MENU_ITEMS = [
  { icon: ShoppingBag, label: 'Meus Pedidos', href: '/conta/pedidos', desc: 'Acompanhe seus pedidos' },
  { icon: MapPin, label: 'Endereços', href: '/conta/enderecos', desc: 'Gerenciar endereços salvos' },
  { icon: Star, label: 'Pontos de Fidelidade', href: '/conta/pontos', desc: 'Seus pontos e cashback' },
  { icon: Settings, label: 'Dados da Conta', href: '/conta/perfil', desc: 'Editar perfil e senha' },
];

export default function ContaPage() {
  const { user, logout } = useAuthStore();
  const router = useRouter();

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
        <User size={64} className="text-zinc-700" />
        <h1 className="text-white text-2xl font-bold">Acesso necessário</h1>
        <p className="text-zinc-500">Faça login para acessar sua conta.</p>
        <Link href="/auth/login" className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-xl transition-colors">
          Fazer Login
        </Link>
      </div>
    );
  }

  const handleLogout = () => { logout(); router.push('/'); };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-white text-2xl font-black mb-6">Minha Conta</h1>
      {/* Profile card */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex items-center gap-5 mb-6">
        <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-black text-2xl font-black">{user.name.charAt(0)}</span>
        </div>
        <div className="flex-1">
          <p className="text-white text-xl font-bold">{user.name}</p>
          <p className="text-zinc-400 text-sm">{user.email}</p>
          {user.loyaltyPoints > 0 && (
            <p className="text-yellow-400 text-sm mt-1 font-medium">⭐ {user.loyaltyPoints} pontos acumulados</p>
          )}
        </div>
      </div>

      {/* Menu */}
      <div className="space-y-2">
        {MENU_ITEMS.map(({ icon: Icon, label, href, desc }) => (
          <Link key={href} href={href}
            className="flex items-center gap-4 bg-zinc-900 border border-zinc-800 hover:border-yellow-400/40 rounded-2xl p-4 transition-all group">
            <div className="p-2.5 bg-zinc-800 group-hover:bg-yellow-400/10 rounded-xl transition-colors">
              <Icon size={20} className="text-yellow-400" />
            </div>
            <div className="flex-1">
              <p className="text-white font-semibold">{label}</p>
              <p className="text-zinc-500 text-sm">{desc}</p>
            </div>
            <ChevronRight size={18} className="text-zinc-600 group-hover:text-yellow-400 transition-colors" />
          </Link>
        ))}

        <button onClick={handleLogout}
          className="w-full flex items-center gap-4 bg-zinc-900 border border-zinc-800 hover:border-red-500/40 rounded-2xl p-4 transition-all group text-left">
          <div className="p-2.5 bg-zinc-800 group-hover:bg-red-500/10 rounded-xl transition-colors">
            <LogOut size={20} className="text-red-400" />
          </div>
          <div className="flex-1">
            <p className="text-red-400 font-semibold">Sair da Conta</p>
            <p className="text-zinc-500 text-sm">Encerrar sessão atual</p>
          </div>
        </button>
      </div>
    </div>
  );
}
