"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, type MotionValue } from "framer-motion";

/**
 * Burlington from the hill, sunset into night.
 *
 * The clip is eight seconds of the town's windows coming on one by one. It
 * plays once and holds on the last frame, lights lit, because looping it would
 * snap night back to sunset. Phones get the 720p cut; reduced-motion and
 * Data Saver visitors get a still image instead.
 */
export function BurlingtonHeroBackdrop({ scale }: { scale?: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    if (reduce) return;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (conn?.saveData || (conn?.effectiveType && /^(slow-)?2g$/.test(conn.effectiveType))) return;
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    const start = () => setSrc(wide ? "/media/burlington-dusk-1080.mp4" : "/media/burlington-dusk-720.mp4");

    // Wait for the page to finish loading and the browser to go idle, so the
    // clip never competes with first paint. The poster is its first frame, so
    // nothing visibly changes when the video takes over.
    // Safari has no requestIdleCallback; a short timeout after load stands in.
    const hasIdle = typeof window.requestIdleCallback === "function";
    let idle: number | undefined;
    const schedule = () => {
      idle = hasIdle ? window.requestIdleCallback(start, { timeout: 2000 }) : window.setTimeout(start, 200);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      window.removeEventListener("load", schedule);
      if (idle === undefined) return;
      if (hasIdle) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, [reduce]);

  return (
    <motion.div className="absolute inset-0 -z-10" style={{ scale: reduce ? 1 : scale }}>
      {/* The poster is the clip's first frame, so nothing changes when the
          video takes over. Reduced motion gets the last frame instead: the
          town with its lights already on. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={reduce ? "/media/burlington-night.jpg" : "/media/burlington-dusk-first.jpg"}
        alt=""
        width={1920}
        height={1080}
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {src && !reduce ? (
        <video
          src={src}
          muted
          autoPlay
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}
      {/* Scrims: one under the nav, one to seat the type. Flat colour, no
          glow. */}
      <div className="absolute inset-0" style={{ background: "rgba(12,17,24,0.34)" }} />
      <div className="absolute inset-0 sm:hidden" style={{ background: "rgba(12,17,24,0.3)" }} />
      <div
        className="absolute inset-x-0 top-0 h-48"
        style={{ background: "linear-gradient(to bottom, rgba(12,17,24,0.7), rgba(12,17,24,0))" }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[55%]"
        style={{ background: "linear-gradient(to top, rgba(12,17,24,0.82), rgba(12,17,24,0))" }}
      />
    </motion.div>
  );
}
