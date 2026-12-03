import { volunteering } from "@/data/volunteering";
import { HoverCard } from "@/components/ui/HoverCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Volunteering() {
  return (
    <section
      id="volunteering"
      aria-labelledby="volunteering-heading"
      className="scroll-mt-20 border-t border-line px-6 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24"
    >
      <SectionHeading index="04" title="Volunteering" id="volunteering-heading" />
      <div className="mt-12 space-y-4">
        {volunteering.map((entry, index) => (
          <Reveal key={`${entry.organization}-${entry.duration}`} delay={index * 0.06}>
            <HoverCard className="border border-line bg-card p-6 transition-colors hover:border-accent/50 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <p className="text-[11px] uppercase tracking-[0.18em] text-accent">{entry.organization}</p>
                <p className="font-mono text-[11px] tracking-[0.12em] text-muted">{entry.duration}</p>
              </div>
              <h3 className="mt-4 text-2xl tracking-[-0.03em] text-ink">{entry.position}</h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-secondary">{entry.description}</p>
              <ul className="mt-5 space-y-2">
                {entry.contributions.map((contribution) => (
                  <li key={contribution} className="flex gap-3 text-sm leading-6 text-secondary">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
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
