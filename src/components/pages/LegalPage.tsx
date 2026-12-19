import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { PageTemplate } from '../layout/PageTemplate';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useLocalePath } from '../../i18n/locale';

export type LegalPageKey =
  | 'privacyPolicy'
  | 'termsOfService'
  | 'cookiePolicy'
  | 'gdpr'
  | 'deleteAccount';

// The legal copy is a nested object per page: `title`, `lastUpdated`, an
// `introduction` (string or {title, content}) and `sections`, each with a
// title, optional content and any number of named sub-blocks. Sub-blocks are
// strings, string lists, objects with title/content/items, or lists of such
// objects. The renderer walks that shape generically so the five legal pages
// share one component and the texts stay editable in the locale files only.
type LegalValue = string | LegalValue[] | { [key: string]: LegalValue };
type LegalObject = { [key: string]: LegalValue };

function isObject(value: LegalValue | undefined): value is LegalObject {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function str(obj: LegalObject, key: string): string | null {
  const value = obj[key];
  return typeof value === 'string' ? value : null;
}

const headingKeys = ['title', 'name'];
const bodyKeys = ['content', 'description', 'note', 'contact'];

const StringList: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-6">
    {items.map(item => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const Block: React.FC<{ value: LegalObject; level: 3 | 4; contactPath: string }> = ({
  value,
  level,
  contactPath,
}) => {
  const Heading = level === 3 ? 'h3' : 'h4';
  const heading = headingKeys.map(k => str(value, k)).find(Boolean);
  const bodies = bodyKeys.map(k => str(value, k)).filter((v): v is string => Boolean(v));
  const rest = Object.entries(value).filter(
    ([key]) => !headingKeys.includes(key) && !bodyKeys.includes(key)
  );

  return (
    <div className="mb-6">
      {heading && (
        <Heading
          className={
            level === 3 ? 'text-xl font-semibold text-gray-800 mb-3' : 'font-semibold text-gray-800 mb-2'
          }
        >
          {heading}
        </Heading>
      )}
      {bodies.map(body => (
        <p key={body} className="text-gray-700 leading-relaxed mb-3">
          {body}
        </p>
      ))}
      {rest.map(([key, child]) => (
        <Child key={key} name={key} value={child} contactPath={contactPath} />
      ))}
    </div>
  );
};

const Child: React.FC<{ name: string; value: LegalValue; contactPath: string }> = ({
  name,
  value,
  contactPath,
}) => {
  if (typeof value === 'string') {
    if (name === 'contactLink') {
      return (
        <p className="text-gray-700 leading-relaxed mb-6">
          <Link to={contactPath} className="text-blue-700 hover:text-blue-900 underline">
            {value}
          </Link>
        </p>
      );
    }
    return <p className="text-gray-700 leading-relaxed mb-6">{value}</p>;
  }
  if (Array.isArray(value)) {
    if (value.every(item => typeof item === 'string')) {
      return <StringList items={value as string[]} />;
    }
    return (
      <div className="space-y-4 mb-6">
        {value.map((item, index) =>
          isObject(item) ? (
            <Block key={index} value={item} level={4} contactPath={contactPath} />
          ) : null
        )}
      </div>
    );
  }
  return <Block value={value} level={3} contactPath={contactPath} />;
};

export const LegalPage: React.FC<{ pageKey: LegalPageKey }> = ({ pageKey }) => {
  const { t } = useTranslation();
  const localePath = useLocalePath();
  const page = t(`pages.${pageKey}`, { returnObjects: true }) as LegalObject;
  const title = str(page, 'title') ?? '';
  const introduction = page.introduction;
  const sections = isObject(page.sections) ? page.sections : {};

  usePageMeta({ title: t(`meta.legal.${pageKey}`), description: title });

  return (
    <PageTemplate className="bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">{title}</h1>
          {str(page, 'lastUpdated') && (
            <p className="text-sm text-gray-600">{str(page, 'lastUpdated')}</p>
          )}
        </div>

        {typeof introduction === 'string' && (
          <p className="text-gray-700 leading-relaxed mb-12">{introduction}</p>
        )}
        {isObject(introduction) && (
          <section className="mb-12">
            {str(introduction, 'title') && (
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{str(introduction, 'title')}</h2>
            )}
            {str(introduction, 'content') && (
              <p className="text-gray-700 leading-relaxed">{str(introduction, 'content')}</p>
            )}
          </section>
        )}

        {Object.entries(sections).map(([key, section]) =>
          isObject(section) ? (
            <section key={key} className="mb-12">
              {str(section, 'title') && (
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{str(section, 'title')}</h2>
              )}
              {str(section, 'content') && (
                <p className="text-gray-700 leading-relaxed mb-6">{str(section, 'content')}</p>
              )}
              {Object.entries(section)
                .filter(([childKey]) => childKey !== 'title' && childKey !== 'content')
                .map(([childKey, child]) => (
                  <Child
                    key={childKey}
                    name={childKey}
                    value={child}
                    contactPath={localePath('/contact')}
                  />
                ))}
            </section>
          ) : null
        )}
      </div>
    </PageTemplate>
  );
};
