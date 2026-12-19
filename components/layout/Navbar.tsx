"use client";

import { navItems } from "@/data/personal";
import { scrollToSection } from "@/lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export function Navbar() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);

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

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    const desktop = window.matchMedia("(min-width: 640px)");
    const onResize = () => {
      if (desktop.matches) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  const select = (id: string) => {
    setActive(id);
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-background/75 backdrop-blur-md">
      <nav
        aria-label="Sections"
        className="nav-scroll mx-auto hidden max-w-5xl justify-center gap-6 overflow-x-auto px-5 py-4 sm:flex"
      >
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

      <div className="mx-auto flex max-w-5xl items-center justify-end px-5 py-3 sm:hidden">
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
          className="flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors hover:border-accent hover:text-accent"
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-nav"
            aria-label="Sections"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-full border-t border-line bg-background sm:hidden"
          >
            <ul className="mx-auto flex max-w-5xl flex-col px-5 py-1">
              {navItems.map((item) => {
                const selected = active === item.id;

                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={selected ? "true" : undefined}
                      onClick={(event) => {
                        event.preventDefault();
                        select(item.id);
                      }}
                      className={`block border-b border-line py-3 text-[12px] uppercase tracking-[0.18em] transition-colors ${
                        selected ? "text-accent" : "text-muted hover:text-secondary"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
