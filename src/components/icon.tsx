// Daftar ikon Material Symbols yang dipakai. Font di-subset dengan daftar ini
// (lihat layout.tsx), jadi tambahkan nama ikon baru di sini, urut abjad.
export const ICON_NAMES = [
  "close",
  "content_copy",
  "location_on",
  "music_note",
  "music_off",
] as const;

export type IconName = (typeof ICON_NAMES)[number];

export const MATERIAL_SYMBOLS_URL = `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&icon_names=${ICON_NAMES.join(",")}&display=block`;

interface IconProps {
  name: IconName;
  /** Ukuran dalam px. Dipasang inline karena CSS Google Fonts (tanpa layer) mengalahkan utility Tailwind. */
  size: number;
}

export function Icon({ name, size }: IconProps) {
  return (
    <span className="material-symbols-outlined" style={{ fontSize: size }} aria-hidden="true">
      {name}
    </span>
  );
}
