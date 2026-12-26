import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { editions, isEditionSlug } from "@/data/editions";
import { getCurrentMessages } from "@/lib/messages";

export const dynamicParams = false;

export function generateStaticParams() {
  return editions.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/ediciones/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!isEditionSlug(slug)) notFound();
  const messages = await getCurrentMessages();
  return { title: `${messages.editions[slug].title} | ${messages.metadata.title}` };
}

export default async function EditionPage({
  params,
}: PageProps<"/[lang]/ediciones/[slug]">) {
  const { slug } = await params;
  if (!isEditionSlug(slug)) notFound();
  const edition = (await getCurrentMessages()).editions[slug];

  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{edition.title}</h1>
      <p className="mt-4 max-w-3xl text-lg">{edition.description}</p>
    </>
  );
}
