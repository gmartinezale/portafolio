import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { hasLocale, locales } from "@/i18n/config";
import { geistMono, geistSans } from "../fonts";
import "../globals.css";

// Sólo existen /es (servido en "/") y /en; cualquier otro segmento es 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html lang={lang} className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#080b12] min-h-screen`}>
        {children}
        <footer className="text-center text-gray-500 text-sm py-8 border-t border-gray-800/50 mt-16">
          {/* El año se fija en cada build (el sitio es estático). */}
          <p>
            © {new Date().getFullYear()} Alexis González. {dict.footer.rights}
          </p>
        </footer>
      </body>
    </html>
  );
}
