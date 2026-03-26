'use client';

import { useState, useEffect } from 'react';
import { getCategories, createCategory, deleteCategory } from '@/lib/db';
import { Category } from '@/types';
import { Plus, Trash2, Edit, Layers } from 'lucide-react';
import { slugify } from '@/lib/utils';
import toast from 'react-hot-toast';

export default function CategoriasPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', slug: '', description: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => { getCategories().then(setCategories); }, []);

  const handleSave = async () => {
    if (!form.name) { toast.error('Informe o nome da categoria.'); return; }
    setSaving(true);
    const cat = await createCategory({
      name: form.name,
      slug: form.slug || slugify(form.name),
      description: form.description,
      isActive: true,
      sortOrder: categories.length + 1,
    });
    setCategories((prev) => [...prev, cat]);
    setForm({ name: '', slug: '', description: '' });
    setShowForm(false);
    setSaving(false);
    toast.success('Categoria criada!');
  };

  const handleDelete = async (id: string) => {
    await deleteCategory(id);
    setCategories((prev) => prev.filter((c) => c.id !== id));
    toast.success('Categoria removida.');
  };

  return (
    <div className="max-w-2xl space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-white text-2xl font-black">Categorias</h1>
        <button onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-4 py-2.5 rounded-xl transition-colors text-sm">
          <Plus size={16} /> Nova Categoria
        </button>
      </div>

      {showForm && (
        <div className="bg-zinc-900 border border-yellow-400/30 rounded-2xl p-5 space-y-3">
          <h2 className="text-white font-bold">Nova Categoria</h2>
          <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value, slug: slugify(e.target.value) }))}
            placeholder="Nome da categoria *"
            className="w-full bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
          <input value={form.slug} onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
            placeholder="Slug (URL)"
            className="w-full bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
          <input value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
            placeholder="Descrição (opcional)"
            className="w-full bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
          <div className="flex gap-2 pt-1">
            <button onClick={handleSave} disabled={saving}
              className="bg-yellow-400 hover:bg-yellow-300 disabled:opacity-50 text-black font-bold px-4 py-2 rounded-xl text-sm transition-colors">
              {saving ? 'Salvando...' : 'Criar Categoria'}
            </button>
            <button onClick={() => setShowForm(false)} className="border border-zinc-700 text-zinc-400 px-4 py-2 rounded-xl text-sm hover:border-zinc-500 transition-colors">
              Cancelar
            </button>
          </div>
        </div>
      )}

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider">Categoria</th>
              <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider hidden md:table-cell">Slug</th>
              <th className="text-center px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider">Produtos</th>
              <th className="text-right px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.id} className="border-b border-zinc-800 last:border-0 hover:bg-zinc-800/50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Layers size={15} className="text-yellow-400" />
                    <span className="text-white font-medium text-sm">{cat.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <span className="text-zinc-500 text-xs font-mono">/{cat.slug}</span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className="text-zinc-400 text-sm">{cat.productCount ?? 0}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button className="p-2 text-zinc-500 hover:text-yellow-400 hover:bg-zinc-800 rounded-lg transition-colors">
                      <Edit size={14} />
                    </button>
                    <button onClick={() => handleDelete(cat.id)} className="p-2 text-zinc-500 hover:text-red-400 hover:bg-zinc-800 rounded-lg transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
