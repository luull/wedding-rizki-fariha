import type { Person } from "@/lib/wedding-data";
import { WEDDING } from "@/lib/wedding-data";
import { PhotoFrame } from "./photo-frame";

function PersonCard({
  person,
  role,
  relation,
  className = "",
}: {
  person: Person;
  role: string;
  relation: string;
  className?: string;
}) {
  return (
    <article className={`flex flex-col gap-gutter-md ${className}`}>
      <PhotoFrame
        photo={person.photo}
        ratio="portrait"
        frameClassName="bg-surface"
        sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
      />
      <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
        <span className="font-label text-label-sm text-wine-red uppercase">{role}</span>
        <h3 className="font-headline text-headline-md text-primary">{person.fullName}</h3>
        <p className="font-body text-body-md text-pretty text-on-surface">
          {relation} {person.fatherName} &amp; {person.motherName}
        </p>
        <p className="font-body text-body-md text-on-surface-variant">{person.address}</p>
      </div>
    </article>
  );
}

export function CoupleSection() {
  return (
    <section id="couple" className="border-y border-outline-variant bg-surface-container-low py-section">
      <div className="mx-auto flex max-w-5xl flex-col gap-gutter-xl px-gutter-lg">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-gutter-sm text-center">
          <span className="font-label text-label-lg text-wine-red uppercase">Mempelai</span>
          <h2 className="font-headline text-headline-lg-mobile text-balance text-primary md:text-headline-lg">
            Dua Keluarga Menjadi Satu
          </h2>
        </div>
        <div className="grid grid-cols-1 items-start gap-gutter-xl md:grid-cols-2">
          <PersonCard person={WEDDING.bride} role="Mempelai Wanita" relation="Putri dari" />
          <PersonCard
            person={WEDDING.groom}
            role="Mempelai Pria"
            relation="Putra dari"
            className="md:mt-gutter-xl"
          />
        </div>
      </div>
    </section>
  );
}
