import React from 'react';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { COMPANY_DATA } from '../data/company';
import { Lock } from 'lucide-react';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <SEO
        title="Política de Privacidade e LGPD | GM Motos Nanuque MG"
        description="Conheça a política de privacidade, uso de dados e conformidade com a LGPD da GM Motos em Nanuque – MG."
        canonicalUrl={window.location.origin + '/politica-de-privacidade'}
      />

      <Breadcrumbs items={[{ label: 'Política de Privacidade' }]} />

      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 w-full flex-1 space-y-8 text-slate-700 text-sm leading-relaxed">
        <div className="space-y-2 border-b border-slate-200 pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-[0.2em] border border-blue-200">
            <Lock className="w-3.5 h-3.5" />
            Segurança da Informação
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Política de Privacidade e Proteção de Dados (LGPD)
          </h1>
          <p className="text-xs text-slate-500">Última atualização: Fevereiro de 2025</p>
        </div>

        <div className="space-y-6">
          <section className="space-y-3 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-tight">1. Introdução e Compromisso</h2>
            <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
              A <strong>GM Motos</strong>, inscrita com estabelecimento na {COMPANY_DATA.address.fullFormatted}, preza pela transparência, privacidade e proteção dos dados pessoais de seus clientes, parceiros e usuários do site, em total conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 - LGPD).
            </p>
          </section>

          <section className="space-y-3 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-tight">2. Coleta de Dados e Finalidade</h2>
            <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
              Ao utilizar nossos canais de atendimento, formulários e links diretos para o WhatsApp, você poderá fornecer voluntariamente dados como nome, número de telefone e informações sobre motocicletas de interesse. Esses dados são utilizados exclusivamente para:
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-slate-600 text-xs sm:text-sm pl-2">
              <li>Responder a solicitações comerciais de orçamentos e simulações de financiamento;</li>
              <li>Agendar atendimentos e serviços técnicos na oficina mecânica;</li>
              <li>Apresentar condições especiais de programas como o Move Brasil Yamaha;</li>
              <li>Prestar esclarecimentos sobre disponibilidade de estoque e peças genuínas.</li>
            </ul>
          </section>

          <section className="space-y-3 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-tight">3. Cookies e Tecnologias de Métricas</h2>
            <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
              Nosso site pode utilizar cookies essenciais e ferramentas de análise de tráfego com a finalidade de mensurar visitas anônimas e aprimorar a experiência de navegação do usuário.
            </p>
          </section>

          <section className="space-y-3 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-tight">4. Não Compartilhamento com Terceiros</h2>
            <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
              A GM Motos não comercializa, aluga ou compartilha seus dados pessoais com terceiros para fins de marketing sem sua expressa autorização.
            </p>
          </section>

          <section className="space-y-3 bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
            <h2 className="text-base font-bold text-slate-900 uppercase tracking-tight">5. Seus Direitos e Contato do Encarregado</h2>
            <p className="text-slate-600 leading-relaxed text-xs sm:text-sm">
              Você tem o direito de solicitar a confirmação da existência de tratamento, acesso, correção ou eliminação dos seus dados pessoais a qualquer momento através do atendimento por telefone/WhatsApp: <strong>{COMPANY_DATA.phoneDisplay}</strong> ou presencialmente em nossa loja.
            </p>
          </section>
        </div>
      </section>
    </div>
  );
};
