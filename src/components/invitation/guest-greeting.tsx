import { Suspense } from "react";
import { formatGuestLabel, getGuestGreeting } from "@/lib/guest";

type GuestGreetingVariant = "cover" | "hero";

function Greeting({ name, variant }: { name: string | null; variant: GuestGreetingVariant }) {
  if (variant === "hero") {
    return <>{formatGuestLabel(name)}, kehadiran Anda adalah kehormatan bagi kami.</>;
  }

  // Sampul: "Kepada Yth. Bapak/Ibu" di baris pertama, nama tamu di baris berikutnya.
  const greeting = getGuestGreeting(name);
  return (
    <>
      <span className="block">{greeting.salutation}</span>
      <span className="block">{greeting.name}</span>
    </>
  );
}

async function ResolvedGreeting({
  guestName,
  variant,
}: {
  guestName: Promise<string | null>;
  variant: GuestGreetingVariant;
}) {
  return <Greeting name={await guestName} variant={variant} />;
}

/**
 * Nama tamu berasal dari query param, jadi baru diketahui saat request.
 * Fallback (sapaan default) ikut di-prerender di static shell, lalu nama tamu
 * di-stream menggantikannya.
 */
export function GuestGreeting({
  guestName,
  variant,
}: {
  guestName: Promise<string | null>;
  variant: GuestGreetingVariant;
}) {
  return (
    <Suspense fallback={<Greeting name={null} variant={variant} />}>
      <ResolvedGreeting guestName={guestName} variant={variant} />
    </Suspense>
  );
}
