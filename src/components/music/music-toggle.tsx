"use client";

import { Icon } from "@/components/icon";
import { useMusic } from "./music-provider";

export function MusicToggle() {
  const { isPlaying, toggle } = useMusic();

  return (
    <div className="fixed right-6 bottom-6 z-40">
      <button
        type="button"
        onClick={toggle}
        aria-label="Putar atau hentikan musik latar pernikahan"
        aria-pressed={isPlaying}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-champagne-gold bg-surface-container-low text-primary transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <Icon name={isPlaying ? "music_note" : "music_off"} size={18} />
      </button>
    </div>
  );
}
