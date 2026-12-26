import { getCurrentMessages } from "@/lib/messages";

export async function generateMetadata() {
  const { home, metadata } = await getCurrentMessages();
  return { title: `${home.title} | ${metadata.title}` };
}

export default async function HomePage() {
  const { home } = await getCurrentMessages();
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        {home.title}
      </h1>
      <p className="mt-4 max-w-2xl text-lg">
        {home.description}
      </p>
    </>
  );
}
