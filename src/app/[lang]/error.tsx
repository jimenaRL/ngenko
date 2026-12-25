"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { defaultLocale, isLocale } from "@/lib/locales";
import es from "@/messages/es.json";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

const messages = { es, en, fr };

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const { lang } = useParams();
  const locale = typeof lang === "string" && isLocale(lang) ? lang : defaultLocale;
  const copy = messages[locale].error;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <h1 className="text-3xl font-bold">{copy.title}</h1>
      <p className="mt-4">{copy.description}</p>
      <button className="mt-4 cursor-pointer underline underline-offset-4" onClick={retry}>
        {copy.retry}
      </button>
    </>
  );
}
