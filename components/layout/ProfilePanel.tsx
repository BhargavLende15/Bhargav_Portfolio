"use client";

import { personal } from "@/data/personal";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { motion, useReducedMotion } from "framer-motion";
import { Download } from "lucide-react";
import Image from "next/image";

export function ProfilePanel() {
  const reduce = useReducedMotion();

  return (
    <aside className="flex flex-col border-b border-line bg-background px-6 py-7 sm:px-8 lg:h-dvh lg:w-[36%] lg:shrink-0 lg:overflow-y-auto lg:border-r lg:border-b-0 lg:px-8 lg:py-8 xl:w-[38%] xl:px-10">
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        <span>Portfolio</span>
        <span>{personal.location}</span>
      </div>

      <motion.div
        className="group relative mt-6 aspect-[4/5] max-h-[420px] overflow-hidden border border-line bg-card shadow-[0_0_0_1px_rgba(197,243,107,0.04),0_30px_80px_rgba(197,243,107,0.05)] lg:mt-8 lg:aspect-auto lg:max-h-none lg:min-h-0 lg:flex-1"
        whileHover={reduce ? undefined : "hover"}
        initial="rest"
      >
        <motion.div
          className="absolute inset-0"
          variants={{ rest: { scale: 1 }, hover: { scale: 1.045 } }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={personal.profileImage}
            alt={personal.profileAlt}
            fill
            priority
            unoptimized
            sizes="(min-width: 1280px) 38vw, (min-width: 1024px) 36vw, 100vw"
            className="object-cover"
          />
        </motion.div>
        <span className="pointer-events-none absolute left-3 top-3 z-10 h-5 w-5 border-l border-t border-accent" />
        <span className="pointer-events-none absolute right-3 bottom-3 z-10 h-5 w-5 border-r border-b border-accent" />
        <p className="absolute bottom-4 left-4 z-10 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/80">
          Replace photograph
        </p>
      </motion.div>

      <div className="mt-6 lg:mt-6">
        <h1 className="text-[clamp(2.5rem,3.5vw,4.1rem)] leading-[0.9] tracking-[-0.045em] text-ink">
          {personal.name}
        </h1>
        <p className="mt-3 text-sm tracking-wide text-accent">{personal.tagline}</p>
        <p className="mt-4 max-w-md text-sm leading-6 text-secondary">{personal.intro}</p>
        <p className="mt-3 text-xs uppercase tracking-[0.16em] text-muted">{personal.availability}</p>
        <a
          href={`mailto:${personal.email}`}
          className="mt-4 inline-block text-sm text-secondary transition-colors hover:text-accent lg:hidden"
        >
          {personal.email}
        </a>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 lg:mt-6">
        <SocialLinks />
        <motion.a
          href={personal.resumePath}
          download
          className="inline-flex h-11 items-center gap-2 border border-line px-4 text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-accent hover:text-accent"
          whileHover={reduce ? undefined : { y: -2 }}
          whileTap={reduce ? undefined : { scale: 0.98 }}
        >
          <Download className="size-3.5" aria-hidden="true" />
          {personal.resumeLabel}
        </motion.a>
      </div>
    </aside>
  );
}
