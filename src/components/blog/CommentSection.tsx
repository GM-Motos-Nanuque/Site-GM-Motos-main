import React, { useState, useEffect } from 'react';
import { MessageSquare, ThumbsUp, Send, User, MapPin, CheckCircle, Shield } from 'lucide-react';
import { BlogComment } from '../../types';
import { INITIAL_BLOG_COMMENTS } from '../../data/blog';
import { trackEvent } from '../../utils/analytics';

interface CommentSectionProps {
  postSlug: string;
}

export const CommentSection: React.FC<CommentSectionProps> = ({ postSlug }) => {
  const storageKey = `gm_motos_blog_comments_${postSlug}`;

  const [comments, setComments] = useState<BlogComment[]>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (err) {
      console.error(err);
    }
    return INITIAL_BLOG_COMMENTS.filter((c) => c.postSlug === postSlug);
  });

  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [content, setContent] = useState('');
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [successNotice, setSuccessNotice] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(comments));
    } catch (e) {
      console.error(e);
    }
  }, [comments, storageKey]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !content.trim()) return;

    const newComment: BlogComment = {
      id: `comment_${Date.now()}`,
      postSlug,
      name: name.trim(),
      city: city.trim() || 'Nanuque – MG',
      content: content.trim(),
      createdAt: 'Agora mesmo',
      likes: 1,
    };

    const updated = [newComment, ...comments];
    setComments(updated);
    setName('');
    setCity('');
    setContent('');
    setSuccessNotice(true);
    setTimeout(() => setSuccessNotice(false), 4000);

    trackEvent('submit_blog_comment', {
      post_slug: postSlug,
    });
  };

  const handleLike = (id: string) => {
    if (likedIds[id]) return;
    setLikedIds((prev) => ({ ...prev, [id]: true }));
    setComments((prev) =>
      prev.map((c) => (c.id === id ? { ...c, likes: c.likes + 1 } : c))
    );
  };

  return (
    <section className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-8 mt-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider">
            <MessageSquare className="w-4 h-4" />
            <span>Comunidade & Interação</span>
          </div>
          <h3 className="text-2xl font-black text-gray-900 tracking-tight">
            Comentários e Dúvidas ({comments.length})
          </h3>
        </div>
        <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full font-medium self-start sm:self-auto">
          Comentários moderados pela GM Motos
        </span>
      </div>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="bg-slate-50 border border-gray-200 rounded-xl p-5 sm:p-6 space-y-4">
        <h4 className="text-sm font-bold uppercase tracking-wider text-gray-800 flex items-center gap-2">
          <User className="w-4 h-4 text-blue-600" />
          Deixe sua opinião ou pergunta
        </h4>

        {successNotice && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs font-semibold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Seu comentário foi publicado com sucesso! Obrigado por participar.</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
              Seu Nome: <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Carlos Eduardo"
              className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
              Cidade / Estado (opcional):
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Ex: Nanuque – MG"
              className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
            Mensagem / Comentário: <span className="text-red-500">*</span>
          </label>
          <textarea
            rows={3}
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Escreva sua dúvida, relato sobre sua moto ou elogio..."
            className="w-full px-4 py-2.5 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
          />
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
          <span className="text-[11px] text-gray-500 flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-gray-400" />
            Seu endereço de e-mail não será divulgado.
          </span>
          <button
            type="submit"
            className="flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-sm transition-all"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Publicar Comentário</span>
          </button>
        </div>
      </form>

      {/* Comment List */}
      <div className="space-y-4 pt-2">
        {comments.length === 0 ? (
          <div className="text-center py-8 bg-slate-50 rounded-xl border border-gray-200 p-6 space-y-1">
            <p className="text-sm font-semibold text-gray-700">Seja o primeiro a comentar!</p>
            <p className="text-xs text-gray-500">Compartilhe sua experiência sobre este conteúdo com outros motociclistas.</p>
          </div>
        ) : (
          comments.map((comment) => {
            const hasLiked = !!likedIds[comment.id];
            const initial = comment.name.charAt(0).toUpperCase();

            return (
              <div
                key={comment.id}
                className="p-5 rounded-xl bg-slate-50 border border-gray-200 space-y-3 transition-all hover:bg-white hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 border border-blue-200 text-blue-700 font-bold flex items-center justify-center text-sm shrink-0">
                      {initial}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-gray-900">{comment.name}</span>
                        <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                          Comunidade Nanuque
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-gray-400" />
                          {comment.city}
                        </span>
                        <span>•</span>
                        <span>{comment.createdAt}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleLike(comment.id)}
                    disabled={hasLiked}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                      hasLiked
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-600 hover:text-blue-600 border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>{comment.likes}</span>
                  </button>
                </div>

                <p className="text-sm text-gray-700 leading-relaxed pl-13">
                  {comment.content}
                </p>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
};
