import React from 'react';
import { Link } from 'react-router-dom';
import { Motorcycle } from '../../types';
import { ChevronRight, Zap, ShieldCheck, Smartphone } from 'lucide-react';
import { trackEvent } from '../../utils/analytics';

interface MotorcycleCardProps {
  motorcycle: Motorcycle;
}

export const MotorcycleCard: React.FC<MotorcycleCardProps> = ({ motorcycle }) => {
  const handleCardClick = () => {
    trackEvent('select_motorcycle', {
      motorcycle_name: motorcycle.name,
      motorcycle_category: motorcycle.category,
      cta_position: 'catalog_card',
    });
  };

  const motorcycleUrl = `/motos/${motorcycle.slug}`;

  return (
    <div className="group bg-white border border-slate-200 hover:border-blue-500 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl flex flex-col justify-between shadow-sm">
      <Link
        to={motorcycleUrl}
        onClick={handleCardClick}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-t-2xl text-left"
        aria-label={`Ver detalhes da Yamaha ${motorcycle.fullName}`}
      >
        {/* Card Header Image & Badges */}
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
          <img
            src={motorcycle.mainImage}
            alt={`Moto Yamaha ${motorcycle.fullName} 0km na GM Motos em Nanuque - MG e Região`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

          {/* Category Badge */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-md bg-blue-600 text-white shadow-sm">
              {motorcycle.category}
            </span>
            {motorcycle.connected && (
              <span className="px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-md bg-blue-900/90 text-blue-100 flex items-center gap-1 shadow-sm">
                <Smartphone className="w-3 h-3" />
                Y-Connect
              </span>
            )}
          </div>

          {/* Engine / Cylinder badge */}
          <div className="absolute bottom-3 right-3">
            <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold rounded-md bg-slate-900/90 text-white shadow-sm">
              {motorcycle.cylinderCapacity}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 space-y-3">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em] block">
              Yamaha 0 km
            </span>
            <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">
              {motorcycle.name}
            </h3>
          </div>

          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {motorcycle.tagline}
          </p>

          {/* Quick Specs Pills */}
          <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-[11px] text-slate-700 font-medium">
            <div className="flex items-center gap-1.5 min-w-0" title={`Freios: ${motorcycle.brakes}`}>
              <Zap className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span className="truncate">{motorcycle.brakes}</span>
            </div>
            <div className="flex items-center gap-1.5 min-w-0" title={`Tanque: ${motorcycle.fuelCapacity || 'Garantia de Fábrica'}`}>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="truncate">{motorcycle.fuelCapacity || 'Garantia de Fábrica'}</span>
            </div>
          </div>
        </div>
      </Link>

      {/* Card Action Link */}
      <div className="p-5 pt-0">
        <Link
          to={motorcycleUrl}
          onClick={handleCardClick}
          id={`card-btn-${motorcycle.slug}`}
          className="w-full flex items-center justify-between px-4 py-3 bg-slate-100 hover:bg-blue-600 text-slate-800 hover:text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-200 group/btn"
        >
          <span>Conhecer a moto</span>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover/btn:text-white group-hover/btn:translate-x-1 transition-all" />
        </Link>
      </div>
    </div>
  );
};
