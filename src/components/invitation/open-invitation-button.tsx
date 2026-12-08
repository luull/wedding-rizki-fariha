"use client";

import { useMusic } from "@/components/music/music-provider";

export function OpenInvitationButton() {
  const { play } = useMusic();

  function handleOpen() {
    document.getElementById("hero")?.scrollIntoView({ behavior: "smooth" });
    play();
  }

  return (
    <button
      type="button"
      onClick={handleOpen}
      className="inline-flex items-center justify-center rounded-sm border border-champagne-gold/60 bg-primary px-8 py-3.5 font-label tracking-widest text-on-primary uppercase transition-colors duration-state-change ease-state-change hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-ivory"
    >
      <span className="text-label-lg">Buka Undangan</span>
    </button>
  );
}
