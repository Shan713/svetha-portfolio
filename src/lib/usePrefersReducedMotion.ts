"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(cb: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** True when the visitor asked the OS to reduce motion. Defaults to true on the server so nothing animates before we know. */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => true,
  );
}

const HOVER = "(hover: hover) and (pointer: fine)";
function subscribeHover(cb: () => void) {
  const mq = window.matchMedia(HOVER);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
/** True on devices with a real hover-capable pointer (desktop). */
export function useCanHover() {
  return useSyncExternalStore(subscribeHover, () => window.matchMedia(HOVER).matches, () => false);
}
