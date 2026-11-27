import React from 'react';
import { Link } from 'react-router-dom';
import { Seminova } from '../../types';
import { Calendar, ShieldCheck, ChevronRight, MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '../../data/company';
import { trackEvent } from '../../utils/analytics';

interface SeminovaCardProps {
  seminova: Seminova;
}

export const SeminovaCard: React.FC<SeminovaCardProps> = ({ seminova }) => {
  const isAvailable = seminova.status === 'Disponível';

  const getStatusBadge = () => {
    switch (seminova.status) {
      case 'Disponível':
        return 'bg-emerald-600 text-white';
      case 'Reservada':
        return 'bg-amber-600 text-white';
      case 'Vendida':
        return 'bg-red-600 text-white';
    }
  };

  const handleInterestClick = () => {
    trackEvent('used_motorcycle_click', {
      seminova_model: seminova.model,
      cta_position: 'seminova_card',
    });
  };

  const seminovaUrl = `/seminovas/${seminova.slug}`;

  return (
    <div className="group bg-white border border-slate-200 hover:border-blue-500 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl flex flex-col justify-between shadow-sm">
      <Link
        to={seminovaUrl}
        onClick={handleInterestClick}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-t-2xl text-left"
        aria-label={`Ver detalhes de ${seminova.brand} ${seminova.model}`}
      >
        {/* Image & Status */}
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
          <img
            src={seminova.mainImage}
            alt={`Moto seminova ${seminova.brand} ${seminova.model} ${seminova.year} revisada com garantia na GM Motos em Nanuque - MG e Região`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

          {/* Status Badge */}
          <div className="absolute top-3 left-3">
            <span className={`px-3.5 py-1.5 text-xs sm:text-sm font-black uppercase tracking-wider rounded-lg shadow-md ${getStatusBadge()}`}>
              {seminova.status}
            </span>
          </div>

          {/* Price badge */}
          <div className="absolute bottom-3 right-3">
            <span className="px-3 py-1 text-sm font-black font-mono rounded-lg bg-blue-600 text-white shadow-md tracking-tight">
              {seminova.formattedPrice}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-3">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
              {seminova.brand} • {seminova.cylinderCapacity}cc
            </span>
            <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">
              {seminova.model}
            </h3>
          </div>

          {/* Specs icons */}
          <div className="flex items-center gap-1.5 text-[11px] text-slate-700 font-medium pt-3 border-t border-slate-100">
            <Calendar className="w-3.5 h-3.5 text-blue-600" />
            <span>Ano {seminova.year}/{seminova.modelYear}</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-md">
            <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600" />
            <span className="truncate">Revisada GM Motos com Garantia</span>
          </div>
        </div>
      </Link>

      {/* Actions */}
      <div className="p-5 pt-0 space-y-2">
        <Link
          to={seminovaUrl}
          onClick={handleInterestClick}
          className="w-full flex items-center justify-between px-4 py-2.5 bg-slate-100 hover:bg-blue-600 text-slate-800 hover:text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
        >
          <span>Ver Detalhes do Veículo</span>
          <ChevronRight className="w-4 h-4" />
        </Link>

        {isAvailable && (
          <a
            href={getWhatsAppLink(seminova.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleInterestClick}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Negociar no WhatsApp</span>
          </a>
        )}
      </div>
    </div>
  );
};
