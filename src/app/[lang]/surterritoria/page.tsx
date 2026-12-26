import { getCurrentMessages } from "@/lib/messages";

export async function generateMetadata() {
  const { collective, metadata } = await getCurrentMessages();
  return { title: `${collective.title} | ${metadata.title}` };
}

export default async function SurTerritoriaPage() {
  const { collective } = await getCurrentMessages();
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{collective.title}</h1>
      <p className="mt-4 max-w-3xl text-lg">
        {collective.description}
      </p>
    </>
  );
}
