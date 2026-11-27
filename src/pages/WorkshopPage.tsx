import React, { useState } from 'react';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { WORKSHOP_SERVICES, WORKSHOP_FAQS } from '../data/workshop';
import { getWhatsAppLink } from '../data/company';
import {
  Wrench,
  Droplet,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
  Package,
  ChevronDown,
} from 'lucide-react';
import { trackEvent } from '../utils/analytics';

export const WorkshopPage: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleWorkshopCTA = (action: string) => {
    trackEvent('workshop_click', {
      service_name: action,
      page_location: '/oficina',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <SEO
        title="Oficina de Motos em Nanuque MG | Peças Genuínas Yamaha e Manutenção GM Motos"
        description="Oficina especializada em motocicletas Yamaha em Nanuque – MG. Revisões periódicas, scanner eletrônico, troca de óleo Yamalube e peças genuínas. Agende pelo WhatsApp."
        canonicalUrl={window.location.origin + '/oficina'}
      />

      <Breadcrumbs items={[{ label: 'Oficina & Peças' }]} />

      {/* Header Banner */}
      <section className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 text-green-700 text-[10px] font-bold uppercase tracking-[0.2em] border border-green-200">
            <Wrench className="w-3.5 h-3.5" />
            Centro Técnico Especializado
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Oficina de Motos em Nanuque – MG
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Manutenção preventiva, diagnóstico de injeção eletrônica, revisões periódicas de garantia e peças genuínas Yamaha para manter sua moto com máxima performance e segurança.
          </p>

          {/* Quick CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4">
            <a
              href={getWhatsAppLink('Olá! Vim pelo site da GM Motos e gostaria de agendar um atendimento na oficina.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleWorkshopCTA('agendamento_principal')}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold text-xs uppercase tracking-widest rounded-full shadow-md transition-all"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Agendar Serviço pelo WhatsApp</span>
            </a>

            <a
              href={getWhatsAppLink('Olá! Gostaria de consultar a disponibilidade de peças na oficina da GM Motos.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleWorkshopCTA('consulta_pecas')}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider rounded-full border border-slate-300 transition-all"
            >
              <Package className="w-5 h-5 text-blue-600" />
              <span>Consultar Peças Originais</span>
            </a>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 w-full space-y-10">
        <div className="space-y-2 border-b border-slate-200 pb-4">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em]">
            Nossos Serviços
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900">
            Soluções completas para sua motocicleta
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WORKSHOP_SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-white border border-slate-200 hover:border-green-500 rounded-2xl p-6 space-y-4 flex flex-col justify-between transition-all shadow-sm hover:shadow-md"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center border border-green-200">
                    <Wrench className="w-6 h-6" />
                  </div>
                  {service.badge && (
                    <span className="px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider bg-green-100 text-green-800 border border-green-200">
                      {service.badge}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-slate-900 uppercase tracking-tight">{service.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{service.description}</p>

                <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-700">
                  {service.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-600 shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <a
                  href={getWhatsAppLink(`Olá! Gostaria de agendar o serviço de ${service.title} na oficina da GM Motos.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleWorkshopCTA(service.id)}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-slate-100 hover:bg-green-600 text-slate-800 hover:text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Agendar este serviço</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Peças Genuínas & Yamalube Section */}
      <section className="py-16 bg-slate-100 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600">
                  Procedência e Longevidade
                </span>
                <h2 className="text-3xl font-black text-slate-900">
                  Peças Genuínas Yamaha e Lubrificantes Yamalube
                </h2>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                Utilizar peças originais e o óleo correto garante que o motor trabalhe dentro das tolerâncias exatas projetadas pelos engenheiros da Yamaha. Isso evita desgaste prematuro, economiza combustível e valoriza a sua moto no momento da revenda.
              </p>

              <div className="space-y-3 text-xs text-slate-700">
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-slate-200 shadow-sm">
                  <Droplet className="w-5 h-5 text-blue-600 shrink-0" />
                  <span>Óleo Yamalube 4T Mineral e Sintético de alta performance</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-slate-200 shadow-sm">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span>Kits de relação, pastilhas, filtros e velas originais</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-slate-200 shadow-sm">
                  <Cpu className="w-5 h-5 text-cyan-600 shrink-0" />
                  <span>Componentes elétricos, baterias seladas e chicotes certificados</span>
                </div>
              </div>

              <a
                href={getWhatsAppLink('Olá! Gostaria de consultar a disponibilidade de peças na oficina da GM Motos.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWorkshopCTA('consulta_pecas_section')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md transition-all"
              >
                <Package className="w-4 h-4" />
                <span>Consultar Estoque de Peças</span>
              </a>
            </div>

            <a
              href={getWhatsAppLink('Olá, vim do Site e gostaria do serviço da oficina')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleWorkshopCTA('imagem_oficina')}
              className="group block rounded-[20px] overflow-hidden border border-slate-200 shadow-xl bg-white cursor-pointer transition-all duration-300 hover:shadow-2xl hover:border-green-500"
              title="Clique para falar com a oficina no WhatsApp"
            >
              <img
                src="/images/oficina-gm-motos.webp"
                alt="Oficina de motos em Nanuque-MG yamaha"
                className="w-full h-auto object-contain rounded-[20px] block group-hover:scale-[1.02] transition-transform duration-500"
                loading="lazy"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Workshop FAQs */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 w-full space-y-8">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em]">
            Dúvidas Frequentes
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            Perguntas sobre a Oficina GM Motos
          </h2>
        </div>

        <div className="space-y-3">
          {WORKSHOP_FAQS.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base hover:bg-slate-50 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-blue-600 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 border-t border-slate-100">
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
