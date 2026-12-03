type SectionHeadingProps = {
  index: string;
  title: string;
  id?: string;
};

export function SectionHeading({ index, title, id }: SectionHeadingProps) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-[11px] tracking-[0.22em] text-accent">{index}</span>
      <span className="h-px w-10 bg-line" aria-hidden="true" />
      <h2 id={id} className="text-[12px] uppercase tracking-[0.24em] text-secondary">
        {title}
      </h2>
    </div>
  );
}
