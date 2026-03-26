'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Eye, EyeOff, Lock, Mail, ArrowRight } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { MOCK_USERS } from '@/lib/mock-data';
import toast from 'react-hot-toast';
import { Toaster } from 'react-hot-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuthStore();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO: replace with supabase.auth.signInWithPassword({ email, password })
    await new Promise((r) => setTimeout(r, 800));
    const user = MOCK_USERS.find((u) => u.email === email);
    if (user) {
      setUser(user);
      toast.success(`Bem-vindo, ${user.name.split(' ')[0]}!`);
      router.push(user.role !== 'customer' ? '/admin' : '/conta');
    } else {
      toast.error('E-mail ou senha incorretos.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <Toaster position="bottom-right" toastOptions={{ style: { background: '#18181b', color: '#fff', border: '1px solid #3f3f46' } }} />
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/">
            <div className="h-16 w-48 relative mx-auto">
              <Image src="/images/logo.png" alt="Betinho Supply" fill className="object-contain" />
            </div>
          </Link>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-7 space-y-5">
          <div>
            <h1 className="text-white text-2xl font-black">Entrar</h1>
            <p className="text-zinc-500 text-sm mt-1">Acesse sua conta para continuar</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-zinc-400 text-sm mb-1.5 block">E-mail</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com" required
                  className="w-full bg-zinc-800 border border-zinc-700 text-white pl-10 pr-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <label className="text-zinc-400 text-sm">Senha</label>
                <Link href="/auth/esqueci-senha" className="text-zinc-500 text-xs hover:text-yellow-400 transition-colors">
                  Esqueci a senha
                </Link>
              </div>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input
                  type={showPass ? 'text' : 'password'} value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" required
                  className="w-full bg-zinc-800 border border-zinc-700 text-white pl-10 pr-10 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors"
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 disabled:opacity-60 text-black font-black py-3 rounded-xl transition-colors">
              {loading ? 'Entrando...' : <><span>Entrar</span><ArrowRight size={16} /></>}
            </button>
          </form>

          {/* Demo hint */}
          <div className="bg-zinc-800 rounded-xl p-3 text-xs text-zinc-500 space-y-1">
            <p className="font-semibold text-zinc-400">Demo:</p>
            <p>Admin: admin@betinhosupply.com.br</p>
            <p>Cliente: joao@email.com</p>
          </div>

          <p className="text-center text-zinc-500 text-sm">
            Ainda não tem conta?{' '}
            <Link href="/auth/cadastro" className="text-yellow-400 hover:underline font-semibold">
              Criar conta grátis
            </Link>
          </p>
        </div>

        <p className="text-center mt-4">
          <Link href="/" className="text-zinc-600 text-sm hover:text-zinc-400 transition-colors">← Voltar à loja</Link>
        </p>
      </div>
    </div>
  );
}
