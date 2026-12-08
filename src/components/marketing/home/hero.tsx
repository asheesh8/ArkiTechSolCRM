"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Mark } from "@/components/marketing/brand/mark";
import { BurlingtonHeroBackdrop } from "@/components/marketing/site/burlington-hero-backdrop";
import { useContact } from "@/components/marketing/site/contact-context";
import { CTA_LABEL } from "@/lib/marketing/site";

const WORDS = ["websites.", "AI visibility."];

export function Hero() {
  const { open } = useContact();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const lift = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const zoom = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % WORDS.length), 2800);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <section
      ref={ref}
      className="band-night relative isolate flex min-h-[100dvh] items-center justify-center overflow-hidden"
      aria-label="Introduction"
    >
      <BurlingtonHeroBackdrop scale={zoom} />

      <motion.div
        className="shell flex flex-col items-center pb-16 pt-[calc(var(--nav-h)+3rem)] text-center"
        style={reduce ? undefined : { y: lift, opacity: fade }}
      >
        <Mark draw className="h-14 w-14 text-[var(--bone)] sm:h-16 sm:w-16" />

        {/* The H1 says what search needs to read; the display line below
            keeps the voice. */}
        <h1 className="meta mt-8 uppercase tracking-[0.18em]" style={{ color: "rgba(237,233,224,0.72)" }}>
          Web design in Burlington
          <span className="hidden sm:inline"> &amp; </span>
          <span className="block sm:inline">Chittenden County, Vermont</span>
        </h1>

        <p className="ak-display h-hero mt-5 max-w-[14ch]">
          <span className="block">We build</span>
          <span className="relative block h-[1.08em] overflow-hidden" aria-live="off">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.em
                key={WORDS[index]}
                className="block pb-[0.08em]"
                style={{ color: "var(--lamp)" }}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                {WORDS[index]}
              </motion.em>
            </AnimatePresence>
          </span>
        </p>

        <p className="ak-lede mx-auto mt-7 max-w-[40ch]" style={{ color: "rgba(237,233,224,0.86)" }}>
          Fast websites, Google Business Profile management, and AI search optimization.
          Based in Essex Junction, Vermont. Working nationwide.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={open} className="ak-btn ak-btn-primary">
            {CTA_LABEL}
          </button>
          <a href="#work" className="ak-btn ak-btn-ghost">
            See the work
          </a>
        </div>
      </motion.div>
    </section>
  );
}
