'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CreditCard, QrCode, FileText, Lock, ChevronDown } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { formatCurrency } from '@/lib/utils';
import Image from 'next/image';

type Step = 'address' | 'payment' | 'review';

export default function CheckoutPage() {
  const { items, subtotal, discount, shipping, total } = useCartStore();
  const [step, setStep] = useState<Step>('address');
  const [paymentMethod, setPaymentMethod] = useState<'credit_card' | 'pix' | 'boleto'>('pix');
  const [installments, setInstallments] = useState(1);

  const [address, setAddress] = useState({
    zipCode: '', street: '', number: '', complement: '', neighborhood: '', city: '', state: '',
  });

  if (items.length === 0) {
    return (
      <div className="text-center py-24">
        <p className="text-zinc-500">Carrinho vazio.</p>
        <Link href="/" className="text-yellow-400 mt-4 inline-block hover:underline">← Voltar à loja</Link>
      </div>
    );
  }

  const steps: { key: Step; label: string }[] = [
    { key: 'address', label: 'Endereço' },
    { key: 'payment', label: 'Pagamento' },
    { key: 'review', label: 'Revisão' },
  ];
  const stepIdx = steps.findIndex((s) => s.key === step);

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <Link href="/carrinho" className="text-zinc-400 hover:text-white transition-colors"><ArrowLeft size={20} /></Link>
        <h1 className="text-white text-2xl font-black">Finalizar Compra</h1>
        <Lock size={16} className="text-green-400 ml-auto" />
        <span className="text-green-400 text-sm">Compra Segura</span>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-0 mb-8">
        {steps.map((s, i) => (
          <div key={s.key} className="flex items-center flex-1">
            <div className={`flex items-center gap-2 ${i <= stepIdx ? 'text-yellow-400' : 'text-zinc-600'}`}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                i < stepIdx ? 'bg-yellow-400 border-yellow-400 text-black' :
                i === stepIdx ? 'border-yellow-400 text-yellow-400' :
                'border-zinc-700 text-zinc-600'
              }`}>{i + 1}</div>
              <span className="text-sm font-medium hidden sm:inline">{s.label}</span>
            </div>
            {i < steps.length - 1 && <div className={`flex-1 h-0.5 mx-3 ${i < stepIdx ? 'bg-yellow-400' : 'bg-zinc-800'}`} />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main form */}
        <div className="lg:col-span-2">
          {/* Step: Address */}
          {step === 'address' && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
              <h2 className="text-white font-bold text-lg">Endereço de Entrega</h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 sm:col-span-1">
                  <label className="text-zinc-400 text-sm mb-1 block">CEP *</label>
                  <input value={address.zipCode} onChange={(e) => setAddress((a) => ({ ...a, zipCode: e.target.value }))}
                    placeholder="00000-000" maxLength={9}
                    className="w-full bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
                </div>
                <div className="col-span-2">
                  <label className="text-zinc-400 text-sm mb-1 block">Rua / Logradouro *</label>
                  <input value={address.street} onChange={(e) => setAddress((a) => ({ ...a, street: e.target.value }))}
                    className="w-full bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
                </div>
                <div>
                  <label className="text-zinc-400 text-sm mb-1 block">Número *</label>
                  <input value={address.number} onChange={(e) => setAddress((a) => ({ ...a, number: e.target.value }))}
                    className="w-full bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
                </div>
                <div>
                  <label className="text-zinc-400 text-sm mb-1 block">Complemento</label>
                  <input value={address.complement} onChange={(e) => setAddress((a) => ({ ...a, complement: e.target.value }))}
                    placeholder="Apto, sala..."
                    className="w-full bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
                </div>
                <div>
                  <label className="text-zinc-400 text-sm mb-1 block">Bairro *</label>
                  <input value={address.neighborhood} onChange={(e) => setAddress((a) => ({ ...a, neighborhood: e.target.value }))}
                    className="w-full bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
                </div>
                <div>
                  <label className="text-zinc-400 text-sm mb-1 block">Cidade *</label>
                  <input value={address.city} onChange={(e) => setAddress((a) => ({ ...a, city: e.target.value }))}
                    className="w-full bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
                </div>
                <div>
                  <label className="text-zinc-400 text-sm mb-1 block">Estado *</label>
                  <select value={address.state} onChange={(e) => setAddress((a) => ({ ...a, state: e.target.value }))}
                    className="w-full bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors">
                    <option value="">Selecione</option>
                    {['SP','RJ','MG','RS','PR','SC','BA','GO','DF','PE','CE','PA','AM','ES','RN','PB','AL','MS','MT','SE','RO','TO','MA','PI','AC','AP','RR'].map((uf) => (
                      <option key={uf} value={uf}>{uf}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button onClick={() => setStep('payment')} className="w-full bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3 rounded-xl transition-colors mt-2">
                Continuar para Pagamento →
              </button>
            </div>
          )}

          {/* Step: Payment */}
          {step === 'payment' && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
              <h2 className="text-white font-bold text-lg">Forma de Pagamento</h2>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { key: 'pix' as const, icon: QrCode, label: 'PIX', sub: '5% off' },
                  { key: 'credit_card' as const, icon: CreditCard, label: 'Cartão', sub: 'até 12x' },
                  { key: 'boleto' as const, icon: FileText, label: 'Boleto', sub: '1–3 dias' },
                ].map(({ key, icon: Icon, label, sub }) => (
                  <button key={key} onClick={() => setPaymentMethod(key)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-colors ${
                      paymentMethod === key ? 'border-yellow-400 bg-yellow-400/10' : 'border-zinc-700 hover:border-zinc-500'
                    }`}>
                    <Icon size={24} className={paymentMethod === key ? 'text-yellow-400' : 'text-zinc-400'} />
                    <span className={`text-sm font-semibold ${paymentMethod === key ? 'text-yellow-400' : 'text-zinc-300'}`}>{label}</span>
                    <span className="text-xs text-zinc-500">{sub}</span>
                  </button>
                ))}
              </div>

              {paymentMethod === 'credit_card' && (
                <div className="space-y-3 pt-2">
                  <input placeholder="Número do cartão" className="w-full bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
                  <input placeholder="Nome no cartão" className="w-full bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
                  <div className="grid grid-cols-2 gap-3">
                    <input placeholder="MM/AA" className="bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
                    <input placeholder="CVV" className="bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors" />
                  </div>
                  <div>
                    <label className="text-zinc-400 text-sm mb-1 block">Parcelamento</label>
                    <select value={installments} onChange={(e) => setInstallments(Number(e.target.value))}
                      className="w-full bg-zinc-800 border border-zinc-700 text-white px-3 py-2.5 rounded-xl text-sm focus:outline-none focus:border-yellow-400 transition-colors">
                      {[1,2,3,6,12].map((n) => (
                        <option key={n} value={n}>{n}x de {formatCurrency(total / n)} sem juros</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {paymentMethod === 'pix' && (
                <div className="bg-green-900/20 border border-green-800/40 rounded-xl p-4 text-sm text-green-300">
                  ✓ Você pagará <strong>{formatCurrency(total * 0.95)}</strong> com 5% de desconto no PIX.<br />
                  O QR code será gerado após confirmar o pedido.
                </div>
              )}

              {paymentMethod === 'boleto' && (
                <div className="bg-blue-900/20 border border-blue-800/40 rounded-xl p-4 text-sm text-blue-300">
                  O boleto vence em 3 dias úteis. O pedido é processado após a confirmação do pagamento.
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button onClick={() => setStep('address')} className="flex-1 border border-zinc-700 text-zinc-300 font-semibold py-3 rounded-xl hover:border-zinc-500 transition-colors">
                  ← Voltar
                </button>
                <button onClick={() => setStep('review')} className="flex-1 bg-yellow-400 hover:bg-yellow-300 text-black font-bold py-3 rounded-xl transition-colors">
                  Revisar Pedido →
                </button>
              </div>
            </div>
          )}

          {/* Step: Review */}
          {step === 'review' && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-5">
              <h2 className="text-white font-bold text-lg">Revisar e Confirmar</h2>
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.variantId ?? item.productId} className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-zinc-800 rounded-lg overflow-hidden flex-shrink-0 relative">
                      {item.product.images[0] && <Image src={item.product.images[0].url} alt={item.product.name} fill className="object-cover" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{item.product.name}</p>
                      <p className="text-zinc-500 text-xs">Qtd: {item.quantity}</p>
                    </div>
                    <p className="text-yellow-400 font-bold text-sm">{formatCurrency(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setStep('payment')} className="flex-1 border border-zinc-700 text-zinc-300 font-semibold py-3 rounded-xl hover:border-zinc-500 transition-colors">
                  ← Voltar
                </button>
                <button className="flex-1 bg-yellow-400 hover:bg-yellow-300 text-black font-black py-3 rounded-xl transition-colors">
                  Confirmar Pedido ✓
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3 h-fit">
          <h2 className="text-white font-bold">Resumo</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-zinc-400"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
            {discount > 0 && <div className="flex justify-between text-green-400"><span>Desconto</span><span>– {formatCurrency(discount)}</span></div>}
            {paymentMethod === 'pix' && <div className="flex justify-between text-green-400"><span>Desconto PIX 5%</span><span>– {formatCurrency(total * 0.05)}</span></div>}
            <div className="flex justify-between text-zinc-400"><span>Frete</span><span>{shipping === 0 ? <span className="text-green-400">Grátis</span> : formatCurrency(shipping)}</span></div>
          </div>
          <div className="border-t border-zinc-800 pt-3 flex justify-between text-white font-black text-lg">
            <span>Total</span>
            <span className="text-yellow-400">{formatCurrency(paymentMethod === 'pix' ? total * 0.95 : total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
