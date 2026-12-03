"use client";

import { projects, type Project } from "@/data/projects";
import { padIndex } from "@/lib/utils";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useState, type KeyboardEvent } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function ProjectCarousel({ items = projects }: { items?: Project[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const total = items.length;
  const project = items[index];

  const goTo = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= total || nextIndex === index) {
        return;
      }

      setDirection(nextIndex > index ? 1 : -1);
      setIndex(nextIndex);
    },
    [index, total],
  );

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(index + 1);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(index - 1);
    }
  };

  if (!project) {
    return <p className="mt-10 text-secondary">Add a project in data/projects.ts.</p>;
  }

  return (
    <div
      className="mt-10 outline-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="Projects"
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <p className="sr-only">Use the previous and next buttons, or the left and right arrow keys.</p>
      <div className="sr-only" aria-live="polite">
        Project {index + 1} of {total}: {project.title}
      </div>

      <div className="overflow-hidden">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.article
            key={project.slug}
            custom={direction}
            initial={
              reduce
                ? false
                : {
                    opacity: 0,
                    x: direction > 0 ? 36 : -36,
                  }
            }
            animate={{ opacity: 1, x: 0 }}
            exit={
              reduce
                ? undefined
                : {
                    opacity: 0,
                    x: direction > 0 ? -36 : 36,
                  }
            }
            transition={{ duration: reduce ? 0 : 0.45, ease }}
            drag={reduce ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={(_, info) => {
              if (info.offset.x <= -70) {
                goTo(index + 1);
              }

              if (info.offset.x >= 70) {
                goTo(index - 1);
              }
            }}
          >
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <div className="relative aspect-[4/3] overflow-hidden border border-line bg-card">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  priority={index === 0}
                  unoptimized
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent" />
                <p className="absolute top-4 left-4 font-mono text-[11px] tracking-[0.18em] text-accent">
                  Placeholder
                </p>
                <p className="absolute right-4 bottom-4 font-mono text-4xl tracking-tight text-ink/80">
                  {padIndex(index + 1)}
                </p>
              </div>

              <div className="flex flex-col gap-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.18em] text-muted">
                      {padIndex(index + 1)} / {padIndex(total)}
                    </p>
                    <h3 className="mt-2 text-3xl tracking-[-0.04em] text-ink sm:text-4xl">{project.title}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => goTo(index - 1)}
                      disabled={index === 0}
                      aria-label="Previous project"
                      className="flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-line disabled:hover:text-ink"
                    >
                      <ArrowLeft className="size-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goTo(index + 1)}
                      disabled={index === total - 1}
                      aria-label="Next project"
                      className="flex h-11 w-11 items-center justify-center border border-line text-ink transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-line disabled:hover:text-ink"
                    >
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li
                      key={item}
                      className="border border-line px-2.5 py-1 font-mono text-[11px] tracking-wide text-secondary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="text-sm leading-7 text-secondary sm:text-base">{project.summary}</p>

                <ul className="space-y-2">
                  {project.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm leading-6 text-secondary">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-4">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-ink transition-colors hover:text-accent"
                    >
                      GitHub
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ) : null}
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-ink transition-colors hover:text-accent"
                    >
                      Live demo
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      <div className="mt-8 flex items-center gap-2" role="group" aria-label="Choose a project">
        {items.map((item, itemIndex) => {
          const selected = itemIndex === index;

          return (
            <button
              key={item.slug}
              type="button"
              aria-label={`Show project ${itemIndex + 1}: ${item.title}`}
              aria-current={selected ? "true" : undefined}
              onClick={() => goTo(itemIndex)}
              className={`h-1.5 transition-all ${selected ? "w-8 bg-accent" : "w-4 bg-line hover:bg-secondary"}`}
            />
          );
        })}
      </div>
    </div>
  );
}
