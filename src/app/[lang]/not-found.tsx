import Link from "next/link";
import { lang } from "next/root-params";
import { defaultLocale, isLocale } from "@/lib/locales";
import { getMessages } from "@/lib/messages";

export default async function NotFound() {
  const requestedLocale = await lang();
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  const { notFound } = await getMessages(locale);

  return (
    <>
      <h1 className="text-3xl font-bold">{notFound.title}</h1>
      <p className="mt-4">{notFound.description}</p>
      <Link className="mt-4 inline-block underline underline-offset-4" href={`/${locale}`}>
        {notFound.home}
      </Link>
    </>
  );
}
