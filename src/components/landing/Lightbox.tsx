import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';

interface LightboxProps {
  src: string | null;
  alt: string;
  caption?: string;
  onClose: () => void;
}

// Enlarged screenshot. Modal dialog with labelled close control, Escape,
// focus containment and focus restoration (useFocusTrap).
export const Lightbox: React.FC<LightboxProps> = ({ src, alt, caption, onClose }) => {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDivElement>(null);
  const open = Boolean(src);

  useFocusTrap(dialogRef, open, onClose);
  useBodyScrollLock(open);

  if (!src) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-gray-900/90 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={caption || alt}
        className="relative max-w-6xl w-full max-h-full flex flex-col"
        onClick={event => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          data-autofocus
          className="self-end mb-3 inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm font-medium text-white hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
          {t('common.close')}
        </button>
        <img
          src={src}
          alt={alt}
          className="max-h-[80vh] w-auto max-w-full mx-auto rounded-lg bg-white object-contain"
        />
        {caption && <p className="mt-3 text-center text-sm text-gray-200">{caption}</p>}
      </div>
    </div>
  );
};
