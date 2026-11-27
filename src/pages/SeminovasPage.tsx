import React, { useState } from 'react';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { SeminovaCard } from '../components/cards/SeminovaCard';
import { SEMINOVAS_DATA } from '../data/seminovas';
import { ShieldCheck, Search, MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '../data/company';
import { trackEvent } from '../utils/analytics';

export const SeminovasPage: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<string>('Todas');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredSeminovas = SEMINOVAS_DATA.filter((item) => {
    const matchesStatus = statusFilter === 'Todas' || item.status === statusFilter;
    const matchesSearch =
      item.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.color.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleSellWhatsApp = () => {
    trackEvent('click_whatsapp', {
      cta_position: 'seminovas_sell_trade',
      page_location: '/seminovas',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <SEO
        title="Motos Seminovas em Nanuque MG | Estoque Revisado e com Garantia GM Motos"
        description="Confira as motocicletas seminovas revisadas na GM Motos em Nanuque – MG. Procedência garantida, laudo aprovado e financiamento facilitado com avaliação da sua usada."
        canonicalUrl={window.location.origin + '/seminovas'}
      />

      <Breadcrumbs items={[{ label: 'Motos Seminovas' }]} />

      {/* Header Banner */}
      <section className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-[0.2em] border border-blue-200">
            <ShieldCheck className="w-3.5 h-3.5" />
            Procedência & Garantia
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Motos Seminovas Selecionadas em Nanuque – MG
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Cada seminova do nosso estoque passa por uma rigorosa checagem mecânica, elétrica e estrutural na oficina da GM Motos antes de ser colocada à venda.
          </p>
        </div>
      </section>

      {/* Filters and Search Bar */}
      <section className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Status buttons */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto">
            {['Todas', 'Disponível', 'Reservada', 'Vendida'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  statusFilter === st
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:text-blue-600 border border-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por marca ou modelo..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
            />
          </div>
        </div>
      </section>

      {/* Seminovas Grid */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 w-full flex-1 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSeminovas.map((sem) => (
            <SeminovaCard key={sem.id} seminova={sem} />
          ))}
        </div>

        {filteredSeminovas.length === 0 && (
          <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <p className="text-slate-900 font-bold">Nenhuma seminova encontrada para o filtro selecionado.</p>
          </div>
        )}
      </section>

      {/* Trade-in CTA Banner */}
      <section className="bg-slate-900 text-white border-t border-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-400">
              Quer vender ou trocar sua moto?
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              Avaliamos sua moto usada com justiça e agilidade
            </h2>
            <p className="text-sm text-slate-300">
              Traga sua motocicleta para uma avaliação presencial na GM Motos em Nanuque ou envie fotos e detalhes pelo nosso WhatsApp.
            </p>
          </div>

          <a
            href={getWhatsAppLink('Olá! Gostaria de uma avaliação para a minha moto usada na GM Motos.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleSellWhatsApp}
            className="flex items-center gap-2.5 px-6 py-3.5 bg-green-600 hover:bg-green-500 text-white font-bold text-xs uppercase tracking-widest rounded-full shadow-lg transition-all whitespace-nowrap"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>Avaliar Minha Moto no WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
};
