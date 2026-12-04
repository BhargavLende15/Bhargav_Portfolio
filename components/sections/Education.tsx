import { education } from "@/data/education";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="scroll-mt-20 border-t border-line py-12 sm:py-16"
    >
      <SectionHeading index="02" title="Education" id="education-heading" />
      <ol className="mt-6">
        {education.map((entry, index) => (
          <li key={`${entry.institution}-${entry.period}`} className="border-t border-line">
            <Reveal delay={index * 0.08}>
              <div className="grid gap-2 py-5 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-8 sm:py-6">
                <p className="font-mono text-[11px] tracking-[0.14em] text-accent">{entry.period}</p>
                <div>
                  <h3 className="text-xl tracking-[-0.03em] text-ink sm:text-2xl">{entry.institution}</h3>
                  <p className="mt-1 text-sm text-secondary">
                    {entry.degree}
                    <span className="text-muted"> · </span>
                    {entry.stream}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted whitespace-pre-line">
                    {entry.description}
                  </p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
