import { getProducts } from '@/lib/db';
import { formatCurrency } from '@/lib/utils';
import { AlertTriangle, TrendingDown, Package } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default async function EstoquePage() {
  const { data: products } = await getProducts({ perPage: 100 });
  const lowStock = products.filter((p) => p.stock <= p.minStock && p.stock > 0);
  const outOfStock = products.filter((p) => p.stock === 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-white text-2xl font-black">Controle de Estoque</h1>
        <p className="text-zinc-500 text-sm mt-1">Gerencie o estoque de todos os produtos</p>
      </div>

      {/* Alerts */}
      {(lowStock.length > 0 || outOfStock.length > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {outOfStock.length > 0 && (
            <div className="bg-red-900/20 border border-red-800/40 rounded-2xl p-4 flex items-center gap-3">
              <TrendingDown size={24} className="text-red-400 flex-shrink-0" />
              <div>
                <p className="text-white font-bold">{outOfStock.length} produto{outOfStock.length !== 1 ? 's' : ''} esgotado{outOfStock.length !== 1 ? 's' : ''}</p>
                <p className="text-red-300 text-sm">Precisam de reposição imediata</p>
              </div>
            </div>
          )}
          {lowStock.length > 0 && (
            <div className="bg-yellow-900/20 border border-yellow-800/40 rounded-2xl p-4 flex items-center gap-3">
              <AlertTriangle size={24} className="text-yellow-400 flex-shrink-0" />
              <div>
                <p className="text-white font-bold">{lowStock.length} produto{lowStock.length !== 1 ? 's' : ''} com estoque baixo</p>
                <p className="text-yellow-300 text-sm">Abaixo do mínimo configurado</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Stock table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider">Produto</th>
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider hidden md:table-cell">SKU</th>
                <th className="text-center px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider">Estoque Atual</th>
                <th className="text-center px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider hidden sm:table-cell">Mínimo</th>
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider">Situação</th>
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider hidden lg:table-cell">Preço</th>
                <th className="text-right px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider">Atualizar</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => {
                const isOut = product.stock === 0;
                const isLow = product.stock > 0 && product.stock <= product.minStock;
                return (
                  <tr key={product.id} className={cn(
                    'border-b border-zinc-800 last:border-0 transition-colors',
                    isOut ? 'bg-red-900/10' : isLow ? 'bg-yellow-900/5' : 'hover:bg-zinc-800/50'
                  )}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Package size={16} className="text-zinc-600 flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="text-white text-sm font-medium truncate max-w-[180px]">{product.name}</p>
                          <p className="text-zinc-500 text-xs">{product.category?.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <span className="text-zinc-500 text-xs font-mono">{product.sku}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={cn('font-black text-lg', isOut ? 'text-red-400' : isLow ? 'text-yellow-400' : 'text-white')}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center hidden sm:table-cell">
                      <span className="text-zinc-600 text-sm">{product.minStock}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={cn('text-xs px-2 py-1 rounded-full font-medium',
                        isOut ? 'bg-red-900/30 text-red-400' :
                        isLow ? 'bg-yellow-900/30 text-yellow-400' :
                        'bg-green-900/20 text-green-400'
                      )}>
                        {isOut ? 'Esgotado' : isLow ? 'Estoque Baixo' : 'Normal'}
                      </span>
                    </td>
                    <td className="px-4 py-3 hidden lg:table-cell">
                      <span className="text-zinc-400 text-sm">{formatCurrency(product.price)}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <input type="number" defaultValue={product.stock} min={0}
                          className="w-20 bg-zinc-800 border border-zinc-700 text-white text-center text-sm px-2 py-1.5 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors" />
                        <button className="bg-yellow-400/20 hover:bg-yellow-400/30 text-yellow-400 text-xs px-3 py-1.5 rounded-lg font-medium transition-colors">
                          OK
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
