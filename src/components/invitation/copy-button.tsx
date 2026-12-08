"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icon";

const FEEDBACK_DURATION_MS = 2400;

async function copyText(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  // Cadangan untuk konteks non-HTTPS (mis. uji coba lewat IP lokal di HP).
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand("copy");
  document.body.removeChild(textarea);
  if (!ok) throw new Error("Copy failed");
}

interface CopyButtonProps {
  text: string;
  label: string;
  successMessage: string;
}

export function CopyButton({ text, label, successMessage }: CopyButtonProps) {
  const [feedback, setFeedback] = useState({ message: "", visible: false });
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const timer = timerRef;
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  async function handleCopy() {
    let message = successMessage;
    try {
      await copyText(text);
    } catch {
      message = "Gagal menyalin, silakan salin secara manual";
    }

    setFeedback({ message, visible: true });
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setFeedback((prev) => ({ ...prev, visible: false }));
    }, FEEDBACK_DURATION_MS);
  }

  return (
    <div className="flex flex-col gap-gutter-xs">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center justify-center gap-2 rounded-sm border border-primary bg-transparent px-5 py-2.5 font-label tracking-widest text-primary uppercase transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <Icon name="content_copy" size={16} />
        <span className="text-label-lg">{label}</span>
      </button>
      <span
        role="status"
        aria-live="polite"
        className={`h-4 font-label text-label-sm text-primary transition-opacity duration-state-change ${feedback.visible ? "opacity-100" : "opacity-0"}`}
      >
        {feedback.message}
      </span>
    </div>
  );
}
