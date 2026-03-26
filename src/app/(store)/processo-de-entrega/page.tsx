import { Truck, Package, MapPin, Clock, RotateCcw } from 'lucide-react';

export default function EntregaPage() {
  return (
    <div className="max-w-3xl mx-auto py-8 space-y-8">
      <div className="text-center">
        <h1 className="text-white text-3xl font-black">Processo de Entrega</h1>
        <p className="text-zinc-500 mt-2">Entregamos para todo o Brasil com segurança e agilidade.</p>
      </div>

      {/* Frete grátis banner */}
      <div className="bg-gradient-to-r from-yellow-400/10 to-transparent border border-yellow-400/20 rounded-2xl p-6 flex items-center gap-5">
        <Truck size={40} className="text-yellow-400 flex-shrink-0" />
        <div>
          <p className="text-white font-black text-xl">Frete Grátis</p>
          <p className="text-zinc-400 text-sm mt-1">
            Acima de <strong className="text-white">R$199</strong> para São Paulo e Grande SP.<br />
            Acima de <strong className="text-white">R$299</strong> para todo o Brasil.
          </p>
        </div>
      </div>

      {/* Prazos */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h2 className="text-white font-bold text-lg mb-4">Prazos de Entrega</h2>
        <div className="space-y-3">
          {[
            { region: 'São Paulo Capital', deadline: '1–2 dias úteis', shipping: 'A partir de R$8,90' },
            { region: 'Grande São Paulo', deadline: '1–3 dias úteis', shipping: 'A partir de R$12,90' },
            { region: 'Interior SP / Sul / Sudeste', deadline: '3–5 dias úteis', shipping: 'A partir de R$14,90' },
            { region: 'Nordeste / Centro-Oeste', deadline: '5–8 dias úteis', shipping: 'A partir de R$18,90' },
            { region: 'Norte / Regiões remotas', deadline: '7–12 dias úteis', shipping: 'A partir de R$24,90' },
          ].map((row) => (
            <div key={row.region} className="flex items-center justify-between py-3 border-b border-zinc-800 last:border-0 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-yellow-400" />
                <span className="text-white text-sm font-medium">{row.region}</span>
              </div>
              <div className="text-right">
                <p className="text-zinc-300 text-sm">{row.deadline}</p>
                <p className="text-zinc-500 text-xs">{row.shipping}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-zinc-500 text-xs mt-3">* Prazos contados a partir da aprovação do pagamento, em dias úteis.</p>
      </div>

      {/* Steps */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h2 className="text-white font-bold text-lg mb-4">Como funciona?</h2>
        <div className="space-y-4">
          {[
            { icon: Package, title: 'Separação e embalagem', desc: 'Seu pedido é separado e embalado com cuidado em até 24h úteis após a confirmação do pagamento.' },
            { icon: Truck, title: 'Despacho', desc: 'O pedido é despachado pela transportadora/Correios e você recebe o código de rastreio por e-mail.' },
            { icon: Clock, title: 'Rastreamento', desc: 'Acompanhe sua entrega em tempo real pelo nosso site com o código de rastreio.' },
            { icon: RotateCcw, title: 'Devolução e trocas', desc: 'Produto com defeito ou errado? Você tem 7 dias para solicitar a troca ou devolução.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-4">
              <div className="p-2 bg-zinc-800 rounded-lg flex-shrink-0">
                <Icon size={18} className="text-yellow-400" />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{title}</p>
                <p className="text-zinc-400 text-sm mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
