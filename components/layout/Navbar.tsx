"use client";

import { navItems } from "@/data/personal";
import { scrollToSection } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function Navbar() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActive(visible.target.id);
        }
      },
      {
        rootMargin: "-30% 0px -45% 0px",
        threshold: [0.15, 0.4, 0.7],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-background/75 backdrop-blur-md">
      <nav aria-label="Sections" className="nav-scroll mx-auto flex max-w-5xl justify-center gap-6 overflow-x-auto px-5 py-4">
        {navItems.map((item) => {
          const selected = active === item.id;

          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={selected ? "true" : undefined}
              onClick={(event) => {
                event.preventDefault();
                setActive(item.id);
                scrollToSection(item.id);
              }}
              className={`relative shrink-0 pb-1 text-[12px] uppercase tracking-[0.18em] transition-colors ${
                selected ? "text-ink" : "text-muted hover:text-secondary"
              }`}
            >
              {item.label}
              {selected ? (
                reduce ? (
                  <span className="absolute right-0 -bottom-1 left-0 h-px bg-accent" />
                ) : (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute right-0 -bottom-1 left-0 h-px bg-accent"
                  />
                )
              ) : null}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
