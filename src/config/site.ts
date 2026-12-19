// Single place for destinations and addresses the marketing site points to.
// The primary action is the waiting list (private invitation phase); when
// self-service sign-up opens, swap the CTA here, not in the sections.

export const SITE_URL = 'https://www.getabrax.com';

export const APP_URL = 'https://app.abrax.one';
export const APP_SIGN_IN_URL = `${APP_URL}/auth/signin`;

export const CONTACT_EMAIL = 'info@abrax.one';

// PHP mail handler (server/formular/index.php) deployed on the hosting
// webspace. Unset in local dev: the contact form then shows the e-mail
// fallback instead of pretending to send.
export const FORM_ENDPOINT: string | undefined = import.meta.env.VITE_FORM_ENDPOINT;

export type PrimaryAction = 'waitlist';
export const PRIMARY_ACTION: PrimaryAction = 'waitlist';
