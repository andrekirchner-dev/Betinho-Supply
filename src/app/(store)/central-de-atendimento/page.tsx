import { Phone, Mail, MessageCircle, Clock, HelpCircle } from 'lucide-react';

const CHANNELS = [
  { icon: MessageCircle, title: 'WhatsApp', value: '(11) 99999-0001', desc: 'Resposta rápida em horário comercial', href: 'https://wa.me/5511999990001', color: 'text-green-400' },
  { icon: Mail, title: 'E-mail', value: 'sac@betinhosupply.com.br', desc: 'Resposta em até 24h úteis', href: 'mailto:sac@betinhosupply.com.br', color: 'text-blue-400' },
  { icon: Phone, title: 'Telefone', value: '(11) 99999-0001', desc: 'Seg–Sex, 8h30–17h45', href: 'tel:+5511999990001', color: 'text-yellow-400' },
];

const FAQS = [
  { q: 'Como rastrear meu pedido?', a: 'Acesse "Rastrear Pedido" no menu e insira o código de rastreio enviado por e-mail.' },
  { q: 'Posso trocar um produto?', a: 'Sim. Produtos com defeito ou errados podem ser trocados em até 7 dias. Entre em contato pelo WhatsApp.' },
  { q: 'Qual o prazo para estornar no PIX?', a: 'O estorno via PIX é processado em até 1 dia útil após a aprovação da devolução.' },
  { q: 'Meu produto não chegou no prazo, o que faço?', a: 'Entre em contato informando o número do pedido. Verificamos a situação imediatamente.' },
  { q: 'Aceitam CNPJ para emissão de nota fiscal?', a: 'Sim! Informe o CNPJ no cadastro ou entre em contato com nosso time comercial.' },
];

export default function AtendimentoPage() {
  return (
    <div className="max-w-3xl mx-auto py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-white text-3xl font-black">Central de Atendimento</h1>
        <p className="text-zinc-500 mt-2">Estamos aqui para ajudar. Escolha o canal mais conveniente.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {CHANNELS.map(({ icon: Icon, title, value, desc, href, color }) => (
          <a key={title} href={href} target="_blank" rel="noreferrer"
            className="bg-zinc-900 border border-zinc-800 hover:border-yellow-400/40 rounded-2xl p-5 text-center transition-all group">
            <div className="w-12 h-12 bg-zinc-800 group-hover:bg-yellow-400/10 rounded-xl flex items-center justify-center mx-auto mb-3 transition-colors">
              <Icon size={22} className={color} />
            </div>
            <p className="text-white font-bold">{title}</p>
            <p className="text-zinc-300 text-sm mt-1">{value}</p>
            <p className="text-zinc-500 text-xs mt-1">{desc}</p>
          </a>
        ))}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex items-center gap-4">
        <Clock size={24} className="text-yellow-400 flex-shrink-0" />
        <div>
          <p className="text-white font-semibold">Horário de atendimento</p>
          <p className="text-zinc-400 text-sm">Segunda a Sexta: 8h30 – 17h45 | Sábado: 9h – 13h</p>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
          <HelpCircle size={20} className="text-yellow-400" /> Perguntas Frequentes
        </h2>
        <div className="space-y-0">
          {FAQS.map(({ q, a }) => (
            <div key={q} className="py-4 border-b border-zinc-800 last:border-0">
              <p className="text-white font-semibold text-sm">{q}</p>
              <p className="text-zinc-400 text-sm mt-1">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
