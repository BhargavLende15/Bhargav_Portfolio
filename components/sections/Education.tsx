import { education } from "@/data/education";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-20 border-t border-line px-6 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24"
    >
      <SectionHeading index="02" title="Education" id="education-heading" />
      <ol className="relative mt-12">
        <span className="absolute top-2 bottom-2 left-[6px] w-px bg-line" aria-hidden="true" />
        {education.map((entry, index) => (
          <li key={`${entry.institution}-${entry.period}`}>
            <Reveal delay={index * 0.08}>
              <div className="grid grid-cols-[16px_minmax(0,1fr)] gap-5 pb-12">
                <span
                  className="relative z-10 mt-1.5 h-3.5 w-3.5 rounded-full border border-accent bg-background shadow-[0_0_16px_rgba(197,243,107,0.45)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[11px] tracking-[0.16em] text-accent">{entry.period}</p>
                  <h3 className="mt-2 text-2xl tracking-[-0.03em] text-ink sm:text-3xl">{entry.institution}</h3>
                  <p className="mt-2 text-sm text-secondary sm:text-base">
                    {entry.degree}
                    <span className="text-muted"> · </span>
                    {entry.stream}
                  </p>
                  <p className="mt-3 max-w-xl text-sm leading-7 text-muted">{entry.description}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
