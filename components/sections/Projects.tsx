import { ProjectCarousel } from "@/components/ui/ProjectCarousel";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-t border-line px-6 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24"
    >
      <SectionHeading index="03" title="Projects" id="projects-heading" />
      <p className="mt-6 max-w-2xl text-sm leading-7 text-secondary sm:text-base">
        Four sample slides show the carousel. They are layout placeholders, not a record of finished work. Edit{" "}
        <span className="text-ink">data/projects.ts</span> when you are ready to add your own.
      </p>
      <ProjectCarousel />
    </section>
  );
}
