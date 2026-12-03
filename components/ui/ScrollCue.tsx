"use client";

import { scrollToSection } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";

export function ScrollCue() {
  const reduce = useReducedMotion();

  return (
    <button
      type="button"
      onClick={() => scrollToSection("education")}
      className="mt-16 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-muted transition-colors hover:text-accent"
    >
      <span className="relative h-12 w-px overflow-hidden bg-line" aria-hidden="true">
        {reduce ? (
          <span className="absolute inset-x-0 top-0 h-1/2 bg-accent" />
        ) : (
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-accent"
            animate={{ y: ["-120%", "220%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
          />
        )}
      </span>
      Scroll
    </button>
  );
}
