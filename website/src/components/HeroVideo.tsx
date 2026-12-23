"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** Stummes Kanzleivideo. Lädt erst nach dem Seitenaufbau, respektiert „Bewegung reduzieren“, lässt sich anhalten. */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const start = () => {
      v.src = innerWidth < 768 ? "/video/kanzlei-mobil.mp4" : "/video/kanzlei.mp4";
      v.play().catch(() => {});
    };
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    return () => removeEventListener("load", start);
  }, []);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (!v.src) v.src = "/video/kanzlei.mp4";
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  return (
    <>
      <video ref={ref} muted loop playsInline preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-label="Petra und Jan Börnigen bei der Arbeit im Besprechungsraum der Kanzlei" className={`absolute inset-0 size-full object-cover object-[34%_40%] transition-opacity duration-500 ${playing ? "" : "opacity-0"}`} />
      <button type="button" onClick={toggle} aria-label={playing ? "Video anhalten" : "Video abspielen"} className="absolute right-4 bottom-4 flex size-12 items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-paper-200 sm:right-6 sm:bottom-6">
        {playing ? <Pause className="size-5" aria-hidden /> : <Play className="size-5" aria-hidden />}
      </button>
    </>
  );
}
