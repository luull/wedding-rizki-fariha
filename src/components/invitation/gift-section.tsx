import { WEDDING } from "@/lib/wedding-data";
import { CopyButton } from "./copy-button";

export function GiftSection() {
  return (
    <section id="gift" className="mx-auto max-w-4xl px-gutter-lg py-section">
      <div className="mx-auto mb-gutter-xl flex max-w-xl flex-col items-center gap-gutter-sm text-center">
        <span className="font-label text-label-lg text-wine-red uppercase">Tanda Kasih</span>
        <h2 className="font-headline text-headline-lg-mobile text-primary md:text-headline-lg">Hadiah Digital</h2>
        <p className="font-body text-body-md text-pretty text-on-surface-variant">
          Kehadiran serta doa restu Anda merupakan karunia terindah bagi kami. Apabila Anda ingin memberikan
          tanda kasih, silakan melalui rekening berikut.
        </p>
      </div>
      <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2">
        {WEDDING.gifts.map((gift) => (
          <article
            key={gift.number}
            className="flex h-full flex-col justify-between gap-gutter-md rounded-sm border border-outline-variant bg-surface-container-low p-gutter-xl"
          >
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-wine-red uppercase">{gift.label}</span>
              <h3 className="font-title text-title-lg text-primary">{gift.provider}</h3>
              <p className="font-body text-body-md text-on-surface-variant">Atas Nama: {gift.accountName}</p>
              <p className="pt-gutter-xs font-mono text-mono-md text-on-surface tabular-nums">{gift.number}</p>
            </div>
            <CopyButton text={gift.number} label={gift.copyLabel} successMessage={gift.copiedMessage} />
          </article>
        ))}
      </div>
    </section>
  );
}
