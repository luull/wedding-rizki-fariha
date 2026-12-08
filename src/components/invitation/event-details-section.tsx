import { Icon } from "@/components/icon";
import { WEDDING } from "@/lib/wedding-data";

export function EventDetailsSection() {
  return (
    <section id="details" className="border-y border-outline-variant bg-surface-container py-section">
      <div className="mx-auto flex max-w-5xl flex-col gap-gutter-xl px-gutter-lg">
        <div className="flex flex-col items-center gap-gutter-sm text-center">
          <span className="font-label text-label-lg text-wine-red uppercase">Waktu &amp; Lokasi</span>
          <h2 className="font-headline text-headline-lg-mobile text-primary md:text-headline-lg">
            Detail Acara
          </h2>
        </div>
        <div className="grid grid-cols-1 items-stretch gap-gutter-lg md:grid-cols-2">
          {WEDDING.events.map((event) => (
            <article
              key={event.name}
              className="flex h-full flex-col justify-between gap-gutter-lg rounded-sm border border-outline-variant bg-surface-container-low p-gutter-xl"
            >
              <header className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-md">
                <span className="font-label text-label-sm text-wine-red uppercase">{event.part}</span>
                <h3 className="font-headline text-headline-md text-primary">{event.name}</h3>
              </header>
              <div className="flex flex-col gap-gutter-sm">
                <p className="font-body text-body-lg text-on-surface tabular-nums">{event.dateTime}</p>
                <p className="font-body text-title-md text-primary">{event.venue}</p>
                <p className="font-body text-body-md text-pretty text-on-surface-variant">{event.address}</p>
              </div>
              <footer>
                <a
                  href={event.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-primary bg-transparent px-6 py-3 font-label tracking-widest text-primary uppercase transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Icon name="location_on" size={16} />
                  <span className="text-label-lg">Buka di Google Maps</span>
                </a>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
