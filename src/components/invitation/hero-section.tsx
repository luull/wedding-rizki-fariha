import { WEDDING } from "@/lib/wedding-data";
import { GuestGreeting } from "./guest-greeting";
import { PhotoFrame } from "./photo-frame";

export function HeroSection({ guestName }: { guestName: Promise<string | null> }) {
  const { bride, groom } = WEDDING;

  return (
    <section id="hero" className="mx-auto max-w-5xl px-gutter-lg pt-gutter-xl pb-section md:py-section">
      <div className="grid grid-cols-1 items-center gap-gutter-xl md:grid-cols-12">
        <div className="order-2 flex flex-col gap-gutter-lg md:order-1 md:col-span-6">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-lg text-wine-red uppercase">
              {WEDDING.dateShort} · {WEDDING.heroLocation}
            </span>
            <h2 className="font-display text-display-lg-mobile text-balance text-primary md:text-display-lg">
              {bride.displayName} <span className="font-normal text-wine-red italic">&amp;</span>{" "}
              {groom.displayName}
            </h2>
          </div>
          <div className="h-px w-16 bg-champagne-gold" />
          <p className="max-w-prose font-body text-body-lg text-pretty text-on-surface">
            Bersama kedua keluarga, dengan penuh sukacita kami mengundang Anda untuk merayakan hari
            pernikahan kami.
          </p>
          <p id="hero-guest-greeting" className="font-display text-title-lg text-secondary italic">
            <GuestGreeting guestName={guestName} variant="hero" />
          </p>
          <div className="flex items-center gap-gutter-sm pt-gutter-sm text-on-surface-variant">
            <span className="h-8 w-px bg-champagne-gold" aria-hidden="true" />
            <span className="font-label text-label-sm uppercase">Gulir ke bawah</span>
          </div>
        </div>
        <div className="order-1 md:order-2 md:col-span-6">
          <PhotoFrame
            photo={WEDDING.heroPhoto}
            ratio="portrait"
            frameClassName="bg-surface-container-low"
            sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
          />
        </div>
      </div>
    </section>
  );
}
