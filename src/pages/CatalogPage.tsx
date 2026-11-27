import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { Breadcrumbs } from '../components/layout/Breadcrumbs';
import { MotorcycleCard } from '../components/cards/MotorcycleCard';
import { FinancingSection } from '../components/common/FinancingSection';
import { MOTORCYCLES_DATA, MOTORCYCLE_CATEGORIES } from '../data/motorcycles';
import { Sparkles, Search } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

export const CatalogPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('categoria') || 'Todas';
  const [activeCategory, setActiveCategory] = useState<string>(initialCat);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    const cat = searchParams.get('categoria') || 'Todas';
    setActiveCategory(cat);
  }, [searchParams]);

  const handleCategorySelect = (catName: string) => {
    setActiveCategory(catName);
    if (catName === 'Todas') {
      searchParams.delete('categoria');
    } else {
      searchParams.set('categoria', catName);
    }
    setSearchParams(searchParams);
    trackEvent('select_catalog_category', {
      motorcycle_category: catName,
      page_location: '/motos',
    });
  };

  const filteredMotos = MOTORCYCLES_DATA.filter((moto) => {
    const matchesCategory = activeCategory === 'Todas' || moto.category === activeCategory;
    const matchesSearch =
      moto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      moto.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      moto.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      moto.cylinderCapacity.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <SEO
        title="Catálogo Yamaha 0km em Nanuque MG | 19 Modelos Oficiais GM Motos"
        description="Confira todos os 19 modelos de motocicletas Yamaha 0km comercializados pela GM Motos em Nanuque-MG: Ciclomotor, Scooters, Street, Trail, Esportivas, MT-Series e Racing."
        canonicalUrl={window.location.origin + '/motos'}
      />

      <Breadcrumbs items={[{ label: 'Yamaha 0km' }]} />

      {/* Header Banner */}
      <section className="bg-white border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-[0.2em] border border-blue-200">
            <Sparkles className="w-3.5 h-3.5" />
            Catálogo Oficial 0km
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Motocicletas Yamaha 0km em Nanuque – MG
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
            Descubra a linha completa de motos Yamaha 0km na GM Motos. Alta tecnologia, segurança, garantia de fábrica e atendimento local de excelência.
          </p>
        </div>
      </section>

      {/* Filter and Search Bar */}
      <section className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Categories Pill Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            <button
              type="button"
              onClick={() => handleCategorySelect('Todas')}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                activeCategory === 'Todas'
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-700 hover:text-blue-600 border border-slate-200'
              }`}
            >
              Todas (19)
            </button>
            {MOTORCYCLE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategorySelect(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeCategory === cat.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:text-blue-600 border border-slate-200'
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por modelo ou cilindrada..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-slate-900"
              >
                Limpar
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Grid Section */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 w-full flex-1">
        {filteredMotos.length === 0 ? (
          <div className="text-center py-20 bg-white border border-slate-200 rounded-2xl p-8 space-y-4 shadow-sm">
            <p className="text-lg font-bold text-slate-900">Nenhum modelo encontrado para esta busca.</p>
            <p className="text-sm text-slate-600">
              Tente selecionar outra categoria ou limpar o campo de busca.
            </p>
            <button
              onClick={() => {
                setActiveCategory('Todas');
                setSearchQuery('');
              }}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-md transition-all"
            >
              Ver todos os 19 modelos
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>
                Exibindo <strong>{filteredMotos.length}</strong> de 19 modelos disponíveis
              </span>
              {activeCategory !== 'Todas' && (
                <span className="text-blue-600 font-bold uppercase tracking-wider text-[10px]">Categoria: {activeCategory}</span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMotos.map((moto) => (
                <MotorcycleCard key={moto.slug} motorcycle={moto} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Financing simulation */}
      <FinancingSection defaultModelName="Yamaha 0km" />
    </div>
  );
};
