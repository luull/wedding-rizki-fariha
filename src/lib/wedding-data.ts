// =============================================================================
// KONFIGURASI DATA PERNIKAHAN
// Semua teks dan foto undangan diatur dari file ini.
//
// Foto disimpan di `public/photos/` dan dirujuk dengan path "/photos/...".
// Foto bersifat opsional: tanpa `photo` / `coverPhoto` / `heroPhoto`, bingkai
// menampilkan monogram. Galeri dan foto penutup disembunyikan jika kosong.
// =============================================================================

export interface Photo {
  src: string;
  alt: string;
  /** Opsional: posisi crop (CSS object-position), mis. "center 40%". */
  position?: string;
}

export interface GalleryPhoto extends Photo {
  caption?: string;
}

export interface Person {
  shortName: string;
  /** Nama yang tampil besar di bagian hero. */
  displayName: string;
  fullName: string;
  fatherName: string;
  motherName: string;
  address: string;
  photo?: Photo;
}

export interface WeddingEvent {
  part: string;
  name: string;
  dateTime: string;
  venue: string;
  address: string;
  mapsUrl: string;
}

export interface TimelineItem {
  time: string;
  title: string;
  description: string;
}

export interface GiftAccount {
  label: string;
  provider: string;
  accountName: string;
  number: string;
  copyLabel: string;
  copiedMessage: string;
}

export interface WeddingData {
  bride: Person;
  groom: Person;
  /** Waktu mulai acara (ISO 8601 dengan zona waktu), dipakai hitung mundur. */
  dateISO: string;
  dateDisplay: string;
  dateShort: string;
  heroLocation: string;
  closingLocation: string;
  defaultGuestName: string;
  coverPhoto?: Photo;
  heroPhoto?: Photo;
  closingPhoto?: Photo;
  events: WeddingEvent[];
  timeline: TimelineItem[];
  gallery: GalleryPhoto[];
  gifts: GiftAccount[];
}

const VENUE_NAME = "Aula Masjid Jami Ar-Rahmah Duta Mekar Asri";
const VENUE_ADDRESS = "Duta Mekar Asri, Ds. Cileungsi Kidul, Kec. Cileungsi, Kab. Bogor";
const VENUE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Masjid+Jami+Ar-Rahmah+Duta+Mekar+Asri+Cileungsi";

export const WEDDING: WeddingData = {
  bride: {
    shortName: "Farihah",
    displayName: "Farihah Firdausi",
    fullName: "Farihah Firdausi",
    fatherName: "Bapak Kamaludin",
    motherName: "Ibu Purnama Sari",
    address: "Duta Mekar Asri Q4 No. 22, Ds. Cileungsi Kidul, Kec. Cileungsi",
    photo: { src: "/photos/bride.jpeg", alt: "Potret mempelai wanita, Farihah Firdausi" },
  },
  groom: {
    shortName: "Rizki",
    displayName: "Muhammad Rizki",
    fullName: "Muhammad Rizki",
    fatherName: "Bapak Sarna Efendi",
    motherName: "Ibu Ida Naeni",
    address: "Griya Cipeucang Indah E11/01, Ds. Cipeucang, Kec. Cileungsi",
    photo: { src: "/photos/groom.jpeg", alt: "Potret mempelai pria, Muhammad Rizki" },
  },
  dateISO: "2027-01-02T09:00:00+07:00",
  dateDisplay: "Sabtu, 2 Januari 2027",
  dateShort: "2 Januari 2027",
  heroLocation: "Cileungsi",
  closingLocation: "Cileungsi, Bogor",
  defaultGuestName: "Tamu Undangan",
  coverPhoto: {
    src: "/photos/photo4.jpeg",
    alt: "Farihah memegang payung putih di samping Rizki",
  },
  heroPhoto: {
    src: "/photos/photo1.jpeg",
    alt: "Farihah dan Rizki berdiri berdampingan dengan busana bernuansa marun",
  },
  closingPhoto: {
    src: "/photos/photo2.jpeg",
    alt: "Farihah dan Rizki duduk berdampingan di bangku kayu",
    position: "center 40%",
  },
  events: [
    {
      part: "Bagian I · Janji Suci",
      name: "Akad Nikah",
      dateTime: "Sabtu, 2 Januari 2027 · 09.00 WIB – Selesai",
      venue: VENUE_NAME,
      address: VENUE_ADDRESS,
      mapsUrl: VENUE_MAPS_URL,
    },
    {
      part: "Bagian II · Perayaan",
      name: "Resepsi",
      dateTime: "Sabtu, 2 Januari 2027 · 11.00 – 15.00 WIB",
      venue: VENUE_NAME,
      address: VENUE_ADDRESS,
      mapsUrl: VENUE_MAPS_URL,
    },
  ],
  timeline: [
    {
      time: "09.00",
      title: "Akad Nikah",
      description: "Prosesi ijab kabul yang disaksikan keluarga dan kerabat terdekat.",
    },
    {
      time: "11.00 – 15.00",
      title: "Resepsi",
      description: "Ramah tamah dan doa restu bersama keluarga, sahabat, dan para tamu undangan.",
    },
  ],
  gallery: [
    { src: "/photos/photo1.jpeg", alt: "Farihah dan Rizki berdiri berdampingan" },
    { src: "/photos/photo2.jpeg", alt: "Farihah dan Rizki duduk berdampingan di bangku kayu" },
    { src: "/photos/photo3.jpeg", alt: "Rizki berdiri dan Farihah berpose di depannya" },
    { src: "/photos/photo4.jpeg", alt: "Farihah memegang payung putih di samping Rizki yang duduk" },
    { src: "/photos/photo5.jpeg", alt: "Rizki berdiri di dekat Farihah yang duduk di bangku kayu" },
    { src: "/photos/photo6.jpeg", alt: "Farihah bersimpuh di depan Rizki yang berdiri" },
  ],
  gifts: [
    {
      label: "Transfer Bank",
      provider: "BCA",
      accountName: "Muhammad Rizki",
      number: "4062135364",
      copyLabel: "Salin Nomor Rekening",
      copiedMessage: "Nomor rekening berhasil disalin",
    },
    {
      label: "Transfer Bank",
      provider: "BNI",
      accountName: "Farihah Firdausi",
      number: "1785928889",
      copyLabel: "Salin Nomor Rekening",
      copiedMessage: "Nomor rekening berhasil disalin",
    },
  ],
};

export const MONOGRAM = `${WEDDING.bride.shortName.charAt(0)} & ${WEDDING.groom.shortName.charAt(0)}`;
export const COUPLE_NAMES = `${WEDDING.bride.shortName} & ${WEDDING.groom.shortName}`;
