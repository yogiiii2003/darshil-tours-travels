"use client";
import { useEffect, useState } from "react";

/** Delay (seconds) before hero intro animations — longer on a first visit while the preloader plays */
export function useIntroDelay() {
  const [delay, setDelay] = useState<number | null>(null);
  useEffect(() => {
    setDelay(document.documentElement.classList.contains("seen") ? 0.25 : 1.45);
  }, []);
  return delay;
}

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [query]);
  return matches;
}
