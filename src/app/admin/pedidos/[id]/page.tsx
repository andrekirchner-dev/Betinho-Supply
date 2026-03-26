import { notFound } from 'next/navigation';
import { getOrderById } from '@/lib/db';
import { formatCurrency, formatDateTime, ORDER_STATUS_LABELS, PAYMENT_METHOD_LABELS, PAYMENT_STATUS_LABELS } from '@/lib/utils';
import Link from 'next/link';
import { ArrowLeft, Truck, Package } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ORDER_STATUS_COLORS } from '@/lib/utils';

interface Props { params: Promise<{ id: string }> }

export default async function AdminPedidoDetalhePage({ params }: Props) {
  const { id } = await params;
  const order = await getOrderById(id);
  if (!order) notFound();

  return (
    <div className="max-w-3xl space-y-5">
      <div className="flex items-center gap-3 flex-wrap">
        <Link href="/admin/pedidos" className="text-zinc-400 hover:text-white transition-colors"><ArrowLeft size={20} /></Link>
        <div>
          <h1 className="text-white text-2xl font-black">{order.orderNumber}</h1>
          <p className="text-zinc-500 text-sm">{formatDateTime(order.createdAt)}</p>
        </div>
        <span className={cn('ml-auto text-sm px-3 py-1.5 rounded-full font-semibold', ORDER_STATUS_COLORS[order.status])}>
          {ORDER_STATUS_LABELS[order.status]}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Client */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
          <p className="text-zinc-500 text-xs uppercase tracking-wider mb-3">Cliente</p>
          <p className="text-white font-bold">{order.user?.name}</p>
          <p className="text-zinc-400 text-sm">{order.user?.email}</p>
          <p className="text-zinc-400 text-sm">{order.user?.phone}</p>
        </div>
        {/* Address */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
          <p className="text-zinc-500 text-xs uppercase tracking-wider mb-3">Endereço de Entrega</p>
          <p className="text-white text-sm">{order.shippingAddress.street}, {order.shippingAddress.number}</p>
          {order.shippingAddress.complement && <p className="text-zinc-400 text-sm">{order.shippingAddress.complement}</p>}
          <p className="text-zinc-400 text-sm">{order.shippingAddress.neighborhood}</p>
          <p className="text-zinc-400 text-sm">{order.shippingAddress.city} – {order.shippingAddress.state}, {order.shippingAddress.zipCode}</p>
        </div>
      </div>

      {/* Items */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
        <p className="text-zinc-500 text-xs uppercase tracking-wider mb-4">Itens do Pedido</p>
        <div className="space-y-3">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center gap-3">
              <div className="w-12 h-12 bg-zinc-800 rounded-lg flex-shrink-0 flex items-center justify-center">
                <Package size={16} className="text-zinc-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">{item.product.name}</p>
                <p className="text-zinc-500 text-xs">SKU: {item.product.sku} · Qtd: {item.quantity}</p>
              </div>
              <div className="text-right">
                <p className="text-yellow-400 font-bold text-sm">{formatCurrency(item.totalPrice)}</p>
                <p className="text-zinc-600 text-xs">{formatCurrency(item.unitPrice)} un.</p>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-zinc-800 mt-4 pt-4 space-y-1.5 text-sm">
          <div className="flex justify-between text-zinc-400"><span>Subtotal</span><span>{formatCurrency(order.subtotal)}</span></div>
          {order.discount > 0 && <div className="flex justify-between text-green-400"><span>Desconto</span><span>– {formatCurrency(order.discount)}</span></div>}
          <div className="flex justify-between text-zinc-400"><span>Frete</span><span>{order.shippingCost === 0 ? 'Grátis' : formatCurrency(order.shippingCost)}</span></div>
          <div className="flex justify-between text-white font-black text-base pt-1 border-t border-zinc-800"><span>Total</span><span className="text-yellow-400">{formatCurrency(order.total)}</span></div>
        </div>
      </div>

      {/* Payment & Tracking */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
          <p className="text-zinc-500 text-xs uppercase tracking-wider mb-3">Pagamento</p>
          <p className="text-white font-semibold">{PAYMENT_METHOD_LABELS[order.paymentMethod]}</p>
          <p className="text-zinc-400 text-sm mt-1">{PAYMENT_STATUS_LABELS[order.paymentStatus]}</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
          <p className="text-zinc-500 text-xs uppercase tracking-wider mb-3">Rastreamento</p>
          {order.trackingCode ? (
            <p className="text-yellow-400 font-mono font-bold">{order.trackingCode}</p>
          ) : (
            <p className="text-zinc-600 text-sm">Código não disponível</p>
          )}
        </div>
      </div>

      {/* Update status */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
        <p className="text-zinc-500 text-xs uppercase tracking-wider mb-4">Atualizar Status</p>
        <div className="flex items-center gap-3 flex-wrap">
          <select defaultValue={order.status}
            className="bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors">
            {Object.entries(ORDER_STATUS_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <input placeholder="Código de rastreio" defaultValue={order.trackingCode}
            className="flex-1 bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
          <button className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-4 py-2.5 rounded-xl transition-colors text-sm">
            <Truck size={14} /> Salvar
          </button>
        </div>
      </div>
    </div>
  );
}
