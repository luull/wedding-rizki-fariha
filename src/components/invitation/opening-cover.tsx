import Image from "next/image";
import { COUPLE_NAMES, MONOGRAM, WEDDING } from "@/lib/wedding-data";
import { GuestGreeting } from "./guest-greeting";
import { OpenInvitationButton } from "./open-invitation-button";

export function OpeningCover({ guestName }: { guestName: Promise<string | null> }) {
  const { coverPhoto } = WEDDING;

  return (
    <section
      id="opening-cover"
      aria-label="Sampul Undangan Pernikahan"
      className="relative flex min-h-svh w-full flex-col items-center justify-center overflow-hidden bg-dark-text px-gutter-lg py-gutter-xl text-warm-ivory"
    >
      {coverPhoto && (
        <>
          <Image
            src={coverPhoto.src}
            alt={coverPhoto.alt}
            fill
            preload
            sizes="100vw"
            className="pointer-events-none object-cover opacity-50"
            style={{ objectPosition: coverPhoto.position ?? "center" }}
          />
          <div className="pointer-events-none absolute inset-0 bg-dark-text/75" />
        </>
      )}

      {/* Semua isi sampul dalam satu kolom di tengah, tanpa celah kosong di antaranya. */}
      {/* Delay 1.7s: muncul saat amplop (EnvelopeIntro) sedang terbuka. */}
      <div className="relative z-10 flex max-w-md animate-editorial-in flex-col items-center gap-gutter-lg text-center [animation-delay:1.7s]">
        {/* Monogram */}
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-champagne-gold">
          <span className="font-display text-title-lg text-warm-ivory italic">{MONOGRAM}</span>
        </div>

        {/* Judul undangan */}
        <div className="flex flex-col items-center gap-gutter-md">
          <span className="font-label text-label-lg text-soft-blush uppercase">Pernikahan</span>
          <h1 className="font-display text-display-lg-mobile text-balance text-warm-ivory md:text-display-lg">
            {COUPLE_NAMES}
          </h1>
          <div className="h-px w-12 bg-champagne-gold" />
          <p className="font-display text-title-lg text-soft-blush italic">{WEDDING.dateDisplay}</p>
        </div>

        {/* Sapaan tamu, langsung di bawah tanggal */}
        <div className="flex flex-col items-center gap-gutter-xs pt-gutter-sm">
          <span className="font-label text-label-sm text-champagne-gold uppercase">Turut Mengundang</span>
          <p id="cover-guest-name" className="font-display text-title-lg text-balance text-warm-ivory">
            <GuestGreeting guestName={guestName} variant="cover" />
          </p>
        </div>

        <OpenInvitationButton />
      </div>
    </section>
  );
}
