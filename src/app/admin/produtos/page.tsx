import { getProducts } from '@/lib/db';
import { formatCurrency } from '@/lib/utils';
import Link from 'next/link';
import { Plus, Search, Edit, Trash2, Package } from 'lucide-react';
import { cn } from '@/lib/utils';

export default async function AdminProdutosPage() {
  const { data: products, total } = await getProducts({ perPage: 50 });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-white text-2xl font-black">Produtos</h1>
          <p className="text-zinc-500 text-sm">{total} produto{total !== 1 ? 's' : ''} cadastrado{total !== 1 ? 's' : ''}</p>
        </div>
        <Link href="/admin/produtos/novo"
          className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-4 py-2.5 rounded-xl transition-colors text-sm">
          <Plus size={16} /> Novo Produto
        </Link>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 flex-1 min-w-48 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5">
          <Search size={16} className="text-zinc-500" />
          <input placeholder="Buscar produtos..." className="flex-1 bg-transparent text-white text-sm placeholder-zinc-500 focus:outline-none" />
        </div>
        <select className="bg-zinc-900 border border-zinc-800 text-zinc-300 text-sm px-3 py-2.5 rounded-xl focus:outline-none focus:border-yellow-400 transition-colors">
          <option value="">Todas categorias</option>
          <option value="tatuagem">Tatuagem</option>
          <option value="piercing">Piercing</option>
          <option value="barbearia">Barbearia</option>
        </select>
        <select className="bg-zinc-900 border border-zinc-800 text-zinc-300 text-sm px-3 py-2.5 rounded-xl focus:outline-none focus:border-yellow-400 transition-colors">
          <option value="">Todos os status</option>
          <option value="active">Ativo</option>
          <option value="inactive">Inativo</option>
          <option value="out_of_stock">Esgotado</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider">Produto</th>
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider hidden md:table-cell">SKU</th>
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider">Preço</th>
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider hidden sm:table-cell">Estoque</th>
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider hidden lg:table-cell">Status</th>
                <th className="text-right px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-zinc-800 last:border-0 hover:bg-zinc-800/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-zinc-800 rounded-lg flex-shrink-0 flex items-center justify-center">
                        <Package size={16} className="text-zinc-600" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-white text-sm font-medium truncate max-w-[200px]">{product.name}</p>
                        <p className="text-zinc-500 text-xs">{product.category?.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="text-zinc-400 text-xs font-mono">{product.sku}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-yellow-400 font-bold text-sm">{formatCurrency(product.price)}</p>
                      {product.compareAtPrice && (
                        <p className="text-zinc-600 text-xs line-through">{formatCurrency(product.compareAtPrice)}</p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <span className={cn(
                      'text-sm font-semibold',
                      product.stock === 0 ? 'text-red-400' :
                      product.stock <= product.minStock ? 'text-orange-400' : 'text-green-400'
                    )}>
                      {product.stock}
                    </span>
                    {product.stock <= product.minStock && product.stock > 0 && (
                      <span className="text-orange-400 text-xs ml-1">⚠</span>
                    )}
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <span className={cn(
                      'text-xs px-2 py-1 rounded-full font-medium',
                      product.status === 'active' ? 'bg-green-900/30 text-green-400' :
                      product.status === 'out_of_stock' ? 'bg-red-900/30 text-red-400' :
                      'bg-zinc-800 text-zinc-500'
                    )}>
                      {product.status === 'active' ? 'Ativo' : product.status === 'out_of_stock' ? 'Esgotado' : 'Inativo'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Link href={`/admin/produtos/${product.id}`}
                        className="p-2 text-zinc-500 hover:text-yellow-400 hover:bg-zinc-800 rounded-lg transition-colors">
                        <Edit size={15} />
                      </Link>
                      <button className="p-2 text-zinc-500 hover:text-red-400 hover:bg-zinc-800 rounded-lg transition-colors">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
