import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  titleTop: string;
  titleBottom: string;
}

/**
 * Shared two-line display heading with scroll-triggered reveal and extending eyebrow rule.
 */
export function SectionHeading({ eyebrow, titleTop, titleBottom }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 sm:mb-12"
    >
      <div className="mb-3 flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block h-px w-6 origin-left bg-zinc-400"
        />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-4xl font-black uppercase leading-[0.98] tracking-tight sm:text-5xl lg:text-6xl">
        <span className="block text-zinc-100">{titleTop}</span>
        <span className="block text-zinc-500">{titleBottom}</span>
      </h2>
    </motion.div>
  );
}
