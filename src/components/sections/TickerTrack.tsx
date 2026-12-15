"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Ticker.module.scss";

// Slides the ticker with the Web Animations API, so it keeps moving even when the device asks
// for reduced motion (the site's CSS stops every CSS animation then). Hover or focus pauses it.
export function TickerTrack({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const animation = el.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }],
      { duration: 40000, iterations: Infinity, easing: "linear" },
    );
    const viewport = el.parentElement;
    const pause = () => animation.pause();
    const play = () => animation.play();
    viewport?.addEventListener("mouseenter", pause);
    viewport?.addEventListener("mouseleave", play);
    viewport?.addEventListener("focusin", pause);
    viewport?.addEventListener("focusout", play);
    return () => {
      animation.cancel();
      viewport?.removeEventListener("mouseenter", pause);
      viewport?.removeEventListener("mouseleave", play);
      viewport?.removeEventListener("focusin", pause);
      viewport?.removeEventListener("focusout", play);
    };
  }, []);

  return (
    <div ref={ref} className={styles.track}>
      {children}
    </div>
  );
}
