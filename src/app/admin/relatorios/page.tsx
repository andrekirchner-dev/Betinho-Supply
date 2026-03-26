import { getDashboardStats } from '@/lib/db';
import { formatCurrency } from '@/lib/utils';
import { BarChart2, TrendingUp, DollarSign, ShoppingBag, Users, Package } from 'lucide-react';

export default async function RelatoriosPage() {
  const stats = await getDashboardStats();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-white text-2xl font-black">Relatórios</h1>
        <p className="text-zinc-500 text-sm mt-1">Análise de vendas e performance</p>
      </div>

      {/* Period selector */}
      <div className="flex gap-2 flex-wrap">
        {['Hoje', '7 dias', '30 dias', '3 meses', '12 meses'].map((p, i) => (
          <button key={p} className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${i === 1 ? 'bg-yellow-400 text-black' : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'}`}>
            {p}
          </button>
        ))}
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Receita', value: formatCurrency(stats.totalRevenue), icon: DollarSign, color: 'text-green-400', growth: `+${stats.revenueGrowth}%` },
          { label: 'Pedidos', value: stats.totalOrders, icon: ShoppingBag, color: 'text-blue-400', growth: `+${stats.ordersGrowth}%` },
          { label: 'Clientes', value: stats.totalCustomers, icon: Users, color: 'text-purple-400', growth: `+${stats.customersGrowth}%` },
          { label: 'Ticket Médio', value: formatCurrency(stats.totalRevenue / Math.max(stats.totalOrders, 1)), icon: TrendingUp, color: 'text-yellow-400', growth: '+3.2%' },
        ].map(({ label, value, icon: Icon, color, growth }) => (
          <div key={label} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-zinc-400 text-sm">{label}</p>
              <Icon size={18} className={color} />
            </div>
            <p className="text-white text-2xl font-black">{value}</p>
            <p className="text-green-400 text-xs mt-1 font-medium">{growth} vs período anterior</p>
          </div>
        ))}
      </div>

      {/* Revenue chart */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <BarChart2 size={20} className="text-yellow-400" />
          <h2 className="text-white font-bold">Receita por Dia</h2>
        </div>
        <div className="flex items-end gap-2 h-40">
          {stats.revenueByDay.map((day) => {
            const max = Math.max(...stats.revenueByDay.map((d) => d.revenue));
            const h = (day.revenue / max) * 100;
            return (
              <div key={day.date} className="flex-1 flex flex-col items-center gap-1 group">
                <p className="text-zinc-600 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {formatCurrency(day.revenue)}
                </p>
                <div className="w-full bg-yellow-400/20 hover:bg-yellow-400/60 rounded-t-md transition-colors" style={{ height: `${h}%` }} />
                <p className="text-zinc-600 text-[10px]">{day.date.slice(5)}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top products */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-5">
          <Package size={18} className="text-yellow-400" />
          <h2 className="text-white font-bold">Produtos Mais Vendidos</h2>
        </div>
        <div className="space-y-3">
          {stats.topProducts.map((product, i) => (
            <div key={product.id} className="flex items-center gap-4">
              <span className="text-zinc-600 font-bold w-5 text-sm">{i + 1}</span>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">{product.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${(product.soldCount / (stats.topProducts[0].soldCount || 1)) * 100}%` }} />
                  </div>
                  <span className="text-zinc-500 text-xs whitespace-nowrap">{product.soldCount} vendas</span>
                </div>
              </div>
              <p className="text-yellow-400 font-bold text-sm">{formatCurrency(product.price * product.soldCount)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
