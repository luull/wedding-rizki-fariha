import Image from "next/image";
import type { Photo } from "@/lib/wedding-data";
import { MONOGRAM } from "@/lib/wedding-data";

const RATIOS = {
  portrait: { className: "aspect-[3/4]", width: 900, height: 1200 },
  landscape: { className: "aspect-video", width: 1600, height: 900 },
} as const;

interface PhotoFrameProps {
  photo?: Photo;
  ratio: keyof typeof RATIOS;
  /** Warna latar bingkai, mengikuti section tempat bingkai berada. */
  frameClassName: string;
  sizes: string;
}

/** Bingkai foto bergaya editorial. Tanpa foto, menampilkan monogram sebagai pengganti. */
export function PhotoFrame({ photo, ratio, frameClassName, sizes }: PhotoFrameProps) {
  const { className, width, height } = RATIOS[ratio];

  return (
    <figure className={`w-full border border-outline-variant p-2 ${frameClassName}`}>
      {photo ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          width={width}
          height={height}
          sizes={sizes}
          className={`${className} w-full object-cover`}
          style={photo.position ? { objectPosition: photo.position } : undefined}
        />
      ) : (
        <div
          aria-hidden="true"
          className={`${className} flex w-full items-center justify-center bg-soft-blush/40`}
        >
          <span className="font-display text-headline-md text-wine-red/50 italic">{MONOGRAM}</span>
        </div>
      )}
    </figure>
  );
}
