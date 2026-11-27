import React from 'react';
import { ExternalLink, MessageCircle, CheckCircle2, Flame, Sparkles, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react';
import { getWhatsAppLink } from '../../data/company';
import { trackEvent } from '../../utils/analytics';

export const MoveBrasilSection: React.FC = () => {
  const handleMoveBrasilWhatsApp = () => {
    trackEvent('click_whatsapp', {
      cta_position: 'move_brasil_banner',
      page_location: 'homepage',
    });
  };

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-900 via-blue-950 to-slate-900 text-white p-8 sm:p-12 border border-blue-800/50 shadow-xl">
      {/* Decorative background glow */}
      <div className="absolute -right-20 -top-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-red-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Information & Program Pitch */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600 text-white text-[11px] font-black uppercase tracking-wider shadow-md">
              <Flame className="w-3.5 h-3.5" />
              Programa Move Brasil
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-blue-200 border border-white/20 text-[11px] font-bold uppercase tracking-wider backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
              Mobilidade Para Todos
            </span>
          </div>

          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              Move Brasil Yamaha: <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-red-400">
                Sua Moto 0km ao Seu Alcance
              </span>
            </h2>
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-2xl">
              Criado pelo Governo Federal e aderido pela Yamaha Motor do Brasil para impulsionar quem trabalha, produz e busca liberdade de locomoção. O <strong>Move Brasil</strong> oferece condições facilitadas de crédito, aprovação descomplicada para autônomos e parcelas que cabem no seu orçamento na GM Motos em Nanuque – MG.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Aprovação Descomplicada</h4>
                <p className="text-[11px] text-blue-100/80">Ideal para autônomos, entregadores e trabalhadores informais.</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md">
              <TrendingUp className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Parcelas Reduzidas</h4>
                <p className="text-[11px] text-blue-100/80">Taxas especiais subsidiadas pelo Banco Yamaha Motor.</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md">
              <ShieldCheck className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">3 Anos de Garantia</h4>
                <p className="text-[11px] text-blue-100/80">Tranquilidade e confiabilidade da engenharia japonesa.</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md">
              <Sparkles className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Sua Usada como Entrada</h4>
                <p className="text-[11px] text-blue-100/80">Avaliamos sua moto seminova na hora na GM Motos.</p>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4">
            <a
              href={getWhatsAppLink('Olá! Gostaria de simular as condições do programa Move Brasil Yamaha na GM Motos Nanuque.')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleMoveBrasilWhatsApp}
              className="flex items-center justify-center gap-2.5 px-7 py-4 bg-green-500 hover:bg-green-400 text-white font-bold text-xs uppercase tracking-widest rounded-full shadow-lg shadow-green-950/40 transition-all transform hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Simular Move Brasil no WhatsApp</span>
            </a>

            <a
              href="https://www.yamaha-motor.com.br/movebrasil"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-5 py-4 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-full border border-white/20 backdrop-blur-md transition-all"
            >
              <span>Conhecer o Programa no Site Oficial</span>
              <ExternalLink className="w-4 h-4 text-blue-300" />
            </a>
          </div>
        </div>

        {/* Right Column: Visual Card with models and article shortcut */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white/10 border border-white/20 rounded-2xl p-6 backdrop-blur-xl space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div>
                <span className="text-[10px] font-bold text-blue-300 uppercase tracking-widest block">
                  Modelos Participantes
                </span>
                <h3 className="text-xl font-black text-white">Linha Yamaha Move Brasil</h3>
              </div>
              <span className="px-2.5 py-1 rounded bg-blue-500/30 text-blue-200 text-xs font-bold">
                0 km
              </span>
            </div>

            <div className="space-y-2.5 text-xs text-blue-100">
              <div className="p-3 rounded-xl bg-black/20 flex items-center justify-between">
                <div>
                  <p className="font-bold text-white text-sm">Factor 150 UBS / 125i</p>
                  <p className="text-[11px] text-gray-300">A mais econômica para o dia a dia</p>
                </div>
                <span className="text-emerald-400 font-bold text-xs">A partir de R$ 16.590</span>
              </div>

              <div className="p-3 rounded-xl bg-black/20 flex items-center justify-between">
                <div>
                  <p className="font-bold text-white text-sm">Fazer FZ15 ABS</p>
                  <p className="text-[11px] text-gray-300">Freio ABS e visual esportivo full LED</p>
                </div>
                <span className="text-emerald-400 font-bold text-xs">Consulte Parcelas</span>
              </div>

              <div className="p-3 rounded-xl bg-black/20 flex items-center justify-between">
                <div>
                  <p className="font-bold text-white text-sm">Crosser 150 ABS (S / Z)</p>
                  <p className="text-[11px] text-gray-300">Alta durabilidade no asfalto e na terra</p>
                </div>
                <span className="text-emerald-400 font-bold text-xs">Sob Consulta</span>
              </div>
            </div>

            <div className="pt-2 border-t border-white/15">
              <a
                href={getWhatsAppLink('Olá! Vim pelo site da GM Motos e gostaria de tirar dúvidas e simular o programa Move Brasil Yamaha.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleMoveBrasilWhatsApp}
                className="flex items-center justify-between p-3 rounded-xl bg-green-600/90 hover:bg-green-600 border border-green-400/40 transition-all text-xs font-bold text-white shadow-md"
              >
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4 fill-current text-white" />
                  <span>Simular Move Brasil com um Consultor</span>
                </div>
                <ArrowRight className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
