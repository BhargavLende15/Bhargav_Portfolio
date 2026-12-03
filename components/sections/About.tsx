
import { personal } from "@/data/personal";
import { Portrait } from "@/components/ui/Portrait";
import { Reveal } from "@/components/ui/Reveal";
import { RoleCycle } from "@/components/ui/RoleCycle";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-t border-line py-12 sm:py-16"
    >
      <Reveal>
        <SectionHeading
          index="01"
          title="About"
          id="about-heading"
        />

        <div className="mt-8 grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12 xl:grid-cols-[300px_minmax(0,1fr)]">

          {/* Profile Image */}
          <div className="mx-auto w-full max-w-[240px] lg:mx-0 lg:max-w-none">
            <Portrait />
          </div>

          {/* About Content */}
          <div className="min-w-0">
            <p className="text-3xl tracking-[-0.04em] text-ink sm:text-4xl">
              {personal.name}
            </p>

            <p className="mt-2 text-base text-secondary">
              {personal.role}
            </p>

            <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xl tracking-[-0.03em] text-ink">
              <span className="text-muted">
                Working towards
              </span>
              <RoleCycle />
            </p>

            <div className="mt-4">
              {personal.about.map((paragraph, paragraphIndex) => (
                <p
                  key={paragraphIndex}
                  className="mt-3 text-sm leading-7 text-secondary sm:text-[15px]"
                >
                  {paragraph.map((part, partIndex) =>
                    part.accent ? (
                      <span
                        key={partIndex}
                        className="text-accent"
                      >
                        {part.text}
                      </span>
                    ) : (
                      <span key={partIndex}>
                        {part.text}
                      </span>
                    )
                  )}
                </p>
              ))}
            </div>

            <p className="mt-4 text-xs uppercase tracking-[0.16em] text-muted">
              {personal.availability}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
