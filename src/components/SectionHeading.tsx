interface SectionHeadingProps {
  eyebrow: string;
  titleTop: string;
  titleBottom: string;
}

/**
 * Shared two-line display heading with monospace eyebrow, matching the reference layout
 * using a clean monochrome white + cool zinc palette.
 */
export function SectionHeading({ eyebrow, titleTop, titleBottom }: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-12">
      <div className="mb-3 flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
        <span className="inline-block h-px w-5 bg-zinc-500" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-4xl font-black uppercase leading-[0.98] tracking-tight sm:text-5xl lg:text-6xl">
        <span className="block text-zinc-100">{titleTop}</span>
        <span className="block text-zinc-500">{titleBottom}</span>
      </h2>
    </div>
  );
}
