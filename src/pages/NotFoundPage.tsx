import React from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { Flame, Home, ChevronRight, MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '../data/company';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] bg-slate-50 text-slate-900 flex items-center justify-center p-6">
      <SEO
        title="Página Não Encontrada (404) | GM Motos Nanuque MG"
        description="A página que você procura não foi encontrada no site da GM Motos Nanuque."
      />

      <div className="max-w-md w-full text-center space-y-6 bg-white border border-slate-200 rounded-3xl p-8 shadow-xl">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center mx-auto">
          <Flame className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-4xl font-black text-blue-600 font-mono">404</span>
          <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-tight">Página Não Encontrada</h1>
          <p className="text-xs text-slate-600 leading-relaxed">
            A rota que você tentou acessar não existe ou foi atualizada em nosso novo catálogo.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <Link
            to="/"
            className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md transition-all"
          >
            <Home className="w-4 h-4" />
            <span>Voltar para a Página Inicial</span>
          </Link>

          <Link
            to="/motos"
            className="w-full flex items-center justify-center gap-2 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider rounded-full border border-slate-300 transition-all"
          >
            <span>Ver Catálogo Yamaha 0km</span>
            <ChevronRight className="w-4 h-4" />
          </Link>

          <a
            href={getWhatsAppLink('Olá! Estava navegando no site da GM Motos e gostaria de uma informação.')}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-3 bg-green-50 text-green-700 hover:bg-green-100 text-xs font-bold uppercase tracking-wider rounded-full border border-green-300 transition-all"
          >
            <MessageCircle className="w-4 h-4 text-green-600" />
            <span>Falar com a GM Motos no WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
