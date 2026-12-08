"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icon";
import type { GalleryPhoto } from "@/lib/wedding-data";

export function GallerySection({ photos }: { photos: GalleryPhoto[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setActiveIndex(null);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, close]);

  const active = activeIndex === null ? null : photos[activeIndex];

  return (
    <section id="gallery" className="border-y border-outline-variant bg-surface-container-low py-section">
      <div className="mx-auto flex max-w-5xl flex-col gap-gutter-xl px-gutter-lg">
        <div className="flex flex-col items-center gap-gutter-sm text-center">
          <span className="font-label text-label-lg text-wine-red uppercase">Momen Terabadikan</span>
          <h2 className="font-headline text-headline-lg-mobile text-primary md:text-headline-lg">
            Galeri Editorial
          </h2>
        </div>
        {/* Foto potret: grid 2 kolom di HP, 3 kolom di desktop. */}
        <div className="grid grid-cols-2 gap-gutter-sm md:grid-cols-3 md:gap-gutter-md">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              aria-label={`Perbesar foto: ${photo.alt}`}
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setActiveIndex(i);
              }}
              className="group overflow-hidden border border-outline-variant bg-surface p-1.5 text-left focus-visible:outline-2 focus-visible:outline-primary md:p-2"
            >
              <div className="overflow-hidden">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={800}
                  height={1200}
                  sizes="(min-width: 1024px) 320px, (min-width: 768px) 33vw, 50vw"
                  className="aspect-[2/3] w-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-[1.03]"
                  style={photo.position ? { objectPosition: photo.position } : undefined}
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Tampilan foto galeri"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-dark-text/90 p-gutter-lg"
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={close}
            aria-label="Tutup foto galeri"
            className="absolute top-6 right-6 flex h-11 w-11 items-center justify-center rounded-full border border-champagne-gold bg-surface text-primary transition-colors duration-state-change hover:bg-primary hover:text-on-primary"
          >
            <Icon name="close" size={20} />
          </button>
          <figure className="flex w-full max-w-3xl flex-col items-center gap-gutter-md">
            <Image
              src={active.src}
              alt={active.alt}
              width={1200}
              height={1800}
              sizes="(min-width: 768px) 560px, 100vw"
              className="h-auto max-h-[80vh] w-auto max-w-full border border-champagne-gold/40 object-contain"
            />
            {active.caption && (
              <figcaption className="text-center font-display text-title-lg text-warm-ivory italic">
                {active.caption}
              </figcaption>
            )}
          </figure>
        </div>
      )}
    </section>
  );
}
