import { QrCode, CreditCard, FileText, ShieldCheck } from 'lucide-react';

const METHODS = [
  {
    icon: QrCode,
    title: 'PIX',
    badge: '5% OFF',
    badgeColor: 'bg-green-500',
    desc: 'Pagamento instantâneo disponível 24h. Após confirmar o pedido, você recebe o QR Code para pagar. A confirmação é imediata.',
    details: ['Aprovação em segundos', 'Disponível 24h/7 dias', '5% de desconto automático', 'Sem taxas adicionais'],
  },
  {
    icon: CreditCard,
    title: 'Cartão de Crédito',
    badge: '12x sem juros',
    badgeColor: 'bg-blue-500',
    desc: 'Aceitamos as principais bandeiras: Visa, Mastercard, Elo, Amex e Hipercard. Parcelamento em até 12x sem juros.',
    details: ['Até 12x sem juros', 'Todas as bandeiras', 'Ambiente seguro', 'Dados protegidos por SSL'],
  },
  {
    icon: FileText,
    title: 'Boleto Bancário',
    badge: 'Vence em 3 dias',
    badgeColor: 'bg-orange-500',
    desc: 'Gere o boleto e pague em qualquer banco ou casa lotérica. O pedido é processado após a confirmação do pagamento (1–2 dias úteis).',
    details: ['Prazo de 3 dias úteis', 'Pague em qualquer banco', 'Sem necessidade de cartão', 'Compensação em 1–2 dias'],
  },
];

export default function PagamentosPage() {
  return (
    <div className="max-w-3xl mx-auto py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-white text-3xl font-black">Formas de Pagamento</h1>
        <p className="text-zinc-500 mt-2">Escolha a opção que melhor se encaixa para você.</p>
      </div>

      <div className="grid gap-4">
        {METHODS.map(({ icon: Icon, title, badge, badgeColor, desc, details }) => (
          <div key={title} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 bg-yellow-400/10 rounded-xl">
                <Icon size={22} className="text-yellow-400" />
              </div>
              <h2 className="text-white font-bold text-lg">{title}</h2>
              <span className={`text-xs text-white font-bold px-2 py-0.5 rounded-full ml-auto ${badgeColor}`}>{badge}</span>
            </div>
            <p className="text-zinc-400 text-sm mb-4">{desc}</p>
            <ul className="grid grid-cols-2 gap-2">
              {details.map((d) => (
                <li key={d} className="flex items-center gap-2 text-sm text-zinc-300">
                  <ShieldCheck size={13} className="text-green-400 flex-shrink-0" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex items-start gap-4">
        <ShieldCheck size={28} className="text-green-400 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-white font-bold">Segurança garantida</p>
          <p className="text-zinc-400 text-sm mt-1">
            Todas as transações são protegidas por criptografia SSL 256-bit, o mesmo padrão usado pelos maiores bancos do Brasil. Seus dados financeiros nunca são armazenados em nossos servidores.
          </p>
        </div>
      </div>
    </div>
  );
}
