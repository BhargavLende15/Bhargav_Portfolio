import { personal } from "@/data/personal";
import { ScrollCue } from "@/components/ui/ScrollCue";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { FileText } from "lucide-react";

export function Intro() {
  return (
    <section
      id="intro"
      aria-labelledby="intro-heading"
      className="flex flex-col items-center py-16 text-center sm:py-24"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">{personal.location}</p>
      <p className="mt-6 text-sm uppercase tracking-[0.24em] text-accent">{personal.greeting}</p>
      <h1
        id="intro-heading"
        className="mt-4 max-w-4xl text-[clamp(3.2rem,7vw,6rem)] leading-[0.9] tracking-[-0.055em] text-ink"
      >
        {personal.name}
      </h1>
      <p className="mt-5 max-w-xl text-lg text-secondary sm:text-xl">{personal.tagline}</p>
      <p className="mt-4 max-w-xl text-sm leading-7 text-muted sm:text-base">{personal.intro}</p>

      <div className="mt-8 flex flex-col items-center gap-4 xl:hidden">
        <SocialLinks />
        <a
          href={personal.resumePath}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-11 items-center gap-2 border border-line px-4 text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-accent hover:text-accent"
        >
          <FileText className="size-3.5" aria-hidden="true" />
          {personal.resumeLabel}
        </a>
      </div>

      <ScrollCue target="about" />
    </section>
  );
}
