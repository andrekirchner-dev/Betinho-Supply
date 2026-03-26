'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Save, Plus, Trash2, ImagePlus } from 'lucide-react';
import { createProduct } from '@/lib/db';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function NovoProdutoPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: '', slug: '', description: '', shortDescription: '',
    sku: '', price: '', compareAtPrice: '', costPrice: '',
    stock: '', minStock: '5', categoryId: '',
    brand: '', weight: '', status: 'active' as const,
    isFeatured: false, isNew: false,
    tags: '',
  });

  const handleSave = async () => {
    if (!form.name || !form.sku || !form.price || !form.stock) {
      toast.error('Preencha os campos obrigatórios.');
      return;
    }
    setSaving(true);
    try {
      await createProduct({
        name: form.name,
        slug: form.slug || form.name.toLowerCase().replace(/\s+/g, '-'),
        description: form.description,
        shortDescription: form.shortDescription,
        sku: form.sku,
        price: Number(form.price),
        compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : undefined,
        costPrice: form.costPrice ? Number(form.costPrice) : undefined,
        stock: Number(form.stock),
        minStock: Number(form.minStock),
        categoryId: form.categoryId,
        brand: form.brand,
        weight: form.weight ? Number(form.weight) : undefined,
        status: form.status,
        isFeatured: form.isFeatured,
        isNew: form.isNew,
        tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
        images: [],
      });
      toast.success('Produto criado com sucesso!');
      router.push('/admin/produtos');
    } catch {
      toast.error('Erro ao criar produto.');
    } finally {
      setSaving(false);
    }
  };

  const set = (key: keyof typeof form, value: string | boolean) =>
    setForm((f) => ({ ...f, [key]: value }));

  return (
    <div className="max-w-3xl space-y-5">
      <div className="flex items-center gap-3">
        <Link href="/admin/produtos" className="text-zinc-400 hover:text-white transition-colors"><ArrowLeft size={20} /></Link>
        <h1 className="text-white text-2xl font-black">Novo Produto</h1>
        <button onClick={handleSave} disabled={saving}
          className="ml-auto flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 disabled:opacity-50 text-black font-bold px-4 py-2.5 rounded-xl transition-colors text-sm">
          <Save size={15} /> {saving ? 'Salvando...' : 'Salvar Produto'}
        </button>
      </div>

      {/* Basic info */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
        <h2 className="text-white font-bold">Informações Básicas</h2>
        <div className="grid grid-cols-1 gap-3">
          <Field label="Nome *" value={form.name} onChange={(v) => set('name', v)} placeholder="Nome do produto" />
          <Field label="Slug (URL)" value={form.slug} onChange={(v) => set('slug', v)} placeholder="gerado automaticamente" />
          <Field label="Descrição curta" value={form.shortDescription} onChange={(v) => set('shortDescription', v)} placeholder="Uma linha descritiva" />
          <div>
            <label className="text-zinc-400 text-sm mb-1 block">Descrição completa</label>
            <textarea value={form.description} onChange={(e) => set('description', e.target.value)} rows={4}
              className="w-full bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors resize-none" />
          </div>
        </div>
      </div>

      {/* Pricing & stock */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
        <h2 className="text-white font-bold">Preço e Estoque</h2>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Preço de venda *" value={form.price} onChange={(v) => set('price', v)} placeholder="0,00" type="number" prefix="R$" />
          <Field label="Preço original (riscado)" value={form.compareAtPrice} onChange={(v) => set('compareAtPrice', v)} placeholder="0,00" type="number" prefix="R$" />
          <Field label="Preço de custo" value={form.costPrice} onChange={(v) => set('costPrice', v)} placeholder="0,00" type="number" prefix="R$" />
          <Field label="SKU *" value={form.sku} onChange={(v) => set('sku', v)} placeholder="MAQ-ROT-001" />
          <Field label="Estoque atual *" value={form.stock} onChange={(v) => set('stock', v)} placeholder="0" type="number" />
          <Field label="Estoque mínimo (alerta)" value={form.minStock} onChange={(v) => set('minStock', v)} placeholder="5" type="number" />
        </div>
      </div>

      {/* Details */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
        <h2 className="text-white font-bold">Detalhes</h2>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Marca" value={form.brand} onChange={(v) => set('brand', v)} placeholder="Dragon Hawk, Intenze..." />
          <Field label="Peso (kg)" value={form.weight} onChange={(v) => set('weight', v)} placeholder="0.35" type="number" />
          <div>
            <label className="text-zinc-400 text-sm mb-1 block">Status</label>
            <select value={form.status} onChange={(e) => set('status', e.target.value as never)}
              className="w-full bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors">
              <option value="active">Ativo</option>
              <option value="inactive">Inativo</option>
              <option value="out_of_stock">Esgotado</option>
            </select>
          </div>
          <Field label="Tags (separadas por vírgula)" value={form.tags} onChange={(v) => set('tags', v)} placeholder="cartucho, agulha, 1rl" />
        </div>
        <div className="flex items-center gap-6">
          <Toggle label="Produto em Destaque" checked={form.isFeatured} onChange={(v) => set('isFeatured', v)} />
          <Toggle label="Produto Novo" checked={form.isNew} onChange={(v) => set('isNew', v)} />
        </div>
      </div>

      {/* Images */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
        <h2 className="text-white font-bold mb-4">Imagens</h2>
        <div className="border-2 border-dashed border-zinc-700 hover:border-yellow-400/50 rounded-xl p-8 text-center transition-colors cursor-pointer">
          <ImagePlus size={32} className="text-zinc-600 mx-auto mb-2" />
          <p className="text-zinc-500 text-sm">Arraste imagens aqui ou clique para selecionar</p>
          <p className="text-zinc-600 text-xs mt-1">PNG, JPG, WEBP — máx. 5MB cada</p>
        </div>
      </div>

      <div className="flex justify-end gap-3 pb-6">
        <Link href="/admin/produtos" className="border border-zinc-700 text-zinc-300 font-semibold px-5 py-2.5 rounded-xl hover:border-zinc-500 transition-colors text-sm">
          Cancelar
        </Link>
        <button onClick={handleSave} disabled={saving}
          className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 disabled:opacity-50 text-black font-bold px-5 py-2.5 rounded-xl transition-colors text-sm">
          <Save size={15} /> {saving ? 'Salvando...' : 'Salvar Produto'}
        </button>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder, type = 'text', prefix }: {
  label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; type?: string; prefix?: string;
}) {
  return (
    <div>
      <label className="text-zinc-400 text-sm mb-1 block">{label}</label>
      <div className="flex">
        {prefix && <span className="bg-zinc-700 border border-r-0 border-zinc-700 text-zinc-400 px-2.5 py-2.5 rounded-l-xl text-sm">{prefix}</span>}
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
          className={`flex-1 bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 text-sm focus:outline-none focus:border-yellow-400 transition-colors ${prefix ? 'rounded-r-xl' : 'rounded-xl'}`} />
      </div>
    </div>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer">
      <div onClick={() => onChange(!checked)}
        className={`w-10 h-5 rounded-full transition-colors relative ${checked ? 'bg-yellow-400' : 'bg-zinc-700'}`}>
        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${checked ? 'translate-x-5' : 'translate-x-0.5'}`} />
      </div>
      <span className="text-zinc-300 text-sm">{label}</span>
    </label>
  );
}
