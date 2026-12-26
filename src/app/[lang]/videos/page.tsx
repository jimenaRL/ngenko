import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/locales";
import { getCurrentMessages } from "@/lib/messages";

export async function generateMetadata() {
  const { videos, metadata } = await getCurrentMessages();
  return { title: `${videos.title} | ${metadata.title}` };
}

const cards = [
  { href: "/ediciones/edicion-1", key: "edition1" },
  { href: "/ediciones/edicion-2", key: "edition2" },
  { href: "/escuela", key: "school" },
  { href: "/surterritoria", key: "collective" },
] as const;

export default async function VideosPage({ params }: PageProps<"/[lang]/videos">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { videos } = await getCurrentMessages();
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{videos.title}</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={`/${lang}${card.href}`}
            className="border border-white-to-grey-3 p-5 no-underline hover:border-black"
          >
            <h2 className="text-xl font-bold">{videos.cards[card.key].title}</h2>
            <p className="mt-2">{videos.cards[card.key].description}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
