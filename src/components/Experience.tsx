import { HiCalendar } from "react-icons/hi";
import type { Dictionary } from "@/i18n/types";

export default function Experience({ dict }: { dict: Dictionary["experience"] }) {
  return (
    <section className="my-16">
      <h2 className="mb-2 text-2xl font-bold text-white">{dict.title}</h2>
      <p className="mb-8 text-sm text-gray-500">{dict.subtitle}</p>

      <ol>
        {dict.items.map((item, i) => {
          const isLast = i === dict.items.length - 1;
          return (
            <li key={item.id} className="relative flex gap-4 sm:gap-6">
              {/* Línea + punto */}
              <div className="flex flex-shrink-0 flex-col items-center pt-1" aria-hidden="true">
                <div className="z-10 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border-2 border-gray-600 bg-gray-800">
                  <HiCalendar className="text-gray-400" size={14} />
                </div>
                {!isLast && <div className="mt-1 w-px flex-1 bg-gray-700/50" />}
              </div>

              {/* Contenido */}
              <div className={`min-w-0 flex-1 ${isLast ? "pb-0" : "pb-8"}`}>
                <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-sm font-semibold leading-snug text-gray-100 sm:text-base">{item.title}</h3>
                  <span className="whitespace-nowrap font-mono text-xs text-gray-500">{item.date}</span>
                </div>
                <p className="text-sm leading-relaxed text-gray-400">{item.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
