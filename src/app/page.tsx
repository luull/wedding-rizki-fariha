import { ClosingSection } from "@/components/invitation/closing-section";
import { CountdownSection } from "@/components/invitation/countdown-section";
import { CoupleSection } from "@/components/invitation/couple-section";
import { EnvelopeIntro } from "@/components/invitation/envelope-intro";
import { EventDetailsSection } from "@/components/invitation/event-details-section";
import { GallerySection } from "@/components/invitation/gallery-section";
import { GiftSection } from "@/components/invitation/gift-section";
import { HeroSection } from "@/components/invitation/hero-section";
import { OpeningCover } from "@/components/invitation/opening-cover";
import { SiteHeader } from "@/components/invitation/site-header";
import { TimelineSection } from "@/components/invitation/timeline-section";
import { MusicProvider } from "@/components/music/music-provider";
import { MusicToggle } from "@/components/music/music-toggle";
import { parseGuestName } from "@/lib/guest";
import { WEDDING } from "@/lib/wedding-data";

// Nama tamu dibaca dari `?to=`, contoh: /?to=Budi%20Santoso
// Page sengaja tidak di-await di sini supaya seluruh halaman tetap bisa
// di-prerender; hanya teks sapaan tamu yang dirender saat request.
export default function InvitationPage({ searchParams }: PageProps<"/">) {
  const guestName = searchParams.then((params) => parseGuestName(params.to));

  return (
    <MusicProvider>
      <EnvelopeIntro />
      <OpeningCover guestName={guestName} />
      <SiteHeader />
      <MusicToggle />

      <main className="min-h-screen w-full overflow-x-hidden pb-24">
        <HeroSection guestName={guestName} />
        <CoupleSection />
        <CountdownSection />
        <EventDetailsSection />
        <TimelineSection />
        {WEDDING.gallery.length > 0 && <GallerySection photos={WEDDING.gallery} />}
        <GiftSection />
        <ClosingSection />
      </main>
    </MusicProvider>
  );
}
