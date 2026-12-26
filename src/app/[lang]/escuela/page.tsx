import { getCurrentMessages } from "@/lib/messages";

export async function generateMetadata() {
  const { school, metadata } = await getCurrentMessages();
  return { title: `${school.title} | ${metadata.title}` };
}

export default async function EscuelaPage() {
  const { school } = await getCurrentMessages();
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{school.title}</h1>
      <p className="mt-4 max-w-3xl text-lg">
        {school.description}
      </p>
    </>
  );
}
