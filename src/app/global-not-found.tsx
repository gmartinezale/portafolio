import type { Metadata } from "next";
import Link from "next/link";
import { geistMono, geistSans } from "./fonts";
import "./globals.css";

// 404 para rutas que no calzan con /[lang]. No pasa por el layout, así que
// trae sus propios estilos, fuentes y tema oscuro.
export const metadata: Metadata = {
  title: "404 — Alexis González",
};

export default function GlobalNotFound() {
  return (
    <html lang="es" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#080b12] min-h-screen`}>
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
          <p className="font-mono text-sm text-blue-400">404</p>
          <h1 className="text-2xl font-bold text-white">Página no encontrada</h1>
          <p lang="en" className="text-sm text-gray-500">
            Page not found
          </p>
          <div className="mt-2 flex gap-3 text-sm font-medium">
            <Link
              href="/"
              className="rounded-xl border border-blue-600/30 bg-blue-600/15 px-4 py-2 text-blue-400 transition-colors duration-200 hover:bg-blue-600/25"
            >
              Ir al inicio
            </Link>
            <Link
              href="/en"
              hrefLang="en"
              lang="en"
              className="rounded-xl border border-gray-700/60 px-4 py-2 text-gray-300 transition-colors duration-200 hover:text-white"
            >
              Go home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
