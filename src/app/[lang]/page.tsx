import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import LanguageSwitch from "@/components/LanguageSwitch";
import Projects from "@/components/Projects";
import TechIcons from "@/components/TechIcon";
import { getDictionary } from "@/i18n";
import { hasLocale, homePath, locales } from "@/i18n/config";

type PageParams = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: PageParams): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang);

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: homePath(lang),
      languages: {
        ...Object.fromEntries(locales.map((locale) => [locale, homePath(locale)])),
        "x-default": homePath("es"),
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      locale: meta.ogLocale,
      type: "website",
    },
  };
}

export default async function Home({ params }: PageParams) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <main className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
      <header className="flex justify-end pt-6">
        <LanguageSwitch current={lang} labels={dict.languageSwitch} />
      </header>
      <Hero dict={dict.hero} />
      <Experience dict={dict.experience} />
      <Projects dict={dict.projects} gallery={dict.gallery} />
      <TechIcons dict={dict.tech} />
    </main>
  );
}
