import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle, Loader2, Mail } from 'lucide-react';
import { PageTemplate } from '../layout/PageTemplate';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useLang, useLocalePath } from '../../i18n/locale';
import { CONTACT_EMAIL, FORM_ENDPOINT } from '../../config/site';

const TOPICS = ['demo', 'question', 'pricing', 'other'] as const;
type Topic = (typeof TOPICS)[number];

function isTopic(value: string | null): value is Topic {
  return TOPICS.includes(value as Topic);
}

interface ContactFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  topic: Topic;
  message: string;
}

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const inputClass =
  'w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:bg-gray-50';

// General enquiries and demo requests. Posts multipart form data to the PHP
// mail handler (server/formular/index.php). Without a configured endpoint
// the form explains how to reach us by e-mail instead of pretending to send.
export const ContactPage: React.FC = () => {
  const { t } = useTranslation();
  const lang = useLang();
  const localePath = useLocalePath();
  const [searchParams] = useSearchParams();
  const requestedTopic = searchParams.get('topic');
  const [status, setStatus] = useState<Status>('idle');
  const honeypotRef = useRef<HTMLInputElement>(null);

  usePageMeta({ title: t('meta.contact.title'), description: t('meta.contact.description') });

  const schema = z.object({
    name: z.string().trim().min(2, t('contact.errors.nameRequired')),
    company: z.string().trim().max(200),
    email: z.string().trim().email(t('contact.errors.emailInvalid')),
    phone: z.string().trim().max(60),
    topic: z.enum(TOPICS),
    message: z.string().trim().min(10, t('contact.errors.messageRequired')),
  });

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      company: '',
      email: '',
      phone: '',
      topic: isTopic(requestedTopic) ? requestedTopic : 'demo',
      message: '',
    },
  });
  const topic = watch('topic');
  const disabled = status === 'sending';

  const onSubmit = async (data: ContactFormData) => {
    if (!FORM_ENDPOINT || status === 'sending') return;
    setStatus('sending');
    const body = new FormData();
    Object.entries(data).forEach(([key, value]) => body.append(key, value));
    body.append('lang', lang);
    body.append('_gotcha', honeypotRef.current?.value ?? '');
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error(`Form endpoint responded ${response.status}`);
      reset({ ...data, name: '', company: '', email: '', phone: '', message: '' });
      setStatus('sent');
    } catch (error) {
      console.error('Contact form submission failed:', error);
      setStatus('failed');
    }
  };

  const fieldError = (message?: string) =>
    message ? (
      <p role="alert" className="mt-1 text-sm text-red-600">
        {message}
      </p>
    ) : null;

  return (
    <PageTemplate className="bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="max-w-3xl mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('contact.title')}</h1>
          <p className="text-lg text-gray-700 leading-relaxed">{t('contact.intro')}</p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[3fr_2fr] items-start">
          <div className="rounded-2xl border border-gray-300 bg-white p-6 sm:p-8">
            {status === 'sent' ? (
              <div role="status" className="text-center py-6">
                <CheckCircle className="mx-auto h-12 w-12 text-green-600 mb-4" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{t('contact.success.title')}</h2>
                <p className="text-gray-700 mb-6">{t('contact.success.text')}</p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="rounded-lg border border-gray-300 px-5 py-2.5 font-semibold text-gray-800 hover:border-blue-300 hover:text-blue-700"
                >
                  {t('contact.success.again')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                {/* Honeypot: hidden from people, filled by bots. */}
                <div className="absolute -left-[9999px]" aria-hidden="true">
                  <label htmlFor="contact-gotcha">Leave empty</label>
                  <input ref={honeypotRef} id="contact-gotcha" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-gray-800 mb-1">
                      {t('contact.form.name')} *
                    </label>
                    <input id="contact-name" type="text" autoComplete="name" disabled={disabled} className={inputClass} aria-invalid={Boolean(errors.name)} {...register('name')} />
                    {fieldError(errors.name?.message)}
                  </div>
                  <div>
                    <label htmlFor="contact-company" className="block text-sm font-medium text-gray-800 mb-1">
                      {t('contact.form.company')}
                    </label>
                    <input id="contact-company" type="text" autoComplete="organization" disabled={disabled} className={inputClass} {...register('company')} />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-gray-800 mb-1">
                      {t('contact.form.email')} *
                    </label>
                    <input id="contact-email" type="email" autoComplete="email" disabled={disabled} className={inputClass} aria-invalid={Boolean(errors.email)} {...register('email')} />
                    {fieldError(errors.email?.message)}
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-gray-800 mb-1">
                      {t('contact.form.phone')}
                    </label>
                    <input id="contact-phone" type="tel" autoComplete="tel" disabled={disabled} className={inputClass} {...register('phone')} />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-sm font-medium text-gray-800 mb-1">
                    {t('contact.form.topic')}
                  </label>
                  <select id="contact-topic" disabled={disabled} className={inputClass} {...register('topic')}>
                    {TOPICS.map(value => (
                      <option key={value} value={value}>
                        {t(`contact.form.topics.${value}`)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-gray-800 mb-1">
                    {t('contact.form.message')} *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={6}
                    disabled={disabled}
                    placeholder={topic === 'demo' ? t('contact.form.messagePlaceholderDemo') : t('contact.form.messagePlaceholder')}
                    className={`${inputClass} resize-y`}
                    aria-invalid={Boolean(errors.message)}
                    {...register('message')}
                  />
                  {fieldError(errors.message?.message)}
                </div>

                <p className="text-sm text-gray-600">
                  {t('contact.form.consent')}{' '}
                  <Link to={localePath('/privacy-policy')} className="underline underline-offset-2 text-blue-700">
                    {t('footer.links.privacyPolicy')}
                  </Link>
                </p>

                {!FORM_ENDPOINT && (
                  <p role="alert" className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                    {t('contact.errors.unavailable', { email: CONTACT_EMAIL })}
                  </p>
                )}
                {status === 'failed' && (
                  <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                    {t('contact.errors.sendFailed', { email: CONTACT_EMAIL })}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={disabled || !FORM_ENDPOINT}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'sending' && <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />}
                    {status === 'sending' ? t('contact.form.sending') : t('contact.form.submit')}
                  </button>
                  <span className="text-xs text-gray-500">{t('common.requiredHint')}</span>
                </div>
              </form>
            )}
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-gray-300 bg-white p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-2">{t('contact.demoTitle')}</h2>
              <p className="text-gray-700 leading-relaxed">{t('contact.demoText')}</p>
            </div>
            <div className="rounded-2xl border border-gray-300 bg-white p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-3">{t('contact.directTitle')}</h2>
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-2 font-medium text-blue-700 hover:text-blue-900">
                <Mail className="h-5 w-5" aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </PageTemplate>
  );
};
