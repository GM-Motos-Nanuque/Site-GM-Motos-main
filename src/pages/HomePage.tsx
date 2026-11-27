import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageCircle,
  ChevronRight,
  Sparkles,
  MapPin,
  Clock,
  Phone,
  ShieldCheck,
  Wrench,
  Flame,
  CheckCircle2,
  Navigation,
  ArrowUpRight,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { MotorcycleCard } from '../components/cards/MotorcycleCard';
import { SeminovaCard } from '../components/cards/SeminovaCard';
import { FinancingSection } from '../components/common/FinancingSection';
import { MoveBrasilSection } from '../components/common/MoveBrasilSection';
import { MOTORCYCLES_DATA, MOTORCYCLE_CATEGORIES } from '../data/motorcycles';
import { SEMINOVAS_DATA } from '../data/seminovas';
import { COMPANY_DATA, HOME_FAQS, getWhatsAppLink } from '../data/company';
import { WORKSHOP_SERVICES } from '../data/workshop';
import { trackEvent } from '../utils/analytics';

const MAIS_VENDIDAS_SLUGS = ['factor-dx', 'lander-connected', 'crosser-150-z-abs', 'r15-abs'];

export const HomePage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('Mais Vendidas');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const filteredMotos =
    activeCategory === 'Mais Vendidas'
      ? MOTORCYCLES_DATA.filter((m) => MAIS_VENDIDAS_SLUGS.includes(m.slug))
      : activeCategory === 'Todas'
      ? MOTORCYCLES_DATA
      : MOTORCYCLES_DATA.filter((m) => m.category === activeCategory);

  const handleHeroWhatsApp = () => {
    trackEvent('click_whatsapp', {
      cta_position: 'hero_primary',
      page_location: '/',
    });
  };

  const handleCategoryFilter = (catName: string) => {
    setActiveCategory(catName);
    trackEvent('select_category_filter', {
      motorcycle_category: catName,
      page_location: '/',
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900">
      <SEO
        title="GM Motos Nanuque MG | Loja Multimarcas, Motos Yamaha 0km, Seminovas e Oficina"
        description="A GM Motos é a sua referência em motocicletas Yamaha 0km, seminovas revisadas com garantia e oficina mecânica especializada em Nanuque – MG. Consulte condições no WhatsApp."
        type="website"
      />

      {/* ========================================================================= */}
      {/* 1. SEÇÃO 01 — HERO BANNER DE ALTO IMPACTO */}
      {/* ========================================================================= */}
      <section className="relative flex items-start overflow-hidden bg-slate-950 text-white">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=2000&q=85"
            alt="Motocicletas Yamaha 0km e Seminovas na GM Motos em Nanuque - MG e Região"
            className="w-full h-full object-cover object-center opacity-40 brightness-75 contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent" />
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[140px] pointer-events-none" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-16 lg:pb-24 w-full">
          <div className="max-w-3xl space-y-6">
            {/* Top Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-600/30 border border-blue-400/40 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-200">
                Nanuque – Minas Gerais & Região
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.05]">
              Sua próxima Yamaha está na <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-300 to-white">GM Motos</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-200 font-normal leading-relaxed max-w-2xl">
              Motos Yamaha 0 km, seminovas selecionadas com garantia e oficina mecânica especializada em Nanuque – MG.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <Link
                to="/motos"
                id="hero-see-motos-btn"
                className="flex items-center justify-center gap-2.5 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <span>Ver motos Yamaha</span>
                <ChevronRight className="w-4 h-4" />
              </Link>

              <a
                href={getWhatsAppLink('Olá! Vim pelo site da GM Motos e gostaria de falar com um vendedor sobre as motocicletas Yamaha.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleHeroWhatsApp}
                id="hero-whatsapp-btn"
                className="flex items-center justify-center gap-2.5 px-8 py-4 bg-green-600 hover:bg-green-500 text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Falar com um vendedor</span>
              </a>
            </div>

            {/* Quick trust metrics */}
            <div className="pt-8 grid grid-cols-3 gap-4 border-t border-white/20 text-xs sm:text-sm text-slate-200">
              <div className="space-y-1">
                <span className="block text-xl sm:text-3xl font-black text-white">19</span>
                <span className="text-slate-300 text-xs font-medium">Modelos Yamaha 0km</span>
              </div>
              <div className="space-y-1">
                <span className="block text-xl sm:text-3xl font-black text-white">100%</span>
                <span className="text-slate-300 text-xs font-medium">Revisadas & Procedência</span>
              </div>
              <div className="space-y-1">
                <span className="block text-xl sm:text-3xl font-black text-white">Yamalube</span>
                <span className="text-slate-300 text-xs font-medium">Peças & Oficina Própria</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. ATALHOS PRINCIPAIS (3 Grandes Cards em Tema Claro) */}
      {/* ========================================================================= */}
      <section className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Yamaha 0km */}
          <div className="group bg-white border border-slate-200 hover:border-blue-500 rounded-2xl p-7 shadow-lg flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
                <Flame className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">
                Yamaha 0km
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Conheça os modelos Yamaha disponíveis e encontre a moto ideal para você.
              </p>
            </div>
            <div className="pt-6">
              <Link
                to="/motos"
                id="shortcut-card-0km"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 group-hover:text-blue-700 group-hover:gap-3 transition-all"
              >
                <span>Conhecer modelos</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Card 2: Seminovas */}
          <div className="group bg-white border border-slate-200 hover:border-blue-500 rounded-2xl p-7 shadow-lg flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">
                Seminovas
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Motos selecionadas para quem procura qualidade e procedência.
              </p>
            </div>
            <div className="pt-6">
              <Link
                to="/seminovas"
                id="shortcut-card-seminovas"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 group-hover:text-blue-700 group-hover:gap-3 transition-all"
              >
                <span>Ver seminovas</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Card 3: Oficina */}
          <div className="group bg-white border border-slate-200 hover:border-green-500 rounded-2xl p-7 shadow-lg flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 border border-green-200 flex items-center justify-center">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 group-hover:text-green-600 transition-colors uppercase tracking-tight">
                Oficina
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Manutenção e cuidado para manter sua motocicleta sempre pronta para rodar.
              </p>
            </div>
            <div className="pt-6">
              <Link
                to="/oficina"
                id="shortcut-card-oficina"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-green-600 group-hover:text-green-700 group-hover:gap-3 transition-all"
              >
                <span>Agendar atendimento</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. DESTAQUE ESPECIAL: PROGRAMA MOVE BRASIL YAMAHA */}
      {/* ========================================================================= */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <MoveBrasilSection />
      </section>

      {/* ========================================================================= */}
      {/* 4. ENCONTRE SUA YAMAHA (Catálogo com Filtros de Categoria) */}
      {/* ========================================================================= */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 w-full space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5" />
              Catálogo Oficial Yamaha Motor
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
              Encontre a Yamaha ideal para você
            </h2>
            <p className="text-sm text-slate-600 max-w-xl">
              Selecione uma categoria e conheça todos os 19 modelos oficiais comercializados pela GM Motos em Nanuque.
            </p>
          </div>

          <Link
            to="/motos"
            className="relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-black uppercase tracking-wider rounded-2xl shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105 active:scale-95 whitespace-nowrap group animate-pulse"
          >
            <span>Ver todos os 19 modelos</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
          </Link>
        </div>

        {/* Categories Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            type="button"
            onClick={() => handleCategoryFilter('Mais Vendidas')}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
              activeCategory === 'Mais Vendidas'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-700 hover:text-blue-600 border border-slate-200'
            }`}
          >
            🔥 Mais Vendidas (4)
          </button>
          <button
            type="button"
            onClick={() => handleCategoryFilter('Todas')}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
              activeCategory === 'Todas'
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-slate-700 hover:text-blue-600 border border-slate-200'
            }`}
          >
            Todas ({MOTORCYCLES_DATA.length})
          </button>
          {MOTORCYCLE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryFilter(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-slate-700 hover:text-blue-600 border border-slate-200'
              }`}
            >
              {cat.label} ({cat.count})
            </button>
          ))}
        </div>

        {/* Motorcycles Grid (19 Individual Models) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMotos.map((moto) => (
            <MotorcycleCard key={moto.slug} motorcycle={moto} />
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. FINANCIAMENTO & SIMULAÇÃO PERSONALIZADA */}
      {/* ========================================================================= */}
      <FinancingSection defaultModelName="Lander Connected" />

      {/* ========================================================================= */}
      {/* 6. SEMINOVAS EM DESTAQUE */}
      {/* ========================================================================= */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 w-full space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em] block">
              Procedência e Rigorosa Revisão
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
              Motos Seminovas em Destaque
            </h2>
            <p className="text-sm text-slate-600 max-w-xl">
              Estoque selecionado na GM Motos em Nanuque com laudo aprovado, garantia e facilidade de pagamento.
            </p>
          </div>

          <Link
            to="/seminovas"
            className="relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-black uppercase tracking-wider rounded-2xl shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105 active:scale-95 whitespace-nowrap group animate-pulse"
          >
            <span>Ver estoque completo</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SEMINOVAS_DATA.filter((sem) => sem.status !== 'Vendida').slice(0, 3).map((sem) => (
            <SeminovaCard key={sem.id} seminova={sem} />
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. OFICINA ESPECIALIZADA & SERVIÇOS */}
      {/* ========================================================================= */}
      <section className="py-20 bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-green-700 bg-green-100 px-3 py-1 rounded-full border border-green-200">
              Oficina Mecânica & Peças em Nanuque
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
              Cuidado especializado para a sua motocicleta
            </h2>
            <p className="text-sm text-slate-600">
              Revisões periódicas, diagnóstico eletrônico, lubrificantes originais Yamalube e profissionais capacitados.
            </p>
          </div>

          {/* Service items grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WORKSHOP_SERVICES.slice(0, 6).map((service) => (
              <div
                key={service.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 hover:border-green-500 transition-all shadow-sm hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                    <Wrench className="w-5 h-5" />
                  </div>
                  {service.badge && (
                    <span className="px-2.5 py-0.5 rounded text-[9px] font-bold uppercase bg-green-100 text-green-800 border border-green-200">
                      {service.badge}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-slate-900 uppercase tracking-tight">{service.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{service.description}</p>
                <ul className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-700 font-medium">
                  {service.details.slice(0, 2).map((detail, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0" />
                      <span className="truncate">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              to="/oficina"
              className="inline-flex items-center gap-2 px-8 py-4 bg-green-600 hover:bg-green-700 text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-md transition-all"
            >
              <span>Conhecer Todos os Serviços da Oficina</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>


      {/* ========================================================================= */}
      {/* 9. LOCALIZAÇÃO EM NANUQUE COM MAPA & HORÁRIOS */}
      {/* ========================================================================= */}
      <section className="py-20 bg-slate-100 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Info Side */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em] block">
                  Ponto de Atendimento Oficial
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
                  Visite a GM Motos em Nanuque
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Estamos estrategicamente localizados no centro de Nanuque, com fácil estacionamento e showroom completo.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Endereço Completo:</span>
                  <p className="text-slate-900 font-bold">{COMPANY_DATA.address.fullFormatted}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Horário de Funcionamento:</span>
                    <p className="text-slate-800 text-xs font-semibold">{COMPANY_DATA.hours.weekdays}</p>
                    <p className="text-slate-500 text-xs">{COMPANY_DATA.hours.saturday}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Contato Telefônico / WhatsApp:</span>
                    <p className="text-slate-900 font-bold">{COMPANY_DATA.phoneDisplay}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={COMPANY_DATA.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md transition-all"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Como Chegar (Google Maps)</span>
                </a>

                <a
                  href={getWhatsAppLink('Olá! Gostaria de saber como chegar na GM Motos em Nanuque.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3.5 bg-green-600 hover:bg-green-700 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Falar no WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Map Embed Side */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-white aspect-[16/10] sm:aspect-[16/9]">
                <iframe
                  title="Mapa de Localização GM Motos Nanuque MG"
                  src={COMPANY_DATA.googleMapsEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 10. FAQ LOCAL SEO */}
      {/* ========================================================================= */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 space-y-10 w-full">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em]">
            Tire Suas Dúvidas
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Perguntas Frequentes sobre a GM Motos em Nanuque
          </h2>
          <p className="text-sm text-slate-600">
            Informações transparentes sobre aquisição de motos Yamaha, seminovas e manutenção.
          </p>
        </div>

        <div className="space-y-3">
          {HOME_FAQS.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-colors shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-bold text-sm sm:text-base text-slate-900">{faq.question}</span>
                  <ChevronRight
                    className={`w-5 h-5 text-blue-600 transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-90' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
