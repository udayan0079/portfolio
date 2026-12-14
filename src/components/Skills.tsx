import { motion } from 'framer-motion';
import { Code2, Database, Layers, Server, Smartphone, Wrench } from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

const GROUP_ICONS: Record<SkillGroup['icon'], typeof Code2> = {
  code: Code2,
  smartphone: Smartphone,
  layers: Layers,
  server: Server,
  database: Database,
  wrench: Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="relative px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Skills" titleTop="Core" titleBottom="Expertise." />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[group.icon];
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (idx % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3 }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0f1014]/90 p-6 transition-colors duration-300 hover:border-white/20"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="mb-5 flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200 transition-all duration-300 group-hover:scale-105 group-hover:border-white/25 group-hover:text-white">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-zinc-100">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/[0.08] bg-zinc-900/80 px-3 py-1.5 font-mono text-xs text-zinc-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:text-zinc-100"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
