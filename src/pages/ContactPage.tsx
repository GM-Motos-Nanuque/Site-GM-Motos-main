import React, { useState } from 'react';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { COMPANY_DATA, getWhatsAppLink } from '../data/company';
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Navigation,
  Send,
} from 'lucide-react';
import { trackEvent } from '../utils/analytics';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [interest, setInterest] = useState('Yamaha 0km');
  const [customMsg, setCustomMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullMsg = `Olá! Meu nome é ${name || 'Cliente'}. Vim pelo site da GM Motos e tenho interesse em: ${interest}. ${customMsg ? `Observação: ${customMsg}` : ''}`;

    trackEvent('click_whatsapp', {
      cta_position: 'contact_form',
      page_location: '/contato',
    });

    window.open(getWhatsAppLink(fullMsg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <SEO
        title="Contato e Localização GM Motos Nanuque MG | Endereço, WhatsApp e Horários"
        description="Fale com a GM Motos em Nanuque – MG. Localizada na Av. Geraldo Romano, 268, Centro. Telefone e WhatsApp: (33) 9926-8692. Loja de Motos e Oficina Especializada."
        canonicalUrl={window.location.origin + '/contato'}
      />

      <Breadcrumbs items={[{ label: 'Contato & Localização' }]} />

      {/* Hero */}
      <section className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-[0.2em] border border-blue-200">
            <MapPin className="w-3.5 h-3.5" />
            Nanuque – Minas Gerais
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Contato e Localização da GM Motos
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Estamos à disposição para atendê-lo com rapidez e cordialidade. Envie uma mensagem pelo WhatsApp, ligue ou visite nossa loja em Nanuque.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 w-full space-y-12 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Contact Info & Form */}
          <div className="lg:col-span-6 space-y-8">
            {/* Info Cards */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 uppercase tracking-tight">Canais de Atendimento</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1.5">
                  <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider">
                    <MapPin className="w-4 h-4" />
                    <span>Endereço</span>
                  </div>
                  <p className="text-slate-800 font-medium">{COMPANY_DATA.address.fullFormatted}</p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1.5">
                  <div className="flex items-center gap-2 text-green-600 font-bold text-xs uppercase tracking-wider">
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp / Telefone</span>
                  </div>
                  <p className="text-slate-900 font-bold text-base font-mono">{COMPANY_DATA.phoneDisplay}</p>
                  <p className="text-[10px] text-slate-500">Atendimento rápido em horário comercial</p>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-1.5">
                  <div className="flex items-center gap-2 text-cyan-600 font-bold text-xs uppercase tracking-wider">
                    <Clock className="w-4 h-4" />
                    <span>Horário de Funcionamento</span>
                  </div>
                  <p className="text-slate-800">{COMPANY_DATA.hours.weekdays}</p>
                  <p className="text-slate-500">{COMPANY_DATA.hours.saturday}</p>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Form */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-base font-bold text-slate-900 uppercase tracking-tight flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-emerald-600" />
                Mensagem Rápida para o WhatsApp
              </h3>

              <form onSubmit={handleSubmit} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label className="block text-slate-600 text-xs font-semibold mb-1">Seu Nome:</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: João da Silva"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 text-xs font-semibold mb-1">Assunto / Interesse:</label>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                  >
                    <option value="Yamaha 0km">Comprar Moto Yamaha 0km</option>
                    <option value="Seminova">Motos Seminovas com Garantia</option>
                    <option value="Oficina / Revisão">Agendamento de Oficina / Revisão</option>
                    <option value="Peças e Acessórios">Peças Originais Yamalube</option>
                    <option value="Financiamento">Simulação de Financiamento</option>
                    <option value="Move Brasil">Programa Move Brasil Yamaha</option>
                    <option value="Avaliação de Usada">Avaliação da Minha Moto na Troca</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 text-xs font-semibold mb-1">Mensagem (opcional):</label>
                  <textarea
                    rows={3}
                    value={customMsg}
                    onChange={(e) => setCustomMsg(e.target.value)}
                    placeholder="Conte mais sobre o que precisa..."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold text-xs uppercase tracking-widest rounded-full shadow-md transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar Mensagem no WhatsApp</span>
                </button>
              </form>
            </div>
          </div>

          {/* Right: Google Maps & Directions */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900 uppercase tracking-tight">Localização no Mapa</h2>
              <p className="text-xs text-slate-600">
                Ponto de referência: Centro de Nanuque, próximo às principais vias de acesso.
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-white aspect-[4/3]">
              <iframe
                title="Google Maps GM Motos Nanuque"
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

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={COMPANY_DATA.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md transition-all"
              >
                <Navigation className="w-4 h-4" />
                <span>Abrir no Google Maps (Traçar Rota)</span>
              </a>

              <a
                href={`tel:${COMPANY_DATA.phoneRaw}`}
                className="flex items-center gap-2 px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider rounded-full border border-slate-300 transition-all"
              >
                <Phone className="w-4 h-4 text-emerald-600" />
                <span>Ligar Agora</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
