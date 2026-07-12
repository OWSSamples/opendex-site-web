import {getRequestConfig} from 'next-intl/server';

const locales = ['en', 'es'] as const;
type Locale = (typeof locales)[number];

function isSupportedLocale(locale: string | undefined): locale is Locale {
  return locales.includes(locale as Locale);
}

export default getRequestConfig(async ({requestLocale}) => {
  const locale = await requestLocale;
  const resolvedLocale = isSupportedLocale(locale) ? locale : 'es';

  return {
    locale: resolvedLocale,
    messages: (await import(`../messages/${resolvedLocale}.json`)).default,
  };
});
