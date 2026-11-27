import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { X, Send, CheckCheck, Sparkles } from 'lucide-react';
import { getWhatsAppLink } from '../../data/company';
import { getMotorcycleBySlug } from '../../data/motorcycles';
import { getSeminovaBySlug } from '../../data/seminovas';
import { trackEvent } from '../../utils/analytics';

// Authentic WhatsApp SVG Icon
const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 00-3.48-8.413z"/>
  </svg>
);

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // 10-Second Auto Popup Timer
  useEffect(() => {
    const isDismissed = sessionStorage.getItem('gm_motos_wa_dismissed') === 'true';
    if (!isDismissed) {
      timerRef.current = setTimeout(() => {
        setIsOpen(true);
      }, 10000); // 10 seconds
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  // Determine context & message based on current route
  let customMessage = 'Olá! Vim pelo site da GM Motos e gostaria de falar com um vendedor.';
  let badgeContext = 'Atendimento GM Motos Nanuque';
  let subjectHighlight = '';

  if (location.pathname.startsWith('/motos/')) {
    const slug = location.pathname.replace('/motos/', '');
    const moto = getMotorcycleBySlug(slug);
    if (moto) {
      customMessage = moto.whatsappMessage;
      badgeContext = `Interesse em ${moto.name}`;
      subjectHighlight = `Yamaha ${moto.fullName}`;
    }
  } else if (location.pathname.startsWith('/seminovas/')) {
    const slug = location.pathname.replace('/seminovas/', '');
    const sem = getSeminovaBySlug(slug);
    if (sem) {
      customMessage = sem.whatsappMessage;
      badgeContext = `Seminova ${sem.model}`;
      subjectHighlight = `${sem.brand} ${sem.model} (${sem.year})`;
    }
  } else if (location.pathname === '/oficina') {
    customMessage = 'Olá! Vim pelo site da GM Motos e gostaria de agendar um atendimento na oficina.';
    badgeContext = 'Agendamento de Oficina';
    subjectHighlight = 'Serviços de Oficina & Revisão';
  } else if (location.pathname === '/seminovas') {
    customMessage = 'Olá! Gostaria de consultar o estoque atual de motos seminovas na GM Motos.';
    badgeContext = 'Catálogo de Seminovas';
    subjectHighlight = 'Motos Seminovas Garantidas';
  }

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsOpen(false);
    sessionStorage.setItem('gm_motos_wa_dismissed', 'true');
  };

  const handleStartChat = () => {
    trackEvent('click_whatsapp', {
      cta_position: 'floating_widget',
      page_location: location.pathname,
    });
    window.open(getWhatsAppLink(customMessage), '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end pointer-events-auto">
      {/* Pop-up Balloon Card */}
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-2rem)] sm:w-96 max-w-sm bg-white border border-slate-200/80 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] overflow-hidden animate-in fade-in zoom-in-95 slide-in-from-bottom-5 duration-300">
          {/* WhatsApp Brand Header */}
          <div className="bg-gradient-to-r from-[#075E54] to-[#128C7E] px-4 py-3.5 text-white flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white font-bold shadow-inner">
                  <WhatsAppIcon className="w-6 h-6 text-white" />
                </div>
                {/* Online Indicator Green Dot */}
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#25D366] border-2 border-[#075E54] shadow-sm animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-sm leading-tight text-white">GM Motos Nanuque</h4>
                  <span className="inline-block w-3.5 h-3.5 bg-blue-500 text-white rounded-full text-[9px] flex items-center justify-center font-bold" title="Verificado">
                    ✓
                  </span>
                </div>
                <p className="text-[11px] text-emerald-100/90 flex items-center gap-1">
                  Online agora • Resposta rápida
                </p>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="text-white/80 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors focus:outline-none"
              aria-label="Fechar pop-up"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* WhatsApp Chat Body */}
          <div className="p-4 space-y-3.5 bg-[#ECE5DD]/40 bg-[radial-gradient(#00000008_1px,transparent_1px)] [background-size:16px_16px]">
            {/* Chat Bubble from Salesperson */}
            <div className="relative bg-white text-slate-800 rounded-2xl rounded-tl-sm p-3.5 shadow-sm border border-slate-100 max-w-[92%] space-y-1.5">
              <span className="text-[11px] font-bold text-[#128C7E] block">
                Consultor GM Motos
              </span>
              <p className="text-sm font-semibold text-slate-900 leading-snug">
                Deseja falar com um vendedor?
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Estamos prontos para tirar suas dúvidas sobre motos Yamaha 0km, seminovas e simulação de financiamento!
              </p>

              {subjectHighlight && (
                <div className="mt-2 pt-2 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-blue-700 font-medium bg-blue-50/70 p-1.5 rounded-lg">
                  <Sparkles className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span className="truncate">{subjectHighlight}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-1 pt-1 text-[10px] text-slate-400">
                <span>Agora</span>
                <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb]" />
              </div>
            </div>

            {/* Action CTA Button */}
            <button
              onClick={handleStartChat}
              id="whatsapp-popup-cta-btn"
              className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-[0_4px_14px_rgba(37,211,102,0.4)] hover:shadow-[0_6px_20px_rgba(37,211,102,0.5)] active:scale-[0.98] transition-all duration-200 group"
            >
              <WhatsAppIcon className="w-5 h-5 fill-current text-white shrink-0 group-hover:scale-110 transition-transform" />
              <span>Falar com um Vendedor</span>
              <Send className="w-4 h-4 ml-0.5 opacity-90 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      )}

      {/* Main Floating Button (Modern WhatsApp Style) */}
      <button
        onClick={handleToggle}
        id="floating-whatsapp-btn"
        className="group relative flex items-center gap-3 px-4 py-3 sm:px-5 sm:py-3.5 bg-gradient-to-r from-[#25D366] to-[#20bd5a] hover:from-[#20bd5a] hover:to-[#1aa84f] text-white font-bold rounded-full shadow-[0_8px_25px_rgba(37,211,102,0.45)] hover:shadow-[0_12px_30px_rgba(37,211,102,0.6)] active:scale-95 transition-all duration-200 border-2 border-white/20 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40 cursor-pointer"
        aria-label="Falar com a GM Motos no WhatsApp"
      >
        {/* Glow Radar Pulse Ping Behind Icon */}
        <span className="absolute left-3.5 sm:left-4.5 w-6 h-6 rounded-full bg-white opacity-40 animate-ping pointer-events-none" />

        {/* WhatsApp Icon */}
        <div className="relative z-10 flex items-center justify-center">
          <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7 text-white drop-shadow-sm group-hover:scale-110 transition-transform" />
        </div>

        {/* Text Label (visible on Mobile & PC) */}
        <div className="flex flex-col items-start text-left pr-1">
          <span className="text-[9px] uppercase tracking-widest text-emerald-100 font-bold opacity-90 leading-none">
            {isOpen ? 'Fechar' : 'Atendimento Online'}
          </span>
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wide text-white drop-shadow-sm">
            WhatsApp GM Motos
          </span>
        </div>

        {/* Notification indicator dot */}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-300 border-2 border-white animate-pulse" />
        )}
      </button>
    </div>
  );
};

