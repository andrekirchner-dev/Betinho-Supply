'use client';

import { useState, useEffect } from 'react';
import { getCoupons, createCategory } from '@/lib/db';
import { Coupon } from '@/types';
import { Plus, Tag, Copy, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';
import { formatCurrency, formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';
import { MOCK_COUPONS } from '@/lib/mock-data';

export default function CuponsPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    code: '', type: 'percentage' as Coupon['type'],
    value: '', minOrderValue: '', maxUses: '', expiresAt: '',
  });

  useEffect(() => { getCoupons().then(setCoupons); }, []);

  const handleCreate = () => {
    if (!form.code || !form.value) { toast.error('Preencha código e valor.'); return; }
    const newCoupon: Coupon = {
      id: crypto.randomUUID(),
      code: form.code.toUpperCase(),
      type: form.type,
      value: Number(form.value),
      minOrderValue: form.minOrderValue ? Number(form.minOrderValue) : undefined,
      maxUses: form.maxUses ? Number(form.maxUses) : undefined,
      expiresAt: form.expiresAt || undefined,
      usedCount: 0,
      isActive: true,
      createdAt: new Date().toISOString(),
    };
    MOCK_COUPONS.push(newCoupon);
    setCoupons((prev) => [...prev, newCoupon]);
    setForm({ code: '', type: 'percentage', value: '', minOrderValue: '', maxUses: '', expiresAt: '' });
    setShowForm(false);
    toast.success('Cupom criado!');
  };

  const TYPE_LABELS: Record<Coupon['type'], string> = {
    percentage: '% Desconto',
    fixed: 'R$ Fixo',
    free_shipping: 'Frete Grátis',
  };

  return (
    <div className="max-w-3xl space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-white text-2xl font-black">Cupons de Desconto</h1>
        <button onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-4 py-2.5 rounded-xl transition-colors text-sm">
          <Plus size={16} /> Novo Cupom
        </button>
      </div>

      {showForm && (
        <div className="bg-zinc-900 border border-yellow-400/30 rounded-2xl p-5 space-y-3">
          <h2 className="text-white font-bold">Novo Cupom</h2>
          <div className="grid grid-cols-2 gap-3">
            <input value={form.code} onChange={(e) => setForm((f) => ({ ...f, code: e.target.value.toUpperCase() }))}
              placeholder="Código (ex: BETINHO10) *"
              className="col-span-2 bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 uppercase tracking-wider transition-colors" />
            <select value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as Coupon['type'] }))}
              className="bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors">
              <option value="percentage">% Desconto</option>
              <option value="fixed">R$ Fixo</option>
              <option value="free_shipping">Frete Grátis</option>
            </select>
            <input value={form.value} onChange={(e) => setForm((f) => ({ ...f, value: e.target.value }))}
              placeholder={form.type === 'percentage' ? '10 (%)' : form.type === 'fixed' ? '30 (R$)' : '0'}
              type="number" disabled={form.type === 'free_shipping'}
              className="bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 disabled:opacity-50 transition-colors" />
            <input value={form.minOrderValue} onChange={(e) => setForm((f) => ({ ...f, minOrderValue: e.target.value }))}
              placeholder="Pedido mínimo (R$)" type="number"
              className="bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
            <input value={form.maxUses} onChange={(e) => setForm((f) => ({ ...f, maxUses: e.target.value }))}
              placeholder="Limite de usos" type="number"
              className="bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
            <input value={form.expiresAt} onChange={(e) => setForm((f) => ({ ...f, expiresAt: e.target.value }))}
              type="date" className="col-span-2 bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
          </div>
          <div className="flex gap-2 pt-1">
            <button onClick={handleCreate} className="bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-4 py-2 rounded-xl text-sm transition-colors">Criar Cupom</button>
            <button onClick={() => setShowForm(false)} className="border border-zinc-700 text-zinc-400 px-4 py-2 rounded-xl text-sm hover:border-zinc-500 transition-colors">Cancelar</button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {coupons.map((coupon) => (
          <div key={coupon.id} className={`bg-zinc-900 border rounded-2xl p-5 flex items-start justify-between gap-4 flex-wrap ${coupon.isActive ? 'border-zinc-800' : 'border-zinc-800 opacity-60'}`}>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-yellow-400/10 rounded-xl">
                <Tag size={18} className="text-yellow-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-white font-black text-lg font-mono tracking-wider">{coupon.code}</span>
                  <button onClick={() => { navigator.clipboard.writeText(coupon.code); toast.success('Código copiado!'); }}
                    className="text-zinc-600 hover:text-yellow-400 transition-colors">
                    <Copy size={13} />
                  </button>
                </div>
                <p className="text-zinc-400 text-sm mt-0.5">
                  {coupon.type === 'percentage' && `${coupon.value}% de desconto`}
                  {coupon.type === 'fixed' && `${formatCurrency(coupon.value)} de desconto`}
                  {coupon.type === 'free_shipping' && 'Frete Grátis'}
                  {coupon.minOrderValue && ` · mín. ${formatCurrency(coupon.minOrderValue)}`}
                </p>
                <p className="text-zinc-600 text-xs mt-1">
                  {coupon.usedCount} usos{coupon.maxUses ? ` / ${coupon.maxUses}` : ''}
                  {coupon.expiresAt && ` · Expira em ${formatDate(coupon.expiresAt)}`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="text-zinc-500 hover:text-yellow-400 p-1.5 transition-colors">
                {coupon.isActive ? <ToggleRight size={22} className="text-green-400" /> : <ToggleLeft size={22} />}
              </button>
              <button className="text-zinc-500 hover:text-red-400 p-1.5 transition-colors">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
