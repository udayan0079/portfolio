import { motion } from 'framer-motion';
import { Calendar, GraduationCap, Languages, MapPin } from 'lucide-react';
import { EDUCATION_INFO } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section id="education" className="relative px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Education" titleTop="Academic" titleBottom="Pathway." />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0c1018]/90 p-6 transition-colors hover:border-sky-400/30 sm:p-9"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-start">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-400/10 text-sky-300 transition-transform duration-300 group-hover:scale-105">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-zinc-100 sm:text-2xl">
                  {EDUCATION_INFO.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-sky-300/90 sm:text-base">
                  {EDUCATION_INFO.institution}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-4 font-mono text-xs text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {EDUCATION_INFO.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {EDUCATION_INFO.period}
                  </span>
                </div>
              </div>
            </div>

            <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 font-mono text-xs text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span>{EDUCATION_INFO.status}</span>
            </div>
          </div>

          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-zinc-300/85 sm:text-base">
            {EDUCATION_INFO.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {EDUCATION_INFO.coursework.map((course) => (
              <span
                key={course}
                className="rounded-lg border border-white/[0.08] bg-[#121722]/85 px-3.5 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-sky-400/35 hover:text-zinc-100"
              >
                {course}
              </span>
            ))}
          </div>

          <div className="mt-6 border-t border-white/[0.08] pt-5">
            <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-sky-400">
              <Languages className="h-3.5 w-3.5" />
              <span>Languages</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {EDUCATION_INFO.languages.map((lang) => (
                <span
                  key={lang.name}
                  className="rounded-lg border border-white/[0.08] bg-[#121722]/85 px-3.5 py-1.5 font-mono text-xs text-zinc-300"
                >
                  <strong className="font-semibold text-zinc-100">{lang.name}:</strong>{' '}
                  {lang.level}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
