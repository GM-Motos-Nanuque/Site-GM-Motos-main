import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  url?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav aria-label="Navegação estrutural" className="py-3 px-4 sm:px-6 max-w-7xl mx-auto w-full">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500" itemScope itemType="https://schema.org/BreadcrumbList">
        <li className="flex items-center" itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
          <Link
            to="/"
            className="flex items-center gap-1 text-slate-500 hover:text-blue-600 transition-colors uppercase font-bold tracking-wider text-[10px]"
            itemProp="item"
          >
            <Home className="w-3 h-3" />
            <span itemProp="name">Início</span>
          </Link>
          <meta itemProp="position" content="1" />
        </li>

        {items.map((item, index) => {
          const position = index + 2;
          const isLast = index === items.length - 1;

          return (
            <li key={index} className="flex items-center gap-1.5" itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
              <ChevronRight className="w-3 h-3 text-slate-400" />
              {item.url && !isLast ? (
                <Link
                  to={item.url}
                  className="text-slate-500 hover:text-blue-600 transition-colors uppercase font-bold tracking-wider text-[10px]"
                  itemProp="item"
                >
                  <span itemProp="name">{item.label}</span>
                </Link>
              ) : (
                <span className="text-slate-900 font-bold uppercase tracking-wider text-[10px] truncate max-w-[200px] sm:max-w-none" itemProp="name">
                  {item.label}
                </span>
              )}
              <meta itemProp="position" content={String(position)} />
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
