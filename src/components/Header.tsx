import Link from "next/link";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { navigation } from "@/data/navigation";
import type { Locale } from "@/lib/locales";
import type { Messages } from "@/lib/messages";

type Props = { locale: Locale; messages: Messages };

export default function Header({ locale, messages }: Props) {
  return (
    <header className="border-b border-white-to-grey-3 bg-white-to-grey-1 text-black">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-4 px-4 py-4">
        <Link className="text-xl font-bold hover:underline" href={`/${locale}`}>
          {messages.siteName}
        </Link>
        <nav aria-label={messages.navigation.label}>
          <ul className="flex flex-wrap gap-4">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link className="underline underline-offset-4" href={`/${locale}${item.href === "/" ? "" : item.href}`}>
                  {messages.navigation[item.label]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <LanguageSwitcher
          locale={locale}
          label={messages.navigation.language}
          languages={messages.navigation.languages}
        />
      </div>
    </header>
  );
}
