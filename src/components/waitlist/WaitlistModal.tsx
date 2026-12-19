import React, { useCallback, useEffect, useRef, useState } from 'react';
import { X, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useWaitlist } from '../context/WaitlistContext';
import { WaitlistForm } from './WaitlistForm';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';

export const WaitlistModal: React.FC = () => {
  const { t } = useTranslation();
  const { isWaitlistOpen, closeWaitlist } = useWaitlist();
  const [showSuccess, setShowSuccess] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback(() => closeWaitlist(), [closeWaitlist]);
  useFocusTrap(dialogRef, isWaitlistOpen, handleClose);
  useBodyScrollLock(isWaitlistOpen);

  useEffect(() => {
    if (!isWaitlistOpen) setShowSuccess(false);
  }, [isWaitlistOpen]);

  if (!isWaitlistOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={handleClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="waitlist-title"
        className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={event => event.stopPropagation()}
      >
        <div className="relative bg-blue-700 px-6 py-5 text-white">
          <h2 id="waitlist-title" className="text-xl font-bold">
            {t('waitlist.title')}
          </h2>
          <p className="mt-1 text-sm text-blue-100">{t('waitlist.subtitle')}</p>
          <button
            type="button"
            onClick={handleClose}
            aria-label={t('common.close')}
            className="absolute right-4 top-4 rounded-full p-1 text-white/80 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {showSuccess ? (
            <div role="status" className="py-4 text-center">
              <CheckCircle className="mx-auto mb-4 h-12 w-12 text-green-600" aria-hidden="true" />
              <h3 className="mb-2 text-2xl font-bold text-gray-900">{t('waitlist.successTitle')}</h3>
              <p className="mb-6 text-gray-700">{t('waitlist.successMessage')}</p>
              <button
                type="button"
                onClick={handleClose}
                data-autofocus
                className="rounded-lg bg-blue-600 px-6 py-2.5 font-semibold text-white hover:bg-blue-700"
              >
                {t('waitlist.gotIt')}
              </button>
            </div>
          ) : (
            <WaitlistForm onSuccess={() => setShowSuccess(true)} />
          )}
        </div>
      </div>
    </div>
  );
};
