import { Navbar } from "@/components/layout/Navbar";
import { SideRail } from "@/components/layout/SideRail";
import { VerticalEmail } from "@/components/layout/VerticalEmail";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Intro } from "@/components/sections/Intro";
import { Projects } from "@/components/sections/Projects";
import { Volunteering } from "@/components/sections/Volunteering";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export function SiteShell() {
  return (
    <div>
      <a
        href="#intro"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-accent focus:px-3 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <Navbar />
      <main className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <Intro />
        <About />
        <Education />
        <Projects />
        <Volunteering />
        <Contact />
        <footer className="border-t border-line py-8 text-center text-xs text-muted">
          Replace the placeholder copy, photograph, and resume before you share this site.
        </footer>
      </main>
      <SideRail />
      <VerticalEmail />
      <ScrollProgress />
    </div>
  );
}
