import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { getSeminovaBySlug } from '../data/seminovas';
import { getWhatsAppLink } from '../data/company';
import {
  CheckCircle2,
  MessageCircle,
  Maximize2,
  X,
  FileCheck,
} from 'lucide-react';
import { trackEvent } from '../utils/analytics';

export const SeminovaDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const seminova = slug ? getSeminovaBySlug(slug) : undefined;
  const [selectedImage, setSelectedImage] = useState<string>(seminova?.mainImage || '');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  React.useEffect(() => {
    if (seminova) {
      setSelectedImage(seminova.mainImage);
    }
  }, [seminova?.slug]);

  if (!seminova) {
    return <Navigate to="/seminovas" replace />;
  }

  const handleWhatsApp = () => {
    trackEvent('click_whatsapp', {
      seminova_model: seminova.model,
      cta_position: 'seminova_detail_primary',
      page_location: `/seminovas/${seminova.slug}`,
    });
  };

  const vehicleSchema = {
    '@context': 'https://schema.org',
    '@type': ['Product', 'Vehicle'],
    name: `${seminova.brand} ${seminova.model} ${seminova.year}`,
    image: seminova.galleryImages.map((img) =>
      img.startsWith('http') ? img : `${window.location.origin}${img.startsWith('/') ? '' : '/'}${img}`
    ),
    description: seminova.description,
    brand: {
      '@type': 'Brand',
      name: seminova.brand,
    },
    model: seminova.model,
    vehicleModelDate: String(seminova.year),
    color: seminova.color,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'BRL',
      price: seminova.price > 0 ? seminova.price : undefined,
      availability:
        seminova.status === 'Disponível' ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut',
      seller: {
        '@type': 'MotorcycleDealer',
        name: 'GM Motos',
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
        name: 'Motos Seminovas',
        item: `${window.location.origin}/seminovas`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: `${seminova.brand} ${seminova.model} (${seminova.year})`,
        item: window.location.href,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <SEO
        title={`${seminova.brand} ${seminova.model} ${seminova.year} Seminovas em Nanuque MG | GM Motos`}
        description={`Confira os detalhes da ${seminova.brand} ${seminova.model} ${seminova.year}/${seminova.modelYear} na GM Motos em Nanuque – MG. Garantia e procedência.`}
        canonicalUrl={window.location.href}
        ogImage={seminova.mainImage}
        type="product"
        schema={[vehicleSchema, breadcrumbsSchema]}
      />

      <Breadcrumbs
        items={[
          { label: 'Motos Seminovas', url: '/seminovas' },
          { label: `${seminova.brand} ${seminova.model} (${seminova.year})` },
        ]}
      />

      {/* Main Section */}
      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 w-full flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-md group">
              <img
                src={selectedImage || seminova.mainImage}
                alt={`Moto seminova ${seminova.brand} ${seminova.model} ${seminova.year} revisada com procedência e garantia na GM Motos em Nanuque - MG e Região`}
                className="w-full h-full object-cover cursor-pointer group-hover:scale-105 transition-transform duration-500"
                onClick={() => setLightboxOpen(true)}
              />
              <div className="absolute top-4 left-4">
                <span className={`px-4 py-1.5 text-xs sm:text-sm font-black uppercase tracking-wider rounded-lg shadow-md ${
                  seminova.status === 'Disponível' ? 'bg-emerald-600 text-white' :
                  seminova.status === 'Reservada' ? 'bg-amber-600 text-white' :
                  'bg-red-600 text-white'
                }`}>
                  {seminova.status}
                </span>
              </div>
              <button
                onClick={() => setLightboxOpen(true)}
                className="absolute bottom-4 right-4 p-2.5 rounded-xl bg-white/90 text-slate-800 border border-slate-200 shadow-md"
                aria-label="Ampliar"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex items-center gap-3 overflow-x-auto">
              {seminova.galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImage(img)}
                  className={`w-24 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    selectedImage === img ? 'border-blue-600' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Foto ${idx + 1} da moto seminova ${seminova.brand} ${seminova.model} na GM Motos em Nanuque - MG e Região`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Checklist */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 uppercase tracking-tight flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-emerald-600" />
                Procedência & Revisão GM Motos
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Documentação 100% regularizada</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Motor e câmbio testados</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Pneus e freios inspecionados</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Garantia de procedência GM Motos</span>
                </div>
              </div>
            </div>
          </div>

          {/* Details & Action */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em]">
                {seminova.brand} • Seminova em Nanuque
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-slate-900">{seminova.model}</h1>
              <div className="pt-2">
                <span className="text-3xl sm:text-4xl font-black font-mono text-blue-600">
                  {seminova.formattedPrice}
                </span>
              </div>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-white border border-slate-200 text-xs shadow-sm">
              <div className="space-y-1">
                <span className="text-slate-500 uppercase font-bold text-[10px] tracking-wider">Ano / Modelo:</span>
                <p className="font-bold text-slate-900 text-sm font-mono">{seminova.year}/{seminova.modelYear}</p>
              </div>
              <div className="space-y-1">
                <span className="text-slate-500 uppercase font-bold text-[10px] tracking-wider">Cor:</span>
                <p className="font-bold text-slate-900 text-sm">{seminova.color}</p>
              </div>
              <div className="space-y-1">
                <span className="text-slate-500 uppercase font-bold text-[10px] tracking-wider">Cilindrada:</span>
                <p className="font-bold text-slate-900 text-sm font-mono">{seminova.cylinderCapacity}cc</p>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">Sobre este veículo:</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{seminova.description}</p>
            </div>

            {/* Features */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">Itens e Acessórios:</h3>
              <div className="flex flex-wrap gap-2">
                {seminova.features.map((feat, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-xl bg-white border border-slate-200 text-xs text-slate-700 font-medium"
                  >
                    {feat}
                  </span>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="pt-4 space-y-3">
              {seminova.status === 'Vendida' ? (
                <div className="space-y-3">
                  <div className="w-full py-3 px-4 bg-red-50 border border-red-200 text-red-700 text-center font-bold text-xs uppercase tracking-wider rounded-xl">
                    Esta motocicleta já foi vendida!
                  </div>
                  <a
                    href={getWhatsAppLink(`Olá! Vi no site da GM Motos que a ${seminova.brand} ${seminova.model} ${seminova.year} já foi vendida. Vocês têm ou vão receber alguma seminova semelhante?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleWhatsApp}
                    className="w-full flex items-center justify-center gap-2.5 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-widest rounded-full shadow-md transition-all"
                  >
                    <MessageCircle className="w-5 h-5 fill-current" />
                    <span>Consultar Modelo Semelhante no WhatsApp</span>
                  </a>
                </div>
              ) : (
                <a
                  href={getWhatsAppLink(seminova.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsApp}
                  className="w-full flex items-center justify-center gap-2.5 py-4 bg-green-600 hover:bg-green-700 text-white font-bold text-xs uppercase tracking-widest rounded-full shadow-md transition-all"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Negociar no WhatsApp</span>
                </a>
              )}

              <p className="text-xs text-slate-500 text-center">
                Aceitamos sua moto usada como parte do pagamento.
              </p>
            </div>
          </div>
        </div>
      </section>

      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 p-3 rounded-full bg-slate-800 text-white hover:bg-slate-700"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={selectedImage || seminova.mainImage}
            alt={`Foto em alta resolução da moto seminova ${seminova.brand} ${seminova.model} - GM Motos Nanuque MG e Região`}
            className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
};
