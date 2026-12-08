import { COUPLE_NAMES, WEDDING } from "@/lib/wedding-data";
import { PhotoFrame } from "./photo-frame";

export function ClosingSection() {
  return (
    <section id="closing" className="border-t border-outline-variant bg-surface-container py-section">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-gutter-lg px-gutter-lg text-center">
        {WEDDING.closingPhoto && (
          <PhotoFrame
            photo={WEDDING.closingPhoto}
            ratio="landscape"
            frameClassName="bg-surface-container-low"
            sizes="(min-width: 896px) 848px, 100vw"
          />
        )}
        <div className="flex max-w-xl flex-col items-center gap-gutter-md pt-gutter-sm">
          <p className="font-body text-body-lg text-pretty text-on-surface">
            Terima kasih telah menjadi bagian dari perjalanan cinta kami. Merupakan suatu kehormatan dan
            kebahagiaan bagi kami apabila Anda berkenan hadir dan memberikan doa restu.
          </p>
          <div className="h-px w-12 bg-champagne-gold" />
          <p className="font-display text-title-lg text-wine-red italic">Dengan Cinta, {COUPLE_NAMES}</p>
          <p className="font-label text-label-lg text-on-surface-variant uppercase">
            {WEDDING.dateShort} · {WEDDING.closingLocation}
          </p>
        </div>
      </div>
    </section>
  );
}
