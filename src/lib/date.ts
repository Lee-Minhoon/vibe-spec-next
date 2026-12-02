import { type Locale as DateFnsLocale, format, parseISO } from "date-fns";
import { enUS, ko } from "date-fns/locale";
import type { Locale } from "next-intl";

const dateFnsLocales = {
  en: enUS,
  ko,
} satisfies Record<Locale, DateFnsLocale>;

export function formatDate(isoDate: string, locale: Locale): string {
  return format(parseISO(isoDate), "PP", { locale: dateFnsLocales[locale] });
}
