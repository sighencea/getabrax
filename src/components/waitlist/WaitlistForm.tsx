import React, { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { AltchaWidget, AltchaWidgetRef } from './AltchaWidget';
import { getWaitlistSubmitUrl } from '../../lib/supabase';
import { useLocalePath } from '../../i18n/locale';

const PLATFORM_OPTIONS = ['android', 'ios', 'web'] as const;
type Platform = (typeof PLATFORM_OPTIONS)[number];

interface WaitlistFormData {
  name: string;
  email: string;
}

interface WaitlistFormProps {
  onSuccess?: () => void;
}

// Posts to the waitlist-submit edge function, which requires name, e-mail,
// at least one platform and a solved ALTCHA challenge.
export const WaitlistForm: React.FC<WaitlistFormProps> = ({ onSuccess }) => {
  const { t } = useTranslation();
  const localePath = useLocalePath();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [altchaPayload, setAltchaPayload] = useState<string | null>(null);
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>([]);
  const [formError, setFormError] = useState<string | null>(null);
  const altchaRef = useRef<AltchaWidgetRef>(null);

  const schema = z.object({
    name: z.string().trim().min(2, t('waitlist.errors.nameMin')),
    email: z.string().trim().email(t('waitlist.errors.emailInvalid')),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<WaitlistFormData>({ resolver: zodResolver(schema) });

  const togglePlatform = (platform: Platform) => {
    setSelectedPlatforms(prev =>
      prev.includes(platform) ? prev.filter(p => p !== platform) : [...prev, platform]
    );
    setFormError(null);
  };

  const onSubmit = async (data: WaitlistFormData) => {
    setFormError(null);
    if (!altchaPayload) {
      setFormError(t('waitlist.errors.captchaRequired'));
      return;
    }
    if (selectedPlatforms.length === 0) {
      setFormError(t('waitlist.errors.platformRequired'));
      return;
    }
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const response = await fetch(getWaitlistSubmitUrl(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          platforms: selectedPlatforms,
          altcha: altchaPayload,
        }),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (response.status === 409 || result.error === 'email_exists') {
          setFormError(t('waitlist.errors.emailExists'));
        } else {
          setFormError(t('waitlist.errors.generic'));
        }
        return;
      }

      reset();
      setAltchaPayload(null);
      setSelectedPlatforms([]);
      altchaRef.current?.reset();
      onSuccess?.();
    } catch (error) {
      console.error('Waitlist submission error:', error);
      setFormError(t('waitlist.errors.generic'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:bg-gray-50';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div>
        <label htmlFor="waitlist-name" className="block text-sm font-medium text-gray-800 mb-1">
          {t('waitlist.form.name')} *
        </label>
        <input
          id="waitlist-name"
          type="text"
          autoComplete="name"
          data-autofocus
          placeholder={t('waitlist.form.namePlaceholder')}
          disabled={isSubmitting}
          className={inputClass}
          aria-invalid={Boolean(errors.name)}
          {...register('name', { onChange: () => setFormError(null) })}
        />
        {errors.name && (
          <p role="alert" className="mt-1 text-sm text-red-600">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="waitlist-email" className="block text-sm font-medium text-gray-800 mb-1">
          {t('waitlist.form.email')} *
        </label>
        <input
          id="waitlist-email"
          type="email"
          autoComplete="email"
          placeholder={t('waitlist.form.emailPlaceholder')}
          disabled={isSubmitting}
          className={inputClass}
          aria-invalid={Boolean(errors.email)}
          {...register('email', { onChange: () => setFormError(null) })}
        />
        {errors.email && (
          <p role="alert" className="mt-1 text-sm text-red-600">
            {errors.email.message}
          </p>
        )}
      </div>

      <fieldset>
        <legend className="block text-sm font-medium text-gray-800 mb-2">
          {t('waitlist.form.platform')} *
        </legend>
        <div className="flex flex-wrap gap-2">
          {PLATFORM_OPTIONS.map(platform => {
            const selected = selectedPlatforms.includes(platform);
            return (
              <button
                key={platform}
                type="button"
                aria-pressed={selected}
                onClick={() => togglePlatform(platform)}
                disabled={isSubmitting}
                className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 ${
                  selected
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-blue-400'
                }`}
              >
                {t(`waitlist.form.platforms.${platform}`)}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="py-1">
        <AltchaWidget
          ref={altchaRef}
          onVerified={payload => {
            setAltchaPayload(payload);
            setFormError(null);
          }}
          onError={error => {
            console.error('ALTCHA error:', error);
            setFormError(t('waitlist.errors.generic'));
          }}
        />
      </div>

      {formError && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3.5 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting && <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />}
        {isSubmitting ? t('waitlist.form.sending') : t('waitlist.form.submit')}
      </button>

      <p className="text-center text-xs text-gray-600">
        {t('waitlist.form.privacy')}{' '}
        <Link to={localePath('/privacy-policy')} className="underline underline-offset-2">
          {t('footer.links.privacyPolicy')}
        </Link>
      </p>
    </form>
  );
};
