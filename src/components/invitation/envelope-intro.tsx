"use client";

import { useEffect, useState } from "react";
import { MONOGRAM } from "@/lib/wedding-data";
import styles from "./envelope-intro.module.css";

/** Durasi total intro, harus sama dengan urutan waktu di envelope-intro.module.css. */
const ENVELOPE_INTRO_MS = 2600;

/**
 * Animasi amplop terbuka saat halaman pertama dibuka.
 * Animasinya murni CSS (berjalan sebelum hydration). JavaScript hanya
 * mengunci scroll selama intro lalu melepas elemen dari DOM setelah selesai.
 */
export function EnvelopeIntro() {
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    if (!reducedMotion) root.style.overflow = "hidden";

    const timer = window.setTimeout(
      () => {
        root.style.overflow = previousOverflow;
        setMounted(false);
      },
      reducedMotion ? 0 : ENVELOPE_INTRO_MS,
    );

    return () => {
      window.clearTimeout(timer);
      root.style.overflow = previousOverflow;
    };
  }, []);

  if (!mounted) return null;

  return (
    <div className={styles.intro} aria-hidden="true">
      <div className={`${styles.flap} ${styles.top}`}>
        <div className={styles.paper} />
      </div>
      <div className={`${styles.flap} ${styles.bottom}`}>
        <div className={styles.paper} />
      </div>
      <div className={`${styles.flap} ${styles.left}`}>
        <div className={styles.paper} />
      </div>
      <div className={`${styles.flap} ${styles.right}`}>
        <div className={styles.paper} />
      </div>
      <div className={styles.seal}>{MONOGRAM}</div>
    </div>
  );
}
