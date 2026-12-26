import { getCurrentMessages } from "@/lib/messages";

export async function generateMetadata() {
  const { help, metadata } = await getCurrentMessages();
  return { title: `${help.title} | ${metadata.title}` };
}

export default async function AyudaPage() {
  const { help } = await getCurrentMessages();
  return (
    <>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{help.title}</h1>
      <p className="mt-4 max-w-3xl text-lg">
        {help.description}
      </p>
    </>
  );
}
