
"use client";

import { useRef } from "react";
import { volunteering } from "@/data/volunteering";
import { HoverCard } from "@/components/ui/HoverCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

export function Volunteering() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const slide = (direction: number) => {
    const container = sliderRef.current;
    if (!container) return;

    const card = container.querySelector<HTMLElement>("[data-card]");
    if (!card) return;

    container.scrollBy({
      left: direction * (card.offsetWidth + 12),
      behavior: "smooth",
    });
  };

  return (
    <section
      id="volunteering"
      aria-labelledby="volunteering-heading"
      className="scroll-mt-20 border-t border-line py-12 sm:py-16"
    >
      <div className="flex items-end justify-between gap-4">
        <SectionHeading
          index="04"
          title="Highlights"
          id="volunteering-heading"
        />

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => slide(-1)}
            aria-label="Previous cards"
            className="flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowLeft className="size-4" />
          </button>

          <button
            type="button"
            onClick={() => slide(1)}
            aria-label="Next cards"
            className="flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>

      <div
        ref={sliderRef}
        className="mt-6 flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {volunteering.map((entry, index) => (
          <div
            key={`${entry.organization}-${entry.duration}`}
            data-card
            className="w-[85%] shrink-0 snap-start sm:w-[calc((100%-12px)/2)] lg:w-[calc((100%-24px)/3)]"
          >
            <Reveal delay={index * 0.06} className="h-full">
              <HoverCard className="flex h-full flex-col border border-line bg-card p-4 transition-colors hover:border-accent/50">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-accent">
                    {entry.organization}
                  </p>
                  <p className="shrink-0 font-mono text-[10px] tracking-[0.08em] text-muted">
                    {entry.duration}
                  </p>
                </div>

                <h3 className="mt-2 text-lg tracking-[-0.03em] text-ink">
                  {entry.position}
                </h3>

                <p className="mt-2 text-sm leading-6 text-secondary">
                  {entry.description}
                </p>

                <ul className="mt-3 space-y-1.5">
                  {entry.contributions.map((contribution) => (
                    <li
                      key={contribution}
                      className="flex gap-2 text-sm leading-5 text-secondary"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 bg-accent" />
                      <span>{contribution}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-4 pt-4">
                  {entry.github && (
                    <a
                      href={entry.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-ink transition-colors hover:text-accent"
                    >
                      GitHub
                      <ArrowUpRight className="size-4" />
                    </a>
                  )}

                  {entry.demo && (
                    <a
                      href={entry.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-ink transition-colors hover:text-accent"
                    >
                      Live Demo
                      <ArrowUpRight className="size-4" />
                    </a>
                  )}

                  {entry.certificate && (
                    <a
                      href={entry.certificate}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-ink transition-colors hover:text-accent"
                    >
                      Certificate
                      <ArrowUpRight className="size-4" />
                    </a>
                  )}
                </div>
              </HoverCard>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
