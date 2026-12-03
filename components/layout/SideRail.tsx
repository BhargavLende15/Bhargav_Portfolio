import { personal } from "@/data/personal";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Download } from "lucide-react";

export function SideRail() {
  return (
    <div className="fixed top-1/2 left-4 z-40 hidden -translate-y-1/2 xl:block">
      <SocialLinks orientation="column" />
      <a
        href={personal.resumePath}
        download
        aria-label="Download resume"
        className="mt-2 flex h-11 w-11 items-center justify-center border border-line text-secondary transition-colors hover:border-accent hover:text-accent"
      >
        <Download className="size-4" aria-hidden="true" />
      </a>
    </div>
  );
}
