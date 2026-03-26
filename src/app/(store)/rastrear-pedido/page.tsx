'use client';

import { useState } from 'react';
import { Package, Search, Truck, CheckCircle } from 'lucide-react';

export default function RastrearPedidoPage() {
  const [code, setCode] = useState('');
  const [searched, setSearched] = useState(false);

  return (
    <div className="max-w-xl mx-auto py-10">
      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-yellow-400/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Package size={32} className="text-yellow-400" />
        </div>
        <h1 className="text-white text-3xl font-black">Rastrear Pedido</h1>
        <p className="text-zinc-500 mt-2">Digite o código de rastreio ou número do pedido.</p>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
        <div className="flex gap-2">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Ex: BR123456789SP ou #2024001"
            className="flex-1 bg-zinc-800 border border-zinc-700 text-white px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors placeholder-zinc-500"
            onKeyDown={(e) => e.key === 'Enter' && code && setSearched(true)}
          />
          <button
            onClick={() => code && setSearched(true)}
            className="bg-yellow-400 hover:bg-yellow-300 text-black px-4 py-3 rounded-xl transition-colors"
          >
            <Search size={18} />
          </button>
        </div>

        {searched && (
          <div className="pt-2">
            <div className="flex items-center justify-between mb-4">
              <p className="text-white font-semibold">Pedido {code}</p>
              <span className="text-xs bg-green-900/30 text-green-400 border border-green-700 px-2 py-0.5 rounded-full">Em trânsito</span>
            </div>
            <div className="space-y-4">
              {[
                { icon: CheckCircle, label: 'Pedido confirmado', date: '10/06/2024 09:15', done: true },
                { icon: Package, label: 'Em separação', date: '10/06/2024 14:30', done: true },
                { icon: Truck, label: 'Saiu para entrega', date: '11/06/2024 08:00', done: true },
                { icon: CheckCircle, label: 'Entregue', date: '—', done: false },
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`p-1.5 rounded-full flex-shrink-0 ${step.done ? 'bg-green-500/20 text-green-400' : 'bg-zinc-800 text-zinc-600'}`}>
                    <step.icon size={16} />
                  </div>
                  <div>
                    <p className={`text-sm font-medium ${step.done ? 'text-white' : 'text-zinc-600'}`}>{step.label}</p>
                    <p className="text-zinc-500 text-xs">{step.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
