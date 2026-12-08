import { WEDDING } from "@/lib/wedding-data";

export function TimelineSection() {
  const lastIndex = WEDDING.timeline.length - 1;

  return (
    <section id="timeline" className="mx-auto max-w-3xl px-gutter-lg py-section">
      <div className="mb-gutter-xl flex flex-col items-center gap-gutter-sm text-center">
        <span className="font-label text-label-lg text-wine-red uppercase">Susunan Acara</span>
        <h2 className="font-headline text-headline-lg-mobile text-primary md:text-headline-lg">
          Rangkaian Hari Bahagia
        </h2>
      </div>
      <ol className="relative ml-4 flex flex-col gap-gutter-xl border-l border-champagne-gold">
        {WEDDING.timeline.map((item, i) => {
          const isEdge = i === 0 || i === lastIndex;
          return (
            <li key={`${item.time}-${item.title}`} className="relative pl-gutter-lg">
              <span
                aria-hidden="true"
                className={`absolute top-2 -left-[5px] h-2.5 w-2.5 rounded-full border ${isEdge ? "border-champagne-gold bg-primary" : "border-primary bg-surface"}`}
              />
              <div className="flex flex-col gap-gutter-xs">
                <time className="font-mono text-mono-md text-wine-red tabular-nums">{item.time}</time>
                <h3 className="font-title text-title-lg text-on-surface">{item.title}</h3>
                <p className="font-body text-body-md text-pretty text-on-surface-variant">{item.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
