"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

// Musik latar instrumental lembut yang disintesis dengan Web Audio API.
const PROGRESSION = [
  [261.63, 329.63, 392.0, 493.88],
  [220.0, 261.63, 329.63, 392.0],
  [174.61, 220.0, 261.63, 349.23],
  [196.0, 246.94, 293.66, 392.0],
];
const CHORD_INTERVAL_MS = 3400;

type AudioContextConstructor = typeof AudioContext;

function getAudioContextClass(): AudioContextConstructor | undefined {
  if (typeof AudioContext !== "undefined") return AudioContext;
  return (window as Window & { webkitAudioContext?: AudioContextConstructor }).webkitAudioContext;
}

function playSoftChord(ctx: AudioContext, notes: number[]) {
  const now = ctx.currentTime;
  notes.forEach((freq, idx) => {
    const start = now + idx * 0.12;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.035, start + 0.3);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 3.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 3.4);
  });
}

interface MusicContextValue {
  isPlaying: boolean;
  play: () => void;
  toggle: () => void;
}

const MusicContext = createContext<MusicContextValue | null>(null);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  const stop = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  const play = useCallback(() => {
    if (timerRef.current !== null) return;

    const AudioContextClass = getAudioContextClass();
    if (!AudioContextClass) return;

    try {
      const ctx = audioCtxRef.current ?? new AudioContextClass();
      audioCtxRef.current = ctx;
      if (ctx.state === "suspended") void ctx.resume();

      let step = 0;
      playSoftChord(ctx, PROGRESSION[step]);
      timerRef.current = window.setInterval(() => {
        step = (step + 1) % PROGRESSION.length;
        playSoftChord(ctx, PROGRESSION[step]);
      }, CHORD_INTERVAL_MS);
      setIsPlaying(true);
    } catch {
      // Pemutaran audio diblokir atau tidak tersedia.
    }
  }, []);

  const toggle = useCallback(() => {
    if (timerRef.current !== null) {
      stop();
    } else {
      play();
    }
  }, [play, stop]);

  useEffect(() => {
    const timers = timerRef;
    const audio = audioCtxRef;
    return () => {
      if (timers.current !== null) window.clearInterval(timers.current);
      void audio.current?.close();
    };
  }, []);

  const value = useMemo(() => ({ isPlaying, play, toggle }), [isPlaying, play, toggle]);

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
}

export function useMusic(): MusicContextValue {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic harus dipakai di dalam <MusicProvider>");
  return ctx;
}
