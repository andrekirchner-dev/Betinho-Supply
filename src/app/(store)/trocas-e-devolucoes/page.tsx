import { RotateCcw, CheckCircle, XCircle, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function TrocasPage() {
  return (
    <div className="max-w-3xl mx-auto py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-white text-3xl font-black">Trocas e Devoluções</h1>
        <p className="text-zinc-500 mt-2">Sua satisfação é nossa prioridade.</p>
      </div>

      <div className="bg-yellow-400/10 border border-yellow-400/20 rounded-2xl p-6 flex items-start gap-4">
        <RotateCcw size={28} className="text-yellow-400 flex-shrink-0" />
        <div>
          <p className="text-white font-bold text-lg">Prazo de 7 dias</p>
          <p className="text-zinc-400 text-sm mt-1">De acordo com o Código de Defesa do Consumidor, você tem até 7 dias corridos após o recebimento para solicitar a troca ou devolução.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle size={18} className="text-green-400" />
            <p className="text-white font-bold">Aceito para troca</p>
          </div>
          <ul className="space-y-2 text-sm text-zinc-400">
            {['Produto com defeito de fabricação', 'Produto diferente do pedido', 'Produto danificado na entrega', 'Produto fora do prazo de validade'].map((i) => (
              <li key={i} className="flex items-start gap-2"><span className="text-green-400 mt-0.5">✓</span>{i}</li>
            ))}
          </ul>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <XCircle size={18} className="text-red-400" />
            <p className="text-white font-bold">Não aceito para troca</p>
          </div>
          <ul className="space-y-2 text-sm text-zinc-400">
            {['Produto usado ou aberto (exceto defeito)', 'Produto sem embalagem original', 'Agulhas e cartuchos (higiene)', 'Dano causado por uso incorreto'].map((i) => (
              <li key={i} className="flex items-start gap-2"><span className="text-red-400 mt-0.5">✗</span>{i}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h2 className="text-white font-bold text-lg mb-4">Como solicitar</h2>
        <ol className="space-y-3">
          {[
            'Entre em contato pelo WhatsApp ou e-mail informando o número do pedido.',
            'Nossa equipe analisará o caso em até 1 dia útil.',
            'Se aprovado, você receberá as instruções para envio (frete por nossa conta em caso de defeito).',
            'Após recebermos o produto, o reembolso ou troca é processado em até 5 dias úteis.',
          ].map((step, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="w-6 h-6 bg-yellow-400/10 text-yellow-400 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</span>
              <p className="text-zinc-400 text-sm">{step}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="text-center">
        <Link href="/central-de-atendimento"
          className="inline-flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-6 py-3 rounded-xl transition-colors">
          <MessageCircle size={16} /> Falar com Atendimento
        </Link>
      </div>
    </div>
  );
}
