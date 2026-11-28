import Image, { type StaticImageData } from "next/image";

export interface ScreenOptions {
  frame: "browser" | "phone";
  /** Fondo de la pantalla del teléfono cuando la captura no la llena (clase Tailwind literal). */
  screenClassName?: string;
  /** La captura no trae barra de estado: se deja margen arriba para la isla. */
  insetTop?: boolean;
}

interface DeviceScreenProps extends ScreenOptions {
  image: StaticImageData;
  alt: string;
  /** "cover": portada de la tarjeta. "full": vista dentro de la galería. */
  variant: "cover" | "full";
}

/** Muestra una captura dentro de un marco de navegador o de teléfono. */
export default function DeviceScreen({ image, alt, variant, frame, screenClassName, insetTop }: DeviceScreenProps) {
  if (frame === "phone") {
    return (
      <div
        className={`rounded-[2.4rem] bg-gray-950 p-[7px] shadow-2xl shadow-black/60 ring-1 ring-gray-600/50 ${
          variant === "cover" ? "w-[150px] sm:w-[170px]" : "h-[min(64vh,620px)]"
        }`}
      >
        <div
          className={`relative aspect-[9/19.5] overflow-hidden rounded-[2rem] ${variant === "cover" ? "w-full" : "h-full"} ${
            screenClassName ?? "bg-gray-950"
          }`}
        >
          <div className={`absolute inset-x-0 bottom-0 ${insetTop ? "top-[6%]" : "top-0"}`}>
            <Image
              src={image}
              alt={alt}
              fill
              sizes={variant === "cover" ? "170px" : "300px"}
              placeholder="blur"
              className="object-contain object-top"
            />
          </div>
          {/* Isla dinámica */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-[1.3%] h-[4.2%] w-[31%] -translate-x-1/2 rounded-full bg-black"
          />
        </div>
      </div>
    );
  }

  // En la galería el marco toma el ancho de la captura, limitado por el
  // contenedor y por el 62 % del alto de la ventana.
  const ratio = image.width / image.height;

  return (
    <div
      className="w-full overflow-hidden rounded-xl border border-gray-700/60 bg-gray-900 shadow-2xl shadow-black/60"
      style={variant === "full" ? { width: `min(100%, calc(62vh * ${ratio.toFixed(4)}))` } : undefined}
    >
      {/* Barra del navegador */}
      <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-gray-700/60 bg-gray-800/90 px-3 py-2">
        <span className="size-2.5 rounded-full bg-red-400/80" />
        <span className="size-2.5 rounded-full bg-yellow-400/80" />
        <span className="size-2.5 rounded-full bg-green-400/80" />
        <span className="ml-3 h-3.5 w-2/5 rounded-full bg-gray-700/60" />
      </div>
      <div
        className="relative"
        style={{ aspectRatio: variant === "cover" ? "4 / 3" : `${image.width} / ${image.height}` }}
      >
        <Image
          src={image}
          alt={alt}
          fill
          sizes={variant === "cover" ? "(min-width: 768px) 360px, 100vw" : "(min-width: 1024px) 960px, 100vw"}
          placeholder="blur"
          className={variant === "cover" ? "object-cover object-left-top" : "object-contain"}
        />
      </div>
    </div>
  );
}
