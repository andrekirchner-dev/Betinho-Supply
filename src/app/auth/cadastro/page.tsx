'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Eye, EyeOff, User, Mail, Phone, Lock, ArrowRight } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import { MOCK_USERS } from '@/lib/mock-data';
import toast from 'react-hot-toast';
import { Toaster } from 'react-hot-toast';

export default function CadastroPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuthStore();
  const router = useRouter();

  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) { toast.error('As senhas não coincidem.'); return; }
    if (form.password.length < 6) { toast.error('A senha deve ter pelo menos 6 caracteres.'); return; }
    setLoading(true);
    // TODO: replace with supabase.auth.signUp({ email, password }) + profile insert
    await new Promise((r) => setTimeout(r, 800));
    const newUser = {
      id: crypto.randomUUID(),
      email: form.email,
      name: form.name,
      phone: form.phone,
      role: 'customer' as const,
      loyaltyPoints: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    MOCK_USERS.push(newUser);
    setUser(newUser);
    toast.success('Conta criada com sucesso!');
    router.push('/conta');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4 py-8">
      <Toaster position="bottom-right" toastOptions={{ style: { background: '#18181b', color: '#fff', border: '1px solid #3f3f46' } }} />
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link href="/">
            <div className="h-16 w-48 relative mx-auto">
              <Image src="/images/logo.png" alt="Betinho Supply" fill className="object-contain" />
            </div>
          </Link>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-7 space-y-5">
          <div>
            <h1 className="text-white text-2xl font-black">Criar Conta</h1>
            <p className="text-zinc-500 text-sm mt-1">Rápido e gratuito</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-3">
            {[
              { icon: User, label: 'Nome completo', key: 'name', type: 'text', placeholder: 'João da Silva' },
              { icon: Mail, label: 'E-mail', key: 'email', type: 'email', placeholder: 'seu@email.com' },
              { icon: Phone, label: 'WhatsApp (opcional)', key: 'phone', type: 'tel', placeholder: '(11) 99999-0000' },
            ].map(({ icon: Icon, label, key, type, placeholder }) => (
              <div key={key}>
                <label className="text-zinc-400 text-sm mb-1.5 block">{label}</label>
                <div className="relative">
                  <Icon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input type={type} value={form[key as keyof typeof form] as string}
                    onChange={(e) => set(key as keyof typeof form, e.target.value)}
                    placeholder={placeholder} required={key !== 'phone'}
                    className="w-full bg-zinc-800 border border-zinc-700 text-white pl-10 pr-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
                </div>
              </div>
            ))}

            {['password', 'confirm'].map((k, i) => (
              <div key={k}>
                <label className="text-zinc-400 text-sm mb-1.5 block">{i === 0 ? 'Senha' : 'Confirmar senha'}</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                  <input type={showPass ? 'text' : 'password'}
                    value={form[k as keyof typeof form] as string}
                    onChange={(e) => set(k as keyof typeof form, e.target.value)}
                    placeholder="••••••••" required minLength={6}
                    className="w-full bg-zinc-800 border border-zinc-700 text-white pl-10 pr-10 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
                  {i === 0 && (
                    <button type="button" onClick={() => setShowPass(!showPass)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors">
                      {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  )}
                </div>
              </div>
            ))}

            <p className="text-zinc-600 text-xs">
              Ao criar uma conta, você concorda com nossos{' '}
              <Link href="/politica-de-privacidade" className="text-yellow-400 hover:underline">Termos de Uso</Link>.
            </p>

            <button type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 disabled:opacity-60 text-black font-black py-3 rounded-xl transition-colors mt-1">
              {loading ? 'Criando conta...' : <><span>Criar Conta</span><ArrowRight size={16} /></>}
            </button>
          </form>

          <p className="text-center text-zinc-500 text-sm">
            Já tem conta?{' '}
            <Link href="/auth/login" className="text-yellow-400 hover:underline font-semibold">Fazer login</Link>
          </p>
        </div>

        <p className="text-center mt-4">
          <Link href="/" className="text-zinc-600 text-sm hover:text-zinc-400 transition-colors">← Voltar à loja</Link>
        </p>
      </div>
    </div>
  );
}
