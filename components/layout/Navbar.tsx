"use client";

import { navItems } from "@/data/personal";
import { scrollToSection } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function Navbar() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<(typeof navItems)[number]["id"]>(navItems[0].id);

  useEffect(() => {
    const scroller = document.getElementById("content-scroll");
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));

    let observer: IntersectionObserver | null = null;

    const observe = () => {
      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

          if (visible?.target.id) {
            setActive(visible.target.id as (typeof navItems)[number]["id"]);
          }
        },
        {
          root: desktopQuery.matches ? scroller : null,
          rootMargin: "-25% 0px -50% 0px",
          threshold: [0.2, 0.45, 0.7],
        },
      );

      sections.forEach((section) => observer?.observe(section));
    };

    observe();
    desktopQuery.addEventListener("change", observe);

    return () => {
      observer?.disconnect();
      desktopQuery.removeEventListener("change", observe);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-background/75 backdrop-blur-md">
      <nav aria-label="Sections" className="nav-scroll flex gap-6 overflow-x-auto px-6 py-4 sm:px-10 lg:px-14">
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
