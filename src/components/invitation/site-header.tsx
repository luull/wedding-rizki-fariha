import { MONOGRAM, WEDDING } from "@/lib/wedding-data";

const NAV_LINK =
  "font-label text-label-sm whitespace-nowrap uppercase transition-colors duration-state-change";

export function SiteHeader() {
  const links = [
    { href: "#couple", label: "Mempelai" },
    { href: "#details", label: "Acara" },
    { href: "#timeline", label: "Rangkaian" },
    ...(WEDDING.gallery.length > 0 ? [{ href: "#gallery", label: "Galeri" }] : []),
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-outline-variant bg-surface/95">
      <nav
        aria-label="Bagian undangan"
        className="mx-auto flex max-w-5xl items-center justify-between gap-gutter-md px-gutter-lg py-3"
      >
        <a href="#hero" className="font-display text-title-lg whitespace-nowrap text-primary italic">
          {MONOGRAM}
        </a>
        <div className="no-scrollbar flex items-center gap-gutter-md overflow-x-auto md:gap-gutter-lg">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`${NAV_LINK} text-on-surface-variant hover:text-primary`}
            >
              {link.label}
            </a>
          ))}
          <a href="#gift" className={`${NAV_LINK} text-primary hover:text-secondary`}>
            Hadiah
          </a>
        </div>
      </nav>
    </header>
  );
}
