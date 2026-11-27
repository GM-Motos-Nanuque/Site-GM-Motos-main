import React from 'react';
import { Link } from 'react-router-dom';
import { BlogPost } from '../../types';
import { Clock, Calendar, ArrowRight, Sparkles } from 'lucide-react';

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
}

export const BlogCard: React.FC<BlogCardProps> = ({ post, featured = false }) => {
  const categoryBadgeColors: Record<string, string> = {
    'Novidades Yamaha': 'bg-blue-50 text-blue-700 border-blue-200',
    'Manutenção & Dicas': 'bg-amber-50 text-amber-800 border-amber-200',
    'Guias de Pilotagem': 'bg-emerald-50 text-emerald-800 border-emerald-200',
    'Eventos & Nanuque': 'bg-purple-50 text-purple-800 border-purple-200',
  };

  const badgeColor = categoryBadgeColors[post.category] || 'bg-gray-50 text-gray-700 border-gray-200';

  if (featured) {
    return (
      <div className="group relative bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 relative overflow-hidden aspect-[16/10] lg:aspect-auto">
          <img
            src={post.coverImage}
            alt={`${post.title} - Artigo do Blog GM Motos Nanuque MG`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-blue-600 text-white shadow-md">
              <Sparkles className="w-3 h-3" />
              Artigo em Destaque
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${badgeColor}`}>
                {post.category}
              </span>
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-gray-900 leading-tight group-hover:text-blue-600 transition-colors">
              <Link to={`/blog/${post.slug}`}>{post.title}</Link>
            </h3>

            <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
              {post.excerpt}
            </p>
          </div>

          <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="w-8 h-8 rounded-full object-cover border border-gray-200"
              />
              <div>
                <p className="text-xs font-bold text-gray-900">{post.author.name}</p>
                <p className="text-[10px] text-gray-500">{post.publishedAt}</p>
              </div>
            </div>

            <Link
              to={`/blog/${post.slug}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white rounded-full text-xs font-bold uppercase tracking-wider transition-all"
            >
              <span>Ler Artigo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <article className="group bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
      <div>
        <div className="relative overflow-hidden aspect-[16/10] bg-slate-100">
          <img
            src={post.coverImage}
            alt={`${post.title} - Blog GM Motos Nanuque MG`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3">
            <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border shadow-sm ${badgeColor}`}>
              {post.category}
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {post.publishedAt}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
          </div>

          <h3 className="text-lg font-black text-gray-900 leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
            <Link to={`/blog/${post.slug}`}>{post.title}</Link>
          </h3>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-3 border-t border-gray-100 flex items-center justify-between mt-2">
        <div className="flex items-center gap-2">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="w-7 h-7 rounded-full object-cover border border-gray-200"
          />
          <span className="text-xs font-semibold text-gray-700">{post.author.name}</span>
        </div>

        <Link
          to={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-blue-600 hover:text-blue-800 transition-colors"
        >
          <span>Ler</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
};
