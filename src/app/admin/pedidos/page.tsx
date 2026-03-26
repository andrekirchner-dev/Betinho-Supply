import { getOrders } from '@/lib/db';
import { formatCurrency, formatDateTime, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS, PAYMENT_METHOD_LABELS } from '@/lib/utils';
import Link from 'next/link';
import { Search, ChevronRight, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

export default async function AdminPedidosPage() {
  const { data: orders, total } = await getOrders(1, 50);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-white text-2xl font-black">Pedidos</h1>
          <p className="text-zinc-500 text-sm">{total} pedido{total !== 1 ? 's' : ''} no total</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 flex-1 min-w-48 bg-zinc-900 border border-zinc-800 rounded-xl px-3 py-2.5">
          <Search size={16} className="text-zinc-500" />
          <input placeholder="Buscar por número, cliente..." className="flex-1 bg-transparent text-white text-sm placeholder-zinc-500 focus:outline-none" />
        </div>
        <select className="bg-zinc-900 border border-zinc-800 text-zinc-300 text-sm px-3 py-2.5 rounded-xl focus:outline-none focus:border-yellow-400 transition-colors">
          <option value="">Todos os status</option>
          {Object.entries(ORDER_STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select className="bg-zinc-900 border border-zinc-800 text-zinc-300 text-sm px-3 py-2.5 rounded-xl focus:outline-none focus:border-yellow-400 transition-colors">
          <option value="">Todo período</option>
          <option value="today">Hoje</option>
          <option value="week">Esta semana</option>
          <option value="month">Este mês</option>
        </select>
      </div>

      {/* Status summary chips */}
      <div className="flex gap-2 flex-wrap">
        {[
          { label: 'Todos', count: total, active: true },
          { label: 'Pendentes', count: orders.filter((o) => o.status === 'pending').length, active: false },
          { label: 'Em Separação', count: orders.filter((o) => o.status === 'processing').length, active: false },
          { label: 'Enviados', count: orders.filter((o) => o.status === 'shipped').length, active: false },
          { label: 'Entregues', count: orders.filter((o) => o.status === 'delivered').length, active: false },
        ].map(({ label, count, active }) => (
          <button key={label} className={cn(
            'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
            active ? 'bg-yellow-400 text-black' : 'bg-zinc-800 text-zinc-400 hover:text-white'
          )}>
            {label} ({count})
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-zinc-800">
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider">Pedido</th>
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider hidden md:table-cell">Cliente</th>
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider hidden lg:table-cell">Data</th>
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider">Total</th>
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider hidden sm:table-cell">Pagamento</th>
                <th className="text-left px-4 py-3 text-zinc-500 text-xs font-semibold uppercase tracking-wider">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-zinc-800 last:border-0 hover:bg-zinc-800/50 transition-colors">
                  <td className="px-4 py-3">
                    <p className="text-white font-bold text-sm">{order.orderNumber}</p>
                    <p className="text-zinc-600 text-xs">{order.items.length} ite{order.items.length !== 1 ? 'ns' : 'm'}</p>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <p className="text-zinc-300 text-sm">{order.user?.name}</p>
                    <p className="text-zinc-600 text-xs">{order.user?.email}</p>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <p className="text-zinc-400 text-sm">{formatDateTime(order.createdAt)}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-yellow-400 font-bold text-sm">{formatCurrency(order.total)}</p>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <p className="text-zinc-400 text-sm">{PAYMENT_METHOD_LABELS[order.paymentMethod]}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn('text-xs px-2 py-1 rounded-full font-medium', ORDER_STATUS_COLORS[order.status])}>
                      {ORDER_STATUS_LABELS[order.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Link href={`/admin/pedidos/${order.id}`} className="text-zinc-500 hover:text-yellow-400 transition-colors">
                      <ChevronRight size={16} />
                    </Link>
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
