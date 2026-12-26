"use client";

import { useRouter } from "next/navigation";
import { localeCookie, locales, type Locale } from "@/lib/locales";

type Props = {
  locale: Locale;
  label: string;
  languages: Record<Locale, string>;
};

export default function LanguageSwitcher({ locale, label, languages }: Props) {
  const router = useRouter();

  function changeLanguage(nextLocale: Locale) {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${localeCookie}=${nextLocale}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`;
    const url = new URL(window.location.href);
    const segments = url.pathname.split("/");
    segments[1] = nextLocale;
    url.pathname = segments.join("/");
    router.push(`${url.pathname}${url.search}${url.hash}`);
  }

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="language">{label}</label>{" "}
      <select
        id="language"
        className="rounded border border-black bg-white-to-grey-1 px-2 py-1 text-black"
        value={locale}
        onChange={(event) => {
          const nextLocale = locales.find(
            (item) => item === event.target.value,
          );
          if (nextLocale) changeLanguage(nextLocale);
        }}
      >
        {locales.map((item) => (
          <option key={item} value={item} lang={item}>
            {languages[item]}
          </option>
        ))}
      </select>
    </div>
  );
}
