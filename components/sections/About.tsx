import { personal } from "@/data/personal";
import { RoleCycle } from "@/components/ui/RoleCycle";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollCue } from "@/components/ui/ScrollCue";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-20 px-6 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
      <Reveal>
        <SectionHeading index="01" title="About" id="about-heading" />
        <p className="mt-10 text-[clamp(3.1rem,7vw,6rem)] leading-[0.88] tracking-[-0.05em] text-ink">
          {personal.name}
        </p>
        <p className="mt-5 text-lg text-secondary sm:text-xl">{personal.role}</p>
        <p className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-2xl tracking-[-0.03em] text-ink sm:text-[2rem]">
          <span className="text-muted">Working toward</span>
          <RoleCycle />
        </p>
        <div className="mt-8 max-w-2xl">
          {personal.about.map((paragraph, paragraphIndex) => (
            <p key={paragraphIndex} className="mt-5 text-[15px] leading-7 text-secondary sm:text-base sm:leading-8">
              {paragraph.map((part, partIndex) =>
                part.accent ? (
                  <span key={partIndex} className="text-accent">
                    {part.text}
                  </span>
                ) : (
                  <span key={partIndex}>{part.text}</span>
                ),
              )}
            </p>
          ))}
        </div>
        <ScrollCue />
      </Reveal>
    </section>
  );
}
