"use client";

import { useSyncExternalStore } from "react";

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}

const getNowInSeconds = () => Math.floor(Date.now() / 1000);
// Di server (prerender) waktu sekarang tidak dibaca, jadi tidak ada hydration mismatch.
const getServerSnapshot = () => null;

const pad = (n: number) => String(n).padStart(2, "0");

export function Countdown({ targetISO }: { targetISO: string }) {
  const nowInSeconds = useSyncExternalStore(subscribe, getNowInSeconds, getServerSnapshot);

  let values: string[] = ["--", "--", "--", "--"];
  if (nowInSeconds !== null) {
    const remaining = Math.max(0, Math.floor(Date.parse(targetISO) / 1000) - nowInSeconds);
    values = [
      Math.floor(remaining / 86400),
      Math.floor(remaining / 3600) % 24,
      Math.floor(remaining / 60) % 60,
      remaining % 60,
    ].map(pad);
  }

  const units = ["Hari", "Jam", "Menit", "Detik"];

  return (
    <div className="grid w-full grid-cols-4 border-y border-outline-variant py-gutter-lg">
      {units.map((unit, i) => (
        <div
          key={unit}
          className={`flex flex-col items-center gap-gutter-xs px-2 ${i < units.length - 1 ? "border-r border-outline-variant" : ""}`}
        >
          <span className="font-display text-display-md-mobile text-primary tabular-nums md:text-display-md">
            {values[i]}
          </span>
          <span className="font-label text-label-sm text-on-surface-variant uppercase">{unit}</span>
        </div>
      ))}
    </div>
  );
}
