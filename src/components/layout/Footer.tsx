import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  Flame,
  ChevronRight,
} from 'lucide-react';
import { COMPANY_DATA, getWhatsAppLink } from '../../data/company';
import { MOTORCYCLE_CATEGORIES } from '../../data/motorcycles';
import { trackEvent } from '../../utils/analytics';

// Authentic WhatsApp SVG Icon
const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 00-3.48-8.413z"/>
  </svg>
);

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleWhatsAppClick = () => {
    trackEvent('click_whatsapp', {
      cta_position: 'footer_contact',
      page_location: window.location.pathname,
    });
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400">
      {/* Top Pre-Footer CTA */}
      <div className="border-b border-slate-800 bg-gradient-to-r from-blue-950/60 via-slate-900 to-slate-950 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-400 bg-blue-950/80 px-3 py-1 rounded border border-blue-800">
              Atendimento Especializado em Nanuque e Região
            </span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight pt-1">
              Pronto para pilotar sua próxima Yamaha?
            </h3>
            <p className="text-sm text-slate-300 max-w-xl">
              Fale diretamente com os consultores da GM Motos. Simulação rápida de financiamento, avaliação da sua usada e agendamento de oficina.
            </p>
          </div>
          <a
            href={getWhatsAppLink('Olá! Gostaria de conversar com a equipe da GM Motos.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            id="footer-whatsapp-main-cta"
            className="flex items-center gap-2.5 px-7 py-4 bg-gradient-to-r from-[#25D366] to-[#20bd5a] hover:from-[#20bd5a] hover:to-[#1aa84f] text-white font-bold text-xs uppercase tracking-widest rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:shadow-[0_6px_25px_rgba(37,211,102,0.6)] hover:scale-105 active:scale-95 transition-all duration-200 whitespace-nowrap group"
          >
            <WhatsAppIcon className="w-5 h-5 fill-current text-white group-hover:scale-110 transition-transform" />
            <span>Falar no WhatsApp Agora</span>
          </a>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1 & 2: Company Details */}
          <div className="lg:col-span-2 space-y-5 flex flex-col items-center text-center md:items-start md:text-left">
            <Link to="/" className="flex items-center gap-3 group justify-center md:justify-start">
              <img
                src="/logo.webp"
                alt="GM Motos Loja de Motos em Nanuque - MG e Região"
                className="h-14 sm:h-16 w-auto object-contain max-w-[240px]"
              />
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              Referência em motocicletas Yamaha 0km, seminovas com rigorosa procedência, oficina mecânica estruturada e peças genuínas para Nanuque, Vale do Mucuri e regiões vizinhas.
            </p>

            <div className="space-y-3 text-xs text-slate-300 w-full flex flex-col items-center md:items-start">
              <div className="flex items-center justify-center md:justify-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="text-slate-300">{COMPANY_DATA.address.fullFormatted}</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href={`tel:${COMPANY_DATA.phoneRaw}`} className="text-slate-300 hover:text-white transition-colors font-bold">
                  {COMPANY_DATA.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start justify-center md:justify-start gap-2.5">
                <Clock className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div className="text-center md:text-left">
                  <p className="text-slate-300">{COMPANY_DATA.hours.weekdays}</p>
                  <p className="text-slate-400">{COMPANY_DATA.hours.saturday}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Col 3: Categorias Yamaha 0km */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white border-l-2 border-blue-500 pl-2.5">
              Linha Yamaha 0km
            </h4>
            <ul className="space-y-2 text-xs">
              {MOTORCYCLE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/motos?categoria=${cat.id}`}
                    className="flex items-center justify-between text-slate-400 hover:text-blue-400 transition-colors group"
                  >
                    <span className="flex items-center gap-1.5">
                      <ChevronRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-blue-400 transition-colors" />
                      {cat.label}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">({cat.count})</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Institucional & Serviços */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white border-l-2 border-blue-500 pl-2.5">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                  Início
                </Link>
              </li>
              <li>
                <Link to="/motos" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                  Catálogo Yamaha 0km
                </Link>
              </li>
              <li>
                <Link to="/seminovas" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                  Motos Seminovas
                </Link>
              </li>
              <li>
                <Link to="/oficina" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                  Oficina & Peças Originais
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                  Sobre a GM Motos
                </Link>
              </li>
              <li>
                <Link to="/contato" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                  Contato & Localização
                </Link>
              </li>
              <li>
                <Link to="/politica-de-privacidade" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                  Política de Privacidade / LGPD
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Local SEO & Compromisso */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-white border-l-2 border-blue-500 pl-2.5">
              Atendimento Regional
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Atendendo motociclistas de Nanuque, Carlos Chagas, Serra dos Aimorés, Teófilo Otoni, Mucurici, Montanha, Posto da Mata e municípios do entorno.
            </p>
            <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700 text-xs space-y-2">
              <div className="flex items-center gap-2 text-white font-semibold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Procedência e Garantia</span>
              </div>
              <p className="text-slate-300">
                Garantia de fábrica nas motos Yamaha 0km e revisão com procedência atestada nas seminovas.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
            <p>
              © {currentYear} <strong className="text-slate-400">GM Motos Nanuque</strong>. Todos os direitos reservados.
            </p>
            <span className="hidden sm:inline text-slate-700">•</span>
            <a
              href="https://kolmme.com.br"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-opacity opacity-90 hover:opacity-100"
              title="Agência Kolmme"
            >
              <span className="text-[11px] text-slate-500">Desenvolvido por</span>
              <img
                src="/images/logo-agencia-kolmme-branca.png"
                alt="Agência Kolmme"
                className="h-[34px] w-auto object-contain inline-block brightness-100 hover:brightness-110 transition-all"
                loading="lazy"
              />
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/politica-de-privacidade" className="hover:text-slate-300 transition-colors">
              Privacidade e LGPD
            </Link>
            <span>•</span>
            <span className="text-slate-400">Av. Geraldo Romano, 268 – Centro, Nanuque – MG</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
