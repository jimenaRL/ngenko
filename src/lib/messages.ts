import type { Locale } from "@/lib/locales";

const dictionaries = {
  es: () => import("@/messages/es.json").then((module) => module.default),
  en: () => import("@/messages/en.json").then((module) => module.default),
  fr: () => import("@/messages/fr.json").then((module) => module.default),
} satisfies Record<Locale, () => Promise<Messages>>;

export type Messages = typeof import("@/messages/es.json");

export function getMessages(locale: Locale): Promise<Messages> {
  return dictionaries[locale]();
}
