'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Package, ChevronRight } from 'lucide-react';
import { Order } from '@/types';
import { getOrdersByUser } from '@/lib/db';
import { formatCurrency, formatDate, ORDER_STATUS_LABELS, ORDER_STATUS_COLORS } from '@/lib/utils';
import { useAuthStore } from '@/store/authStore';
import { cn } from '@/lib/utils';

export default function PedidosPage() {
  const { user } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (user) getOrdersByUser(user.id).then(setOrders);
  }, [user]);

  if (!user) return (
    <div className="text-center py-20 text-zinc-500">
      <Link href="/auth/login" className="text-yellow-400 hover:underline">Faça login</Link> para ver seus pedidos.
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <Link href="/conta" className="text-zinc-400 hover:text-white transition-colors"><ArrowLeft size={20} /></Link>
        <h1 className="text-white text-2xl font-black">Meus Pedidos</h1>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-20 text-zinc-600 flex flex-col items-center gap-4">
          <Package size={48} className="opacity-40" />
          <p>Você ainda não fez nenhum pedido.</p>
          <Link href="/" className="text-yellow-400 hover:underline text-sm">Começar a comprar →</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <Link key={order.id} href={`/conta/pedidos/${order.id}`}
              className="block bg-zinc-900 border border-zinc-800 hover:border-yellow-400/30 rounded-2xl p-5 transition-all group">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <span className="text-white font-bold">{order.orderNumber}</span>
                    <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', ORDER_STATUS_COLORS[order.status])}>
                      {ORDER_STATUS_LABELS[order.status]}
                    </span>
                  </div>
                  <p className="text-zinc-500 text-sm">{formatDate(order.createdAt)}</p>
                  <p className="text-zinc-400 text-sm mt-1">
                    {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                  </p>
                </div>
                <div className="text-right flex items-center gap-3">
                  <div>
                    <p className="text-yellow-400 font-bold text-lg">{formatCurrency(order.total)}</p>
                    <p className="text-zinc-500 text-xs capitalize">{order.paymentMethod.replace('_', ' ')}</p>
                  </div>
                  <ChevronRight size={18} className="text-zinc-600 group-hover:text-yellow-400 transition-colors flex-shrink-0" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
