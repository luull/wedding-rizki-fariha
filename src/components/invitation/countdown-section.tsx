import { WEDDING } from "@/lib/wedding-data";
import { Countdown } from "./countdown";

export function CountdownSection() {
  return (
    <section id="countdown" className="mx-auto max-w-4xl px-gutter-lg py-section">
      <div className="flex flex-col items-center gap-gutter-lg text-center">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-wine-red uppercase">Menghitung Hari</span>
          <h2 className="font-headline text-headline-lg-mobile text-primary md:text-headline-lg">
            Menuju Hari Bahagia
          </h2>
        </div>
        <Countdown targetISO={WEDDING.dateISO} />
      </div>
    </section>
  );
}
