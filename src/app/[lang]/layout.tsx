import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { isLocale, locales } from "@/lib/locales";
import { getMessages } from "@/lib/messages";
import { notFound } from "next/navigation";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (await getMessages(lang)).metadata;
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const messages = await getMessages(lang);

  return (
    <html lang={lang}>
      <body className="flex min-h-screen flex-col bg-white-to-grey-1 font-sans text-black">
        <a
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-10 focus:bg-white-to-grey-1 focus:p-3 focus:text-black"
          href="#main"
        >
          {messages.skipLink}
        </a>
        <Header locale={lang} messages={messages} />
        <main
          id="main"
          tabIndex={-1}
          className="mx-auto w-full max-w-6xl flex-1 px-4 py-12"
        >
          {children}
        </main>
        <Footer text={messages.footer} />
      </body>
    </html>
  );
}
