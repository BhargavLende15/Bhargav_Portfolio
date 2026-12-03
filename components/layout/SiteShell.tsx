import { Navbar } from "@/components/layout/Navbar";
import { ProfilePanel } from "@/components/layout/ProfilePanel";
import { VerticalEmail } from "@/components/layout/VerticalEmail";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Projects } from "@/components/sections/Projects";
import { Volunteering } from "@/components/sections/Volunteering";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export function SiteShell() {
  return (
    <div className="lg:flex lg:h-dvh lg:overflow-hidden">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:bg-accent focus:px-3 focus:py-2 focus:text-background"
      >
        Skip to content
      </a>
      <ProfilePanel />
      <div id="content-scroll" className="min-w-0 lg:h-dvh lg:flex-1 lg:overflow-y-auto lg:scroll-smooth">
        <Navbar />
        <main className="pr-0 lg:pr-12">
          <About />
          <Education />
          <Projects />
          <Volunteering />
          <Contact />
          <footer className="border-t border-line px-6 py-8 text-xs text-muted sm:px-10 lg:px-14">
            Replace the placeholder copy, photograph, and resume before you share this site.
          </footer>
        </main>
      </div>
      <VerticalEmail />
      <ScrollProgress />
    </div>
  );
}
