import { personal } from "@/data/personal";

export function VerticalEmail() {
  return (
    <a
      href={`mailto:${personal.email}`}
      className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 text-[11px] normal-case tracking-[0.28em] text-muted transition-colors hover:text-accent xl:block"
      style={{ writingMode: "vertical-rl" }}
    >
      {personal.email.toLowerCase()}
    </a>
  );
}
