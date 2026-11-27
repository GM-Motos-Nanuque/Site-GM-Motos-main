import React from 'react';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { COMPANY_DATA, getWhatsAppLink } from '../data/company';
import {
  ShieldCheck,
  Flame,
  Award,
  Users,
  Wrench,
  MessageCircle,
} from 'lucide-react';
import { trackEvent } from '../utils/analytics';

export const AboutPage: React.FC = () => {
  const handleWhatsApp = () => {
    trackEvent('click_whatsapp', {
      cta_position: 'about_page',
      page_location: '/sobre',
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <SEO
        title="Sobre a GM Motos Nanuque MG | Loja Multimarcas de Motos 0km, Seminovas e Oficina"
        description="Conheça a história e estrutura da GM Motos em Nanuque – MG. Venda de motos Yamaha 0km, seminovas revisadas, oficina completa e peças originais."
        canonicalUrl={window.location.origin + '/sobre'}
      />

      <Breadcrumbs items={[{ label: 'Sobre a GM Motos' }]} />

      {/* Hero Header */}
      <section className="bg-white border-b border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-[0.2em] border border-blue-200">
            <Flame className="w-3.5 h-3.5" />
            Nossa História & Propósito
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Sobre a GM Motos em Nanuque – MG
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Uma trajetória construída com paixão pelo universo das duas rodas, compromisso com a qualidade Yamaha e respeito absoluto a cada motociclista de Nanuque e região.
          </p>
        </div>
      </section>

      {/* Main Content & Story */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 w-full space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em]">
                Autoridade Local
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900">
                A casa dos apaixonados por Yamaha no Vale do Mucuri
              </h2>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Localizada no coração de Nanuque – MG, na Avenida Geraldo Romano, 268, a GM Motos nasceu com o propósito de oferecer uma experiência completa e transparente para quem busca sua primeira motocicleta, um upgrade na cilindrada ou a manutenção de confiança.
            </p>

            <p className="text-sm text-slate-600 leading-relaxed">
              Com uma equipe treinada e apaixonada pelo que faz, unimos o padrão de engenharia da Yamaha Motor do Brasil ao atendimento acolhedor e humanizado que nossa região merece.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1.5">
                <ShieldCheck className="w-5 h-5 text-blue-600" />
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-tight">Transparência Total</h4>
                <p className="text-xs text-slate-600">Negociações claras, sem letras miúdas ou custos ocultos.</p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1.5">
                <Wrench className="w-5 h-5 text-emerald-600" />
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-tight">Oficina Própria</h4>
                <p className="text-xs text-slate-600">Técnicos capacitados e ferramental específico para sua moto.</p>
              </div>
            </div>
          </div>

          <div className="rounded-[20px] overflow-hidden border border-slate-200 shadow-xl bg-white">
            <img
              src="/images/gm-motos-em-nanuque.webp"
              alt="GM Motos Yamaha em Nanuque-MG e região"
              className="w-full h-auto object-contain rounded-[20px] block"
            />
          </div>
        </div>

        {/* Pillars / Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-slate-900 uppercase tracking-tight flex items-center gap-2">
              <Award className="w-5 h-5 text-blue-600" />
              Missão
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Proporcionar liberdade e mobilidade com segurança, entregando motocicletas Yamaha de excelência e serviços mecânicos de alto nível para Nanuque e região.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-slate-900 uppercase tracking-tight flex items-center gap-2">
              <Users className="w-5 h-5 text-cyan-600" />
              Visão
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Ser reconhecida como a loja e oficina de motocicletas mais confiável, recomendada e inovadora do Vale do Mucuri.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-slate-900 uppercase tracking-tight flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              Valores
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Integridade, respeito ao cliente, paixão pelo motociclismo, valorização da segurança no trânsito e compromisso com o desenvolvimento local de Nanuque.
            </p>
          </div>
        </div>

        {/* Location & CTA */}
        <div className="p-8 rounded-2xl bg-slate-900 text-white border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white uppercase tracking-tight">Venha tomar um café conosco na GM Motos!</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Estamos na {COMPANY_DATA.address.fullFormatted}. Atendimento de segunda a sábado.
            </p>
          </div>

          <a
            href={getWhatsAppLink('Olá! Gostaria de saber mais sobre a GM Motos em Nanuque.')}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsApp}
            className="flex items-center gap-2 px-6 py-3.5 bg-green-600 hover:bg-green-500 text-white font-bold text-xs uppercase tracking-widest rounded-full shadow-lg transition-all whitespace-nowrap"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            <span>Falar com Nossa Equipe</span>
          </a>
        </div>
      </section>
    </div>
  );
};
