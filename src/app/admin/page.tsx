import { getDashboardStats } from '@/lib/db';
import { formatCurrency, formatDate, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '@/lib/utils';
import { TrendingUp, TrendingDown, ShoppingBag, Users, DollarSign, AlertTriangle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default async function AdminDashboard() {
  const stats = await getDashboardStats();

  const STAT_CARDS = [
    {
      label: 'Receita Total',
      value: formatCurrency(stats.totalRevenue),
      growth: stats.revenueGrowth,
      icon: DollarSign,
      color: 'text-green-400',
      bg: 'bg-green-400/10',
    },
    {
      label: 'Pedidos',
      value: stats.totalOrders.toString(),
      growth: stats.ordersGrowth,
      icon: ShoppingBag,
      color: 'text-blue-400',
      bg: 'bg-blue-400/10',
    },
    {
      label: 'Clientes',
      value: stats.totalCustomers.toString(),
      growth: stats.customersGrowth,
      icon: Users,
      color: 'text-purple-400',
      bg: 'bg-purple-400/10',
    },
    {
      label: 'Estoque Baixo',
      value: stats.lowStockProducts.toString(),
      growth: null,
      icon: AlertTriangle,
      color: 'text-yellow-400',
      bg: 'bg-yellow-400/10',
      alert: stats.lowStockProducts > 0,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-white text-2xl font-black">Dashboard</h1>
          <p className="text-zinc-500 text-sm mt-1">Visão geral da loja</p>
        </div>
        {stats.pendingOrders > 0 && (
          <Link href="/admin/pedidos?status=pending"
            className="flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-sm px-4 py-2 rounded-xl hover:bg-yellow-400/20 transition-colors">
            <AlertTriangle size={14} />
            {stats.pendingOrders} pedido{stats.pendingOrders !== 1 ? 's' : ''} pendente{stats.pendingOrders !== 1 ? 's' : ''}
          </Link>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STAT_CARDS.map(({ label, value, growth, icon: Icon, color, bg, alert }) => (
          <div key={label} className={cn(
            'bg-zinc-900 border rounded-2xl p-5 space-y-3',
            alert ? 'border-yellow-400/30' : 'border-zinc-800'
          )}>
            <div className="flex items-center justify-between">
              <p className="text-zinc-400 text-sm">{label}</p>
              <div className={cn('p-2 rounded-xl', bg)}>
                <Icon size={18} className={color} />
              </div>
            </div>
            <p className="text-white text-3xl font-black">{value}</p>
            {growth !== null && growth !== undefined && (
              <div className={cn('flex items-center gap-1 text-xs font-medium', growth >= 0 ? 'text-green-400' : 'text-red-400')}>
                {growth >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {Math.abs(growth)}% vs. mês anterior
              </div>
            )}
            {alert && (
              <Link href="/admin/estoque" className="text-yellow-400 text-xs hover:underline flex items-center gap-1">
                Ver estoque <ArrowRight size={10} />
              </Link>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent orders */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-bold">Pedidos Recentes</h2>
            <Link href="/admin/pedidos" className="text-yellow-400 text-xs hover:underline flex items-center gap-1">
              Ver todos <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-3">
            {stats.recentOrders.map((order) => (
              <Link key={order.id} href={`/admin/pedidos/${order.id}`}
                className="flex items-center justify-between p-3 hover:bg-zinc-800 rounded-xl transition-colors group">
                <div>
                  <p className="text-white text-sm font-semibold">{order.orderNumber}</p>
                  <p className="text-zinc-500 text-xs">{order.user?.name} · {formatDate(order.createdAt)}</p>
                </div>
                <div className="text-right flex items-center gap-3">
                  <div>
                    <p className="text-yellow-400 font-bold text-sm">{formatCurrency(order.total)}</p>
                    <span className={cn('text-[10px] px-1.5 py-0.5 rounded-full font-medium', ORDER_STATUS_COLORS[order.status])}>
                      {ORDER_STATUS_LABELS[order.status]}
                    </span>
                  </div>
                  <ArrowRight size={14} className="text-zinc-700 group-hover:text-zinc-400 transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Top products */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-bold">Produtos mais vendidos</h2>
            <Link href="/admin/relatorios" className="text-yellow-400 text-xs hover:underline flex items-center gap-1">
              Ver relatório <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-3">
            {stats.topProducts.map((product, i) => (
              <div key={product.id} className="flex items-center gap-3">
                <span className="text-zinc-600 text-sm font-bold w-5">{i + 1}</span>
                <div className="w-10 h-10 bg-zinc-800 rounded-lg flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{product.name}</p>
                  <p className="text-zinc-500 text-xs">{product.soldCount} vendidos</p>
                </div>
                <p className="text-yellow-400 text-sm font-bold flex-shrink-0">{formatCurrency(product.price)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Revenue chart placeholder */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
        <h2 className="text-white font-bold mb-4">Receita dos últimos 7 dias</h2>
        <div className="flex items-end gap-2 h-32">
          {stats.revenueByDay.map((day) => {
            const max = Math.max(...stats.revenueByDay.map((d) => d.revenue));
            const h = (day.revenue / max) * 100;
            return (
              <div key={day.date} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full bg-yellow-400/20 hover:bg-yellow-400/40 rounded-t-md transition-colors cursor-default group relative"
                  style={{ height: `${h}%` }}
                >
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-zinc-800 text-white text-[10px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity">
                    {formatCurrency(day.revenue)}
                  </div>
                </div>
                <p className="text-zinc-600 text-[10px]">{day.date.slice(5)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
