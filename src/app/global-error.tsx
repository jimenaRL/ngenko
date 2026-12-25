"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { defaultLocale, isLocale } from "@/lib/locales";
import es from "@/messages/es.json";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";
import "./globals.css";

const messages = { es, en, fr };

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const params = useParams();
  const lang = params?.lang;
  const locale = typeof lang === "string" && isLocale(lang) ? lang : defaultLocale;
  const copy = messages[locale].error;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang={locale}>
      <body className="min-h-screen bg-white-to-grey-1 font-sans text-black">
        <main id="main" className="mx-auto w-full max-w-6xl px-4 py-12">
          <h1 className="text-3xl font-bold">{copy.title}</h1>
          <p className="mt-4">{copy.description}</p>
          <button className="mt-4 cursor-pointer underline underline-offset-4" onClick={retry}>
            {copy.retry}
          </button>
        </main>
      </body>
    </html>
  );
}
