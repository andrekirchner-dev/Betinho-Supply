import Link from 'next/link';
import Image from 'next/image';
import { Globe, Share2, MapPin, Phone, Mail, Clock } from 'lucide-react';

const LINKS_INSTITUCIONAL = [
  { label: 'Sobre Nós', href: '/sobre-nos' },
  { label: 'Como Comprar', href: '/como-comprar' },
  { label: 'Como Realizar Pagamentos', href: '/como-realizar-pagamentos' },
  { label: 'Processo de Entrega', href: '/processo-de-entrega' },
  { label: 'Trocas e Devoluções', href: '/trocas-e-devolucoes' },
  { label: 'Central de Atendimento', href: '/central-de-atendimento' },
  { label: 'Política de Privacidade', href: '/politica-de-privacidade' },
];

const LINKS_CATEGORIAS = [
  { label: 'Tatuagem', href: '/categoria/tatuagem' },
  { label: 'Piercing', href: '/categoria/piercing' },
  { label: 'Barbearia', href: '/categoria/barbearia' },
  { label: 'Biossegurança', href: '/categoria/biosseguranca' },
  { label: 'Kits Iniciantes', href: '/kits-para-iniciar' },
  { label: 'Notícias', href: '/noticias' },
];

export default function Footer() {
  return (
    <footer className="bg-black text-zinc-400 border-t border-zinc-800 mt-16">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="space-y-4">
          <div className="h-16 w-48 relative">
            <Image src="/images/logo.png" alt="Betinho Supply" fill className="object-contain object-left" />
          </div>
          <p className="text-sm leading-relaxed">
            Produtos para Tatuagem, Piercing e Barbearia. Qualidade profissional direto para o seu estúdio.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <a href="https://instagram.com/betinhosupply" target="_blank" rel="noreferrer"
              className="p-2 bg-zinc-800 hover:bg-yellow-400 hover:text-black rounded-lg transition-colors" aria-label="Instagram">
              <Share2 size={18} />
            </a>
            <a href="https://facebook.com/betinhosupply" target="_blank" rel="noreferrer"
              className="p-2 bg-zinc-800 hover:bg-yellow-400 hover:text-black rounded-lg transition-colors" aria-label="Facebook">
              <Globe size={18} />
            </a>
            <a href="https://tiktok.com/@betinhosupply" target="_blank" rel="noreferrer"
              className="p-2 bg-zinc-800 hover:bg-yellow-400 hover:text-black rounded-lg transition-colors" aria-label="TikTok">
              <Globe size={18} />
            </a>
          </div>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Categorias</h3>
          <ul className="space-y-2">
            {LINKS_CATEGORIAS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm hover:text-yellow-400 transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Institutional */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Institucional</h3>
          <ul className="space-y-2">
            {LINKS_INSTITUCIONAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm hover:text-yellow-400 transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contato</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-2 text-sm">
              <MapPin size={15} className="mt-0.5 flex-shrink-0 text-yellow-400" />
              São Paulo – SP, Brasil
            </li>
            <li className="flex items-center gap-2 text-sm">
              <Phone size={15} className="flex-shrink-0 text-yellow-400" />
              (11) 99999-0001
            </li>
            <li className="flex items-center gap-2 text-sm">
              <Mail size={15} className="flex-shrink-0 text-yellow-400" />
              sac@betinhosupply.com.br
            </li>
            <li className="flex items-start gap-2 text-sm">
              <Clock size={15} className="mt-0.5 flex-shrink-0 text-yellow-400" />
              <span>
                Seg–Sex: 8h30 às 17h45<br />
                Sáb: 9h às 13h
              </span>
            </li>
          </ul>

          {/* Payment icons */}
          <div className="mt-5">
            <p className="text-xs text-zinc-500 mb-2 uppercase tracking-wider">Formas de pagamento</p>
            <div className="flex flex-wrap gap-2">
              {['PIX', 'Visa', 'Master', 'Boleto'].map((p) => (
                <span key={p} className="text-[10px] bg-zinc-800 border border-zinc-700 px-2 py-1 rounded font-medium text-zinc-300">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-600">
          <p>© {new Date().getFullYear()} Betinho Supply. Todos os direitos reservados.</p>
          <p>CNPJ: 00.000.000/0001-00</p>
        </div>
      </div>
    </footer>
  );
}
