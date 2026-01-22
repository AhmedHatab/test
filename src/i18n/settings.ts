export const languages = ['en', 'ar'] as const;
export type Language = typeof languages[number];

export const fallbackLng = 'en';

export const i18n = {
  supportedLngs: languages,
  fallbackLng,
  lng: fallbackLng,
};