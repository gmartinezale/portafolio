'use client';
import type { StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { HiChevronLeft, HiChevronRight, HiX } from "react-icons/hi";
import { fill } from "@/i18n/format";
import type { GalleryLabels } from "@/i18n/types";
import DeviceScreen, { type ScreenOptions } from "./DeviceScreen";

interface GalleryProps extends ScreenOptions {
  title: string;
  images: StaticImageData[];
  labels: GalleryLabels;
}

interface GalleryTriggerProps extends GalleryProps {
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

/** Botón que abre la galería de capturas de un proyecto. */
export default function GalleryTrigger({ children, className, ariaLabel, ...gallery }: GalleryTriggerProps) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={className}
        aria-label={ariaLabel}
        aria-haspopup="dialog"
      >
        {children}
      </button>
      {open && <GalleryModal {...gallery} onClose={close} />}
    </>
  );
}

function GalleryModal({
  title,
  images,
  labels,
  onClose,
  ...screen
}: GalleryProps & { onClose: () => void }) {
  const [current, setCurrent] = useState(0);
  const closeButton = useRef<HTMLButtonElement>(null);

  const prev = useCallback(() => setCurrent((c) => (c - 1 + images.length) % images.length), [images.length]);
  const next = useCallback(() => setCurrent((c) => (c + 1) % images.length), [images.length]);

  // Teclado, bloqueo de scroll y foco: entra al botón de cerrar y vuelve al disparador al salir.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeButton.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
      opener?.focus();
    };
  }, [onClose, prev, next]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={fill(labels.dialogLabel, { title })}
    >
      {/* Fondo */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      {/* Panel */}
      <div className="relative z-10 flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-gray-700/60 bg-gray-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-700/50 px-5 py-3">
          <span className="text-sm font-semibold text-white">{fill(labels.heading, { title })}</span>
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            aria-label={labels.close}
            className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-700/60 hover:text-white"
          >
            <HiX size={18} />
          </button>
        </div>

        {/* Imagen */}
        <div className="relative flex items-center justify-center bg-linear-to-br from-blue-500/10 via-gray-950 to-cyan-500/10 px-12 py-6 sm:px-16 sm:py-8">
          <DeviceScreen
            key={current}
            image={images[current]}
            alt={fill(labels.imageAlt, { title, n: current + 1, total: images.length })}
            variant="full"
            {...screen}
          />

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label={labels.previous}
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-black/90 sm:left-3"
              >
                <HiChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={labels.next}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-black/90 sm:right-3"
              >
                <HiChevronRight size={22} />
              </button>
            </>
          )}
        </div>

        {/* Puntos + contador */}
        <div className="flex flex-col items-center gap-2 border-t border-gray-700/50 px-5 py-3">
          <div className="flex gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={fill(labels.goTo, { n: i + 1 })}
                aria-current={i === current}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  i === current ? "w-5 bg-white" : "w-1.5 bg-white/25 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-500">
            {current + 1} / {images.length}
          </span>
        </div>
      </div>
    </div>
  );
}
