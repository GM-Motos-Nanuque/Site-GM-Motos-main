import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import {
  MessageCircle,
  ShieldCheck,
  Zap,
  ChevronDown,
  Sparkles,
  Smartphone,
  CheckCircle2,
  Share2,
  Maximize2,
  X,
  Gauge,
  Cpu,
  Sun,
  Fuel,
  Sliders,
  Package,
  Activity,
  Key,
  Navigation,
} from 'lucide-react';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { FinancingSection } from '../components/common/FinancingSection';
import { MotorcycleCard } from '../components/cards/MotorcycleCard';
import { getMotorcycleBySlug, MOTORCYCLES_DATA } from '../data/motorcycles';
import { COMPANY_DATA, getWhatsAppLink } from '../data/company';
import { trackEvent } from '../utils/analytics';

export const MotorcycleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const motorcycle = slug ? getMotorcycleBySlug(slug) : undefined;

  const [selectedImage, setSelectedImage] = useState<string>(motorcycle?.mainImage || '');
  const [selectedColor, setSelectedColor] = useState<string>(motorcycle?.colors[0]?.name || '');
  const [openSpecIndex, setOpenSpecIndex] = useState<number | null>(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Sincronizar imagem e cor selecionada ao navegar entre motocicletas
  React.useEffect(() => {
    if (motorcycle) {
      setSelectedImage(motorcycle.mainImage);
      setSelectedColor(motorcycle.colors[0]?.name || '');
    }
  }, [motorcycle?.slug]);

  // If motorcycle not found in the official 19 list, redirect to 404
  if (!motorcycle) {
    return <Navigate to="/404" replace />;
  }

  const handleSelectImage = (img: string) => {
    setSelectedImage(img);
    const matchingColor = motorcycle.colors.find((c) => c.image === img);
    if (matchingColor) {
      setSelectedColor(matchingColor.name);
    }
  };

  const handleSelectColor = (color: typeof motorcycle.colors[0]) => {
    setSelectedColor(color.name);
    if (color.image) {
      setSelectedImage(color.image);
    }
  };

  const handleWhatsAppClick = (position: string) => {
    trackEvent('click_whatsapp', {
      motorcycle_name: motorcycle.name,
      motorcycle_category: motorcycle.category,
      cta_position: `motorcycle_detail_${position}`,
      page_location: `/motos/${motorcycle.slug}`,
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: motorcycle.seoTitle,
        text: motorcycle.seoDescription,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const getHighlightIcon = (iconName: string) => {
    switch (iconName) {
      case 'BatteryCharging':
      case 'Zap':
        return <Zap className="w-5 h-5 text-blue-600" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5 text-blue-600" />;
      case 'Sliders':
        return <Sliders className="w-5 h-5 text-purple-600" />;
      case 'Key':
        return <Key className="w-5 h-5 text-amber-600" />;
      case 'Activity':
        return <Activity className="w-5 h-5 text-emerald-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-green-600" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-cyan-600" />;
      case 'Sun':
        return <Sun className="w-5 h-5 text-amber-500" />;
      case 'Gauge':
        return <Gauge className="w-5 h-5 text-orange-600" />;
      case 'Fuel':
        return <Fuel className="w-5 h-5 text-red-600" />;
      case 'Package':
        return <Package className="w-5 h-5 text-indigo-600" />;
      case 'Navigation':
        return <Navigation className="w-5 h-5 text-teal-600" />;
      default:
        return <Sparkles className="w-5 h-5 text-blue-600" />;
    }
  };

  const relatedMotorcycles = MOTORCYCLES_DATA.filter((m) =>
    motorcycle.relatedSlugs.includes(m.slug)
  );

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: motorcycle.fullName,
    image: motorcycle.mainImage,
    description: motorcycle.description,
    brand: {
      '@type': 'Brand',
      name: 'Yamaha',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'BRL',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'MotorcycleDealer',
        name: COMPANY_DATA.name,
      },
    },
  };

  const breadcrumbsSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Início',
        item: window.location.origin,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Yamaha 0km',
        item: `${window.location.origin}/motos`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: motorcycle.category,
        item: `${window.location.origin}/motos?categoria=${motorcycle.category}`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: motorcycle.name,
        item: window.location.href,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <SEO
        title={motorcycle.seoTitle}
        description={motorcycle.seoDescription}
        canonicalUrl={window.location.href}
        ogImage={motorcycle.mainImage}
        type="product"
        schema={[productSchema, breadcrumbsSchema]}
      />

      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Yamaha 0km', url: '/motos' },
          { label: motorcycle.category, url: `/motos?categoria=${motorcycle.category}` },
          { label: motorcycle.name },
        ]}
      />

      {/* ========================================================================= */}
      {/* 1. HERO SECTION DA MOTOCICLETA */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200 pb-16 pt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Gallery & Image Preview */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 group shadow-md">
                <img
                  src={selectedImage || motorcycle.mainImage}
                  alt={
                    selectedColor
                      ? `${motorcycle.fullName} 0km na cor ${selectedColor} na GM Motos em Nanuque - MG e Região`
                      : `${motorcycle.fullName} Yamaha 0km na GM Motos em Nanuque - MG e Região`
                  }
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
                  onClick={() => setLightboxOpen(true)}
                />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md bg-blue-600 text-white shadow-sm">
                    {motorcycle.category}
                  </span>
                  {motorcycle.connected && (
                    <span className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider rounded-md bg-blue-900 text-blue-100 flex items-center gap-1 shadow-sm">
                      <Smartphone className="w-3.5 h-3.5" />
                      Y-Connect
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="absolute bottom-4 right-4 p-2.5 rounded-xl bg-white/90 hover:bg-white text-slate-800 backdrop-blur-md transition-colors shadow-md border border-slate-200"
                  aria-label="Ampliar imagem"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              {/* Thumbnails */}
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {motorcycle.galleryImages.map((img, idx) => {
                  const isSelected = selectedImage === img;
                  const matchingColor = motorcycle.colors.find((c) => c.image === img);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectImage(img)}
                      className={`relative w-24 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                        isSelected
                          ? 'border-blue-600 ring-2 ring-blue-600/30 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 opacity-75 hover:opacity-100'
                      }`}
                      title={matchingColor ? `Selecionar cor ${matchingColor.name}` : `Foto ${idx + 1}`}
                    >
                      <img
                        src={img}
                        alt={`Foto ${idx + 1} da ${motorcycle.fullName} Yamaha 0km na GM Motos em Nanuque - MG e Região`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Details, Name, Specs & Primary CTA */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em]">
                    GM Motos • Nanuque – MG
                  </span>
                  <button
                    type="button"
                    onClick={handleShare}
                    className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 transition-colors"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{copiedLink ? 'Link copiado!' : 'Compartilhar'}</span>
                  </button>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                  {motorcycle.fullName} em Nanuque – MG
                </h1>

                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {motorcycle.tagline}
                </p>
              </div>

              {/* Quick Specs highlights bar */}
              <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
                <div className="space-y-1">
                  <span className="text-slate-400 uppercase font-bold text-[10px] tracking-wider block">Cilindrada:</span>
                  <span className="font-bold text-slate-900 text-sm font-mono">{motorcycle.cylinderCapacity}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-slate-400 uppercase font-bold text-[10px] tracking-wider block">Freios:</span>
                  <span className="font-bold text-slate-900 text-sm leading-snug block break-words">{motorcycle.brakes}</span>
                </div>
                {motorcycle.power && (
                  <div className="space-y-1">
                    <span className="text-slate-400 uppercase font-bold text-[10px] tracking-wider block">Potência:</span>
                    <span className="font-bold text-slate-900 text-sm leading-snug block break-words">{motorcycle.power}</span>
                  </div>
                )}
                {motorcycle.fuelCapacity && (
                  <div className="space-y-1">
                    <span className="text-slate-400 uppercase font-bold text-[10px] tracking-wider block">Tanque:</span>
                    <span className="font-bold text-slate-900 text-sm leading-snug block break-words">{motorcycle.fuelCapacity}</span>
                  </div>
                )}
              </div>

              {/* Color Chooser */}
              {motorcycle.colors.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] block">
                    Cores Disponíveis: <span className="text-blue-600 font-bold">{selectedColor}</span>
                  </span>
                  <div className="flex items-center gap-2.5">
                    {motorcycle.colors.map((c, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleSelectColor(c)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
                          selectedColor === c.name
                            ? 'border-blue-600 bg-blue-50 text-blue-900 font-bold'
                            : 'border-slate-200 bg-white text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-slate-300 shadow-inner"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.name.split('(')[0]}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Primary Smart WhatsApp CTA Button */}
              <div className="space-y-3 pt-2">
                <a
                  href={getWhatsAppLink(motorcycle.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleWhatsAppClick('hero_primary')}
                  id={`cta-whatsapp-${motorcycle.slug}`}
                  className="w-full flex items-center justify-center gap-3 py-4 px-6 bg-green-600 hover:bg-green-700 text-white font-bold text-xs uppercase tracking-widest rounded-full shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Consultar Condições no WhatsApp</span>
                </a>

                <div className="flex items-center justify-center gap-2 text-xs text-slate-500 text-center">
                  <ShieldCheck className="w-4 h-4 text-green-600 shrink-0" />
                  <span>Atendimento oficial GM Motos Nanuque • Condições especiais de financiamento</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. BLOCO — VISÃO GERAL */}
      {/* ========================================================================= */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-2 border-b border-slate-200 pb-4">
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em]">
                Visão Geral & Proposta
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900">
                Por que escolher a {motorcycle.fullName}?
              </h2>
            </div>

            <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              {motorcycle.overview.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Ideal for box */}
            <div className="p-5 rounded-2xl bg-blue-50 border border-blue-200 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                Perfil de Utilização Recomendado:
              </span>
              <p className="text-sm text-slate-800">{motorcycle.idealFor}</p>
            </div>
          </div>

          {/* Quick Contact Card Side */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 uppercase tracking-tight">Atendimento GM Motos</h3>
              <p className="text-xs text-slate-600">
                Gostaria de ver este modelo de perto em nosso showroom em Nanuque?
              </p>
              <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
                <p>
                  <strong className="text-slate-800">Endereço:</strong> {COMPANY_DATA.address.fullFormatted}
                </p>
                <p>
                  <strong className="text-slate-800">Telefone / WhatsApp:</strong> {COMPANY_DATA.phoneDisplay}
                </p>
                <p>
                  <strong className="text-slate-800">Horário:</strong> Seg a Sex: 08h-18h | Sáb: 08h-12h
                </p>
              </div>

              <a
                href={getWhatsAppLink(motorcycle.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWhatsAppClick('sidebar_cta')}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider rounded-full shadow-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Solicitar Proposta Agora</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. BLOCO — DESTAQUES REAIS */}
      {/* ========================================================================= */}
      <section className="py-16 bg-slate-100 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em]">
              Tecnologia & Engenharia Yamaha
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900">
              Principais Destaques da {motorcycle.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {motorcycle.highlights.map((hl, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 hover:border-blue-500 rounded-2xl p-6 space-y-4 transition-all shadow-sm hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center border border-blue-200">
                    {getHighlightIcon(hl.iconName)}
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                    {hl.category}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 uppercase tracking-tight">{hl.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{hl.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. FICHA TÉCNICA COMPLETA */}
      {/* ========================================================================= */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 w-full space-y-8">
        <div className="space-y-2 border-b border-slate-200 pb-4">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em]">
            Especificações Factual Yamaha Motor do Brasil
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900">
            Ficha Técnica Oficial — {motorcycle.fullName}
          </h2>
        </div>

        {/* Specifications Groups */}
        <div className="space-y-4">
          {motorcycle.specifications.map((group, gIdx) => {
            const isOpen = openSpecIndex === gIdx;
            return (
              <div
                key={gIdx}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenSpecIndex(isOpen ? null : gIdx)}
                  className="w-full p-5 flex items-center justify-between gap-4 text-left font-bold text-slate-900 text-sm sm:text-base hover:bg-slate-50 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-600" />
                    {group.title}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                    {group.items.map((item, iIdx) => (
                      <div
                        key={iIdx}
                        className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 gap-1"
                      >
                        <span className="text-slate-600">{item.label}</span>
                        <span className="font-semibold text-slate-900 text-right sm:max-w-xs">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. FINANCIAMENTO & SIMULAÇÃO PERSONALIZADA */}
      {/* ========================================================================= */}
      <FinancingSection defaultModelName={motorcycle.name} />

      {/* ========================================================================= */}
      {/* 6. MODELOS RELACIONADOS */}
      {/* ========================================================================= */}
      {relatedMotorcycles.length > 0 && (
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 w-full space-y-8">
          <div className="space-y-2 border-b border-slate-200 pb-4">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em]">
              Explore Outras Opções
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900">
              Modelos Yamaha Semelhantes
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedMotorcycles.map((relMoto) => (
              <MotorcycleCard key={relMoto.slug} motorcycle={relMoto} />
            ))}
          </div>
        </section>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 p-3 rounded-full bg-slate-800 text-white hover:bg-slate-700"
            aria-label="Fechar"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={selectedImage || motorcycle.mainImage}
            alt={
              selectedColor
                ? `Foto em alta resolução da ${motorcycle.fullName} na cor ${selectedColor} - GM Motos Nanuque MG e Região`
                : `Foto em alta resolução da ${motorcycle.fullName} 0km - GM Motos Nanuque MG e Região`
            }
            className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
};
