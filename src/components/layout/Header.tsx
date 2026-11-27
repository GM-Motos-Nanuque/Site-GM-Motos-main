import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  MapPin,
  Clock,
  Zap,
  Flame,
} from 'lucide-react';
import { COMPANY_DATA, getWhatsAppLink } from '../../data/company';
import { MOTORCYCLE_CATEGORIES } from '../../data/motorcycles';
import { trackEvent } from '../../utils/analytics';

// Authentic WhatsApp SVG Icon
const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 00-3.48-8.413z"/>
  </svg>
);

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [yamahaDropdownOpen, setYamahaDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setYamahaDropdownOpen(false);
  }, [location.pathname]);

  const handleWhatsAppClick = (position: string) => {
    trackEvent('click_whatsapp', {
      cta_position: `header_${position}`,
      page_location: location.pathname,
    });
  };

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Bar for desktop */}
      <div className="hidden lg:block bg-slate-100 border-b border-slate-200 text-xs text-slate-600 py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-slate-700 font-medium">
              <MapPin className="w-3.5 h-3.5 text-blue-600" />
              <span>{COMPANY_DATA.address.fullFormatted}</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>Seg a Sex: 08h-18h | Sáb: 08h-12h</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${COMPANY_DATA.phoneRaw}`}
              className="flex items-center gap-1.5 text-slate-700 hover:text-blue-600 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              <span className="font-bold">{COMPANY_DATA.phoneDisplay}</span>
            </a>
            <span className="text-slate-300">|</span>
            <span className="text-slate-500 font-medium">Nanuque – Minas Gerais</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full transition-all duration-200 ${isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-gray-200'
          : 'bg-white/90 backdrop-blur-md border-b border-gray-200'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo */}
            <Link
              to="/"
              id="header-brand-logo"
              className="flex items-center gap-3 group"
              aria-label="GM Motos Página Inicial"
            >
              <img
                src="/logo.webp"
                alt="GM Motos Loja de Motos em Nanuque - MG e Região"
                className="h-12 w-auto object-contain max-w-[180px] sm:max-w-[220px]"
              />
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-1 lg:gap-3 text-xs uppercase tracking-widest font-bold text-gray-600">
              <Link
                to="/"
                className={`px-3 py-2 rounded-md transition-colors ${isActive('/') && location.pathname === '/'
                  ? 'text-blue-600 font-black border-b-2 border-blue-600'
                  : 'hover:text-blue-600'
                  }`}
              >
                Início
              </Link>

              {/* Yamaha 0km Mega Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setYamahaDropdownOpen(true)}
                onMouseLeave={() => setYamahaDropdownOpen(false)}
              >
                <Link
                  to="/motos"
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-md transition-colors ${isActive('/motos')
                    ? 'text-blue-600 font-black border-b-2 border-blue-600'
                    : 'hover:text-blue-600'
                    }`}
                >
                  <span>Yamaha 0km</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${yamahaDropdownOpen ? 'rotate-180 text-blue-600' : 'text-gray-400'
                      }`}
                  />
                </Link>

                {/* Dropdown Menu */}
                {yamahaDropdownOpen && (
                  <div className="absolute top-full left-0 w-84 pt-2 z-50">
                    <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-3 grid gap-1.5 backdrop-blur-xl">
                      <div className="px-3 py-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100">
                        Categorias Oficiais Yamaha (19 Modelos)
                      </div>
                      {MOTORCYCLE_CATEGORIES.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/motos?categoria=${cat.id}`}
                          className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-blue-50 text-xs text-gray-700 hover:text-blue-700 transition-colors group"
                        >
                          <div className="flex flex-col">
                            <span className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors uppercase tracking-wider text-[11px]">
                              {cat.label}
                            </span>
                            <span className="text-[10px] text-gray-500 normal-case tracking-normal">{cat.description}</span>
                          </div>
                          <span className="text-[10px] font-mono bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-700 px-2 py-0.5 rounded font-bold">
                            {cat.count} {cat.count === 1 ? 'modelo' : 'modelos'}
                          </span>
                        </Link>
                      ))}
                      <div className="pt-2 border-t border-gray-100">
                        <Link
                          to="/motos"
                          className="flex items-center justify-center gap-2 py-2.5 text-xs font-bold uppercase tracking-wider text-blue-600 hover:text-white hover:bg-blue-600 rounded-xl transition-all"
                        >
                          <span>Ver Catálogo Completo 0km</span>
                          <Zap className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link
                to="/seminovas"
                className={`px-3 py-2 rounded-md transition-colors ${isActive('/seminovas')
                  ? 'text-blue-600 font-black border-b-2 border-blue-600'
                  : 'hover:text-blue-600'
                  }`}
              >
                Seminovas
              </Link>

              <Link
                to="/oficina"
                className={`px-3 py-2 rounded-md transition-colors ${isActive('/oficina')
                  ? 'text-blue-600 font-black border-b-2 border-blue-600'
                  : 'hover:text-blue-600'
                  }`}
              >
                Oficina & Peças
              </Link>

              <Link
                to="/sobre"
                className={`px-3 py-2 rounded-md transition-colors ${isActive('/sobre')
                  ? 'text-blue-600 font-black border-b-2 border-blue-600'
                  : 'hover:text-blue-600'
                  }`}
              >
                Sobre
              </Link>

              <Link
                to="/contato"
                className={`px-3 py-2 rounded-md transition-colors ${isActive('/contato')
                  ? 'text-blue-600 font-black border-b-2 border-blue-600'
                  : 'hover:text-blue-600'
                  }`}
              >
                Contato
              </Link>
            </div>

            {/* Right Action: WhatsApp CTA */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href={getWhatsAppLink('Olá! Vim pelo site da GM Motos e gostaria de falar com um vendedor.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWhatsAppClick('nav_button')}
                id="header-whatsapp-cta-button"
                className="bg-gradient-to-r from-[#25D366] to-[#20bd5a] hover:from-[#20bd5a] hover:to-[#1aa84f] text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-[0_4px_14px_rgba(37,211,102,0.35)] hover:shadow-[0_6px_20px_rgba(37,211,102,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 border border-white/20 group"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current text-white drop-shadow-sm group-hover:scale-110 transition-transform" />
                <span>Falar no WhatsApp</span>
              </a>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex md:hidden items-center gap-2">
              <a
                href={getWhatsAppLink('Olá! Vim pelo site da GM Motos.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWhatsAppClick('mobile_quick')}
                className="p-2.5 rounded-full bg-gradient-to-r from-[#25D366] to-[#20bd5a] text-white shadow-[0_4px_12px_rgba(37,211,102,0.35)] flex items-center justify-center hover:scale-105 active:scale-95 transition-all"
                aria-label="WhatsApp GM Motos"
              >
                <WhatsAppIcon className="w-5 h-5 fill-current text-white" />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
                aria-label="Abrir menu de navegação"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl animate-in slide-in-from-top-4 duration-200">
            <div className="grid gap-1">
              <Link
                to="/"
                className={`px-3 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wider ${isActive('/') && location.pathname === '/'
                  ? 'text-blue-600 bg-blue-50 border-l-4 border-blue-600'
                  : 'text-gray-700'
                  }`}
              >
                Início
              </Link>
              <Link
                to="/motos"
                className={`px-3 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wider ${isActive('/motos') ? 'text-blue-600 bg-blue-50 border-l-4 border-blue-600' : 'text-gray-700'
                  }`}
              >
                Yamaha 0km (19 Modelos)
              </Link>

              {/* Mobile Subcategories */}
              <div className="pl-4 pr-2 py-1 space-y-1 border-l-2 border-gray-200 ml-3">
                {MOTORCYCLE_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/motos?categoria=${cat.id}`}
                    className="flex items-center justify-between py-1.5 text-xs text-gray-600 hover:text-blue-600 font-medium"
                  >
                    <span>{cat.label}</span>
                    <span className="text-[10px] text-gray-400 font-mono">({cat.count})</span>
                  </Link>
                ))}
              </div>

              <Link
                to="/seminovas"
                className={`px-3 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wider ${isActive('/seminovas') ? 'text-blue-600 bg-blue-50 border-l-4 border-blue-600' : 'text-gray-700'
                  }`}
              >
                Seminovas Selecionadas
              </Link>

              <Link
                to="/oficina"
                className={`px-3 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wider ${isActive('/oficina') ? 'text-blue-600 bg-blue-50 border-l-4 border-blue-600' : 'text-gray-700'
                  }`}
              >
                Oficina Especializada & Peças
              </Link>

              <Link
                to="/sobre"
                className={`px-3 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wider ${isActive('/sobre') ? 'text-blue-600 bg-blue-50 border-l-4 border-blue-600' : 'text-gray-700'
                  }`}
              >
                Sobre a GM Motos
              </Link>

              <Link
                to="/contato"
                className={`px-3 py-2.5 rounded-lg text-sm font-bold uppercase tracking-wider ${isActive('/contato') ? 'text-blue-600 bg-blue-50 border-l-4 border-blue-600' : 'text-gray-700'
                  }`}
              >
                Contato & Localização
              </Link>
            </div>

            <div className="pt-3 border-t border-gray-200 space-y-2">
              <a
                href={getWhatsAppLink('Olá! Vim pelo site da GM Motos e gostaria de atendimento.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-3 bg-gradient-to-r from-[#25D366] to-[#20bd5a] hover:from-[#20bd5a] hover:to-[#1aa84f] text-white font-bold rounded-full text-xs uppercase tracking-wider text-center shadow-[0_4px_14px_rgba(37,211,102,0.35)] active:scale-98 transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current text-white" />
                <span>Atendimento no WhatsApp</span>
              </a>

              <div className="text-[11px] text-gray-500 text-center pt-2 space-y-1">
                <p className="font-semibold text-gray-700">{COMPANY_DATA.address.fullFormatted}</p>
                <p>Tel / WhatsApp: {COMPANY_DATA.phoneDisplay}</p>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
