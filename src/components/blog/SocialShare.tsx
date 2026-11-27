import React, { useState } from 'react';
import { Share2, Check, MessageCircle, Twitter, Facebook, Link2 } from 'lucide-react';
import { trackEvent } from '../../utils/analytics';

interface SocialShareProps {
  title: string;
  url?: string;
}

export const SocialShare: React.FC<SocialShareProps> = ({ title, url }) => {
  const [copied, setCopied] = useState(false);
  const shareUrl = url || window.location.href;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    trackEvent('share_copy_link', { share_url: shareUrl });
    setTimeout(() => setCopied(false), 2500);
  };

  const handleNativeShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title,
          url: shareUrl,
        })
        .catch(() => {});
    } else {
      handleCopyLink();
    }
  };

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${title}\n${shareUrl}`)}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`;

  return (
    <div className="flex flex-wrap items-center gap-2 pt-4 pb-2">
      <span className="text-xs font-bold uppercase tracking-wider text-gray-500 mr-1 flex items-center gap-1.5">
        <Share2 className="w-3.5 h-3.5 text-blue-600" />
        Compartilhar:
      </span>

      {/* WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('share_whatsapp', { share_url: shareUrl })}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white border border-emerald-200 text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
        title="Compartilhar no WhatsApp"
      >
        <MessageCircle className="w-3.5 h-3.5 fill-current" />
        <span>WhatsApp</span>
      </a>

      {/* Facebook */}
      <a
        href={facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('share_facebook', { share_url: shareUrl })}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 text-blue-800 hover:bg-blue-700 hover:text-white border border-blue-200 text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
        title="Compartilhar no Facebook"
      >
        <Facebook className="w-3.5 h-3.5" />
        <span>Facebook</span>
      </a>

      {/* Twitter / X */}
      <a
        href={twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('share_twitter', { share_url: shareUrl })}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-100 text-gray-800 hover:bg-gray-900 hover:text-white border border-gray-300 text-xs font-bold uppercase tracking-wider transition-all shadow-sm"
        title="Compartilhar no X"
      >
        <Twitter className="w-3.5 h-3.5" />
        <span>X / Twitter</span>
      </a>

      {/* Copy Link Button */}
      <button
        type="button"
        onClick={handleCopyLink}
        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-all shadow-sm ${
          copied
            ? 'bg-green-600 text-white border-green-600'
            : 'bg-white text-gray-700 hover:bg-gray-100 border-gray-300'
        }`}
        title="Copiar Link"
      >
        {copied ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
        <span>{copied ? 'Link Copiado!' : 'Copiar Link'}</span>
      </button>

      {/* Native share on mobile */}
      {typeof navigator !== 'undefined' && 'share' in navigator && (
        <button
          type="button"
          onClick={handleNativeShare}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-600 text-white hover:bg-blue-700 text-xs font-bold uppercase tracking-wider transition-all shadow-sm sm:hidden"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Outros</span>
        </button>
      )}
    </div>
  );
};
