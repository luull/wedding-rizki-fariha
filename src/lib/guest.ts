import { WEDDING } from "@/lib/wedding-data";

const MAX_GUEST_NAME_LENGTH = 80;

/**
 * Membaca nama tamu dari query param `?to=`.
 * Spasi dirapikan dan panjang dibatasi. React meng-escape teks saat render,
 * jadi nilai ini aman ditampilkan langsung.
 */
export function parseGuestName(value: string | string[] | undefined): string | null {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return null;

  const normalized = raw.replace(/\s+/g, " ").trim();
  const name = Array.from(normalized).slice(0, MAX_GUEST_NAME_LENGTH).join("").trim();
  return name || null;
}

/** Sapaan dan nama dipisah supaya bisa ditampilkan di baris berbeda. */
export function getGuestGreeting(name: string | null): { salutation: string; name: string } {
  return name
    ? { salutation: "Kepada Yth. Bapak/Ibu", name }
    : { salutation: "Kepada Yth.", name: WEDDING.defaultGuestName };
}

export function formatGuestLabel(name: string | null): string {
  const greeting = getGuestGreeting(name);
  return `${greeting.salutation} ${greeting.name}`;
}
