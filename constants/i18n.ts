export const LOCALE_LABELS = {
  en: "en",
  vi: "vi",
};
export const LOCALES = [LOCALE_LABELS.en, LOCALE_LABELS.vi] as const;
export const DEFAULT_LOCALE = LOCALE_LABELS.en as (typeof LOCALES)[number];

export type Locale = (typeof LOCALES)[number];
