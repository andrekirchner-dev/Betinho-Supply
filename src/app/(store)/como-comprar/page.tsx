import { Search, ShoppingCart, CreditCard, Truck, CheckCircle } from 'lucide-react';

const STEPS = [
  { icon: Search, n: '01', title: 'Encontre o produto', desc: 'Use a busca ou navegue pelas categorias para encontrar o que precisa.' },
  { icon: ShoppingCart, n: '02', title: 'Adicione ao carrinho', desc: 'Clique em "Comprar" e escolha a quantidade desejada.' },
  { icon: CreditCard, n: '03', title: 'Escolha o pagamento', desc: 'PIX com 5% de desconto, cartão em até 12x ou boleto bancário.' },
  { icon: Truck, n: '04', title: 'Aguarde a entrega', desc: 'Rastreie seu pedido em tempo real pelo nosso site.' },
  { icon: CheckCircle, n: '05', title: 'Produto entregue!', desc: 'Receba, confira e aproveite. Qualquer dúvida, fale conosco.' },
];

export default function ComoComprarPage() {
  return (
    <div className="max-w-3xl mx-auto py-8 space-y-10">
      <div className="text-center">
        <h1 className="text-white text-3xl font-black">Como Comprar</h1>
        <p className="text-zinc-500 mt-2">Comprar na Betinho Supply é simples e seguro.</p>
      </div>

      <div className="space-y-4">
        {STEPS.map(({ icon: Icon, n, title, desc }) => (
          <div key={n} className="flex items-start gap-5 bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <div className="flex-shrink-0 w-12 h-12 bg-yellow-400/10 rounded-xl flex items-center justify-center">
              <Icon size={22} className="text-yellow-400" />
            </div>
            <div>
              <p className="text-zinc-600 text-xs font-bold uppercase tracking-wider mb-0.5">Passo {n}</p>
              <p className="text-white font-bold">{title}</p>
              <p className="text-zinc-400 text-sm mt-1">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h2 className="text-white font-bold text-lg mb-3">Dúvidas Frequentes</h2>
        {[
          { q: 'Preciso me cadastrar para comprar?', a: 'Sim, o cadastro é gratuito e leva menos de 1 minuto.' },
          { q: 'Meus dados estão seguros?', a: 'Sim. Usamos criptografia SSL 256-bit em todas as transações.' },
          { q: 'Posso cancelar meu pedido?', a: 'Pedidos podem ser cancelados até a saída do estoque. Entre em contato conosco.' },
        ].map(({ q, a }) => (
          <div key={q} className="border-t border-zinc-800 py-3 first:border-0">
            <p className="text-white text-sm font-semibold">{q}</p>
            <p className="text-zinc-400 text-sm mt-1">{a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
