import { ProjectCarousel } from "@/components/ui/ProjectCarousel";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-t border-line py-12 sm:py-16"
    >
      <SectionHeading index="03" title="Projects" id="projects-heading" />
      <p className="mt-6 max-w-2xl text-sm leading-7 text-secondary sm:text-base">
        
      </p>
      <ProjectCarousel />
    </section>
  );
}
