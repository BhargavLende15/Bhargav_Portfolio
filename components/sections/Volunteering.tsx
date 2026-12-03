import { volunteering } from "@/data/volunteering";
import { HoverCard } from "@/components/ui/HoverCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Volunteering() {
  return (
    <section
      id="volunteering"
      aria-labelledby="volunteering-heading"
      className="scroll-mt-20 border-t border-line py-12 sm:py-16"
    >
      <SectionHeading index="04" title="Volunteering" id="volunteering-heading" />
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {volunteering.map((entry, index) => (
          <Reveal key={`${entry.organization}-${entry.duration}`} delay={index * 0.06} className="h-full">
            <HoverCard className="flex h-full flex-col border border-line bg-card p-4 transition-colors hover:border-accent/50">
              <div className="flex items-start justify-between gap-3">
                <p className="text-[11px] uppercase tracking-[0.16em] text-accent">{entry.organization}</p>
                <p className="shrink-0 font-mono text-[10px] tracking-[0.08em] text-muted">{entry.duration}</p>
              </div>
              <h3 className="mt-2 text-lg tracking-[-0.03em] text-ink">{entry.position}</h3>
              <p className="mt-2 text-sm leading-6 text-secondary">{entry.description}</p>
              <ul className="mt-3 space-y-1.5">
                {entry.contributions.map((contribution) => (
                  <li key={contribution} className="flex gap-2 text-sm leading-5 text-secondary">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-accent" aria-hidden="true" />
                    <span>{contribution}</span>
                  </li>
                ))}
              </ul>
            </HoverCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
