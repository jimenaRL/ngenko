import { notFound } from "next/navigation";
import { isLocale } from "@/lib/locales";
import { getMessages } from "@/lib/messages";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { home } = await getMessages(lang);

  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{home.title}</h1>
      <p className="mt-4 text-lg">{home.description}</p>
    </>
  );
}
