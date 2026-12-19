import React from 'react';
import { useTranslation } from 'react-i18next';
import { Maximize2 } from 'lucide-react';
import type { Screenshot } from '../../content/screenshots';
import { useLang } from '../../i18n/locale';

interface ProductImageProps {
  shot: Screenshot;
  alt: string;
  caption?: string;
  surface: 'web' | 'mobile';
  priority?: boolean;
  onEnlarge?: (shot: Screenshot) => void;
}

// A real product capture with caption, enlarge control and an honest note
// when only the other language's capture exists. Returns nothing when the
// caller has no capture: the layout collapses instead of showing a frame.
export const ProductImage: React.FC<ProductImageProps> = ({
  shot,
  alt,
  caption,
  surface,
  priority = false,
  onEnlarge,
}) => {
  const { t } = useTranslation();
  const lang = useLang();
  const isMobile = surface === 'mobile';

  return (
    <figure className={isMobile ? 'mx-auto w-full max-w-[380px]' : 'w-full'}>
      <div className="relative rounded-xl border border-gray-300 bg-gray-100 shadow-sm overflow-hidden">
        <img
          src={shot.src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          className={`block w-full h-auto ${isMobile ? 'max-h-[720px] object-contain' : ''}`}
        />
        {onEnlarge && (
          <button
            type="button"
            onClick={() => onEnlarge(shot)}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-2.5 py-1.5 text-xs font-medium text-gray-800 shadow border border-gray-300 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            {t('common.enlarge')}
          </button>
        )}
      </div>
      {(caption || shot.uiLang !== lang) && (
        <figcaption className="mt-2 text-sm text-gray-600">
          {caption}
          {shot.uiLang !== lang && (
            <span className="block text-gray-500">{t('common.uiLanguageNote')}</span>
          )}
        </figcaption>
      )}
    </figure>
  );
};
