import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Cpu, GraduationCap, Layers, Play, Rocket, Terminal } from 'lucide-react';
import {
  ABOUT_CODE_LINES,
  ABOUT_TERMINAL_OUTPUT,
  BENTO_CARDS,
} from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const BENTO_ICONS = {
  graduation: GraduationCap,
  layers: Layers,
  cpu: Cpu,
  rocket: Rocket,
};

export function About() {
  const [copied, setCopied] = useState(false);
  const [hasRun, setHasRun] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(ABOUT_CODE_LINES.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="about" className="relative px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="About Me" titleTop="The Person" titleBottom="Behind It." />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-white/[0.08] bg-[#0e0f13]/80 p-5 backdrop-blur-sm sm:p-8"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: Interactive Dart Code Editor Window */}
            <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#090a0d] lg:col-span-7">
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#101217] px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-500" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
                  </div>
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-xs text-zinc-300">
                    aboutMe.dart
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setHasRun((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-zinc-100 px-3 py-1 font-mono text-xs font-semibold text-zinc-950 transition-all hover:bg-white active:scale-95"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    <span>{hasRun ? 'Hide Output' : 'Run'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copy code snippet"
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-400 transition-colors hover:border-white/25 hover:text-zinc-100"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-zinc-100" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-[13px]">
                {ABOUT_CODE_LINES.map((line, idx) => (
                  <div key={idx} className="flex gap-4">
                    <span className="w-5 shrink-0 select-none text-right text-zinc-600">
                      {idx + 1}
                    </span>
                    <span className="whitespace-pre text-zinc-300">
                      {line.includes(':') ? (
                        <>
                          <span className="text-zinc-400">{line.split(':')[0]}:</span>
                          <span className="text-zinc-100">{line.slice(line.indexOf(':') + 1)}</span>
                        </>
                      ) : line.startsWith('final') ? (
                        <>
                          <span className="text-zinc-500">final </span>
                          <span className="text-zinc-100">{line.replace('final ', '')}</span>
                        </>
                      ) : (
                        <span className="text-zinc-200">{line}</span>
                      )}
                    </span>
                  </div>
                ))}
              </div>

              <AnimatePresence>
                {hasRun && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden border-t border-white/10 bg-[#0c0d11]"
                  >
                    <div className="px-4 py-3.5 font-mono text-xs">
                      <div className="mb-2 flex items-center gap-2 text-zinc-400">
                        <Terminal className="h-3.5 w-3.5" />
                        <span>Console Output</span>
                      </div>
                      <div className="space-y-1 text-zinc-300">
                        {ABOUT_TERMINAL_OUTPUT.map((outLine, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.04, duration: 0.25 }}
                            className={i === 0 ? 'text-zinc-500' : 'text-zinc-200'}
                          >
                            {outLine}
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right: 2x2 Bento Info Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
              {BENTO_CARDS.map((card, idx) => {
                const Icon = BENTO_ICONS[card.icon];
                return (
                  <motion.div
                    key={card.eyebrow}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -3 }}
                    className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#13141a]/80 p-5 transition-colors hover:border-white/25"
                  >
                    <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                        {card.eyebrow}
                      </p>
                      <h3 className="mt-1 text-base font-bold text-zinc-100">{card.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {card.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
            <p className="text-sm font-medium text-zinc-300 sm:text-base">
              Ready to build clean, reliable mobile &amp; web products. Let&apos;s make it happen.
            </p>
            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs font-medium text-zinc-100 transition-all hover:border-white/35 hover:bg-zinc-100 hover:text-zinc-950"
            >
              <span>Let&apos;s Talk</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
