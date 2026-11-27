import React, { useState } from 'react';
import { MessageCircle, Calculator, CheckCircle2, Shield, ArrowRight } from 'lucide-react';
import { getWhatsAppLink } from '../../data/company';
import { trackEvent } from '../../utils/analytics';

interface FinancingSectionProps {
  defaultModelName?: string;
}

export const FinancingSection: React.FC<FinancingSectionProps> = ({ defaultModelName = 'Lander Connected' }) => {
  const [selectedModel, setSelectedModel] = useState(defaultModelName);
  const [hasTradeIn, setHasTradeIn] = useState('nao');

  const customMessage = `Olá! Vim pelo site da GM Motos e gostaria de fazer uma simulação de financiamento para uma Yamaha ${selectedModel}${hasTradeIn === 'sim' ? ' com moto na troca' : ''}.`;

  const handleSimulate = () => {
    trackEvent('financing_click', {
      motorcycle_name: selectedModel,
      cta_position: 'financing_section',
    });
    window.open(getWhatsAppLink(customMessage), '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="relative overflow-hidden py-16 bg-slate-100 border-y border-slate-200">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-100/60 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Explanatory Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[10px] font-bold uppercase tracking-[0.2em]">
              <Calculator className="w-3.5 h-3.5" />
              Facilidade & Transparência
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              Quer sair de <span className="text-blue-600">Yamaha 0 km</span> hoje mesmo?
            </h2>

            <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
              Na GM Motos em Nanuque, facilitamos a conquista da sua nova moto com planos de financiamento customizados, aprovação ágil e condições pensadas para a sua realidade.
            </p>

            {/* Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Entrada + Parcelas</h4>
                  <p className="text-xs text-slate-600">Flexibilidade para ajustar prazos e valores de parcela.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Avaliação da Sua Usada</h4>
                  <p className="text-xs text-slate-600">Recebemos sua moto seminova como parte da entrada.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Atendimento Rápido</h4>
                  <p className="text-xs text-slate-600">Simulação direta pelo WhatsApp sem filas ou burocracia.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                <Shield className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Garantia de Fábrica</h4>
                  <p className="text-xs text-slate-600">Toda a segurança e respaldo da Yamaha Motor do Brasil.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Simulation Card */}
          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl space-y-5">
              <div className="space-y-1">
                <h3 className="text-xl font-black text-slate-900 flex items-center gap-2 uppercase tracking-tight">
                  <Calculator className="w-5 h-5 text-blue-600" />
                  Simulação Personalizada
                </h3>
                <p className="text-xs text-slate-500">
                  Preencha para receber uma proposta exclusiva da nossa equipe em Nanuque:
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1.5 uppercase tracking-[0.15em]">
                    Modelo de Interesse:
                  </label>
                  <input
                    type="text"
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    placeholder="Ex: Lander Connected, FZ25, MT-03..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 mb-1.5 uppercase tracking-[0.15em]">
                    Possui moto para dar na troca?
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setHasTradeIn('nao')}
                      className={`py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                        hasTradeIn === 'nao'
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200'
                      }`}
                    >
                      Não
                    </button>
                    <button
                      type="button"
                      onClick={() => setHasTradeIn('sim')}
                      className={`py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                        hasTradeIn === 'sim'
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200'
                      }`}
                    >
                      Sim, moto seminova
                    </button>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600">
                  <span className="text-slate-400 block mb-0.5 text-[10px] uppercase font-bold tracking-wider">Mensagem gerada:</span>
                  <p className="font-mono text-slate-800 text-[11px]">"{customMessage}"</p>
                </div>

                <button
                  type="button"
                  onClick={handleSimulate}
                  id="financing-submit-btn"
                  className="w-full flex items-center justify-center gap-2.5 py-4 bg-green-600 hover:bg-green-700 text-white font-bold text-xs uppercase tracking-widest rounded-full shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Simular pelo WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
