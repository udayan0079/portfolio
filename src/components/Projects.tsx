import { useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';
import { SectionHeading } from './SectionHeading';

type FilterType = 'all' | 'flutter' | 'fullstack';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  total: number;
}

function ProjectCard({ project, index, total }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  // Subtle depth scale-down as subsequent sticky cards slide over this card
  const targetScale = 1 - Math.max(0, total - 1 - index) * 0.015;
  const scale = useTransform(scrollYProgress, [0.45, 0.95], [1, targetScale]);
  const mockupY = useTransform(scrollYProgress, [0, 1], [10, -10]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      className="lg:sticky"
      style={{
        top: `${84 + index * 14}px`,
        zIndex: index + 1,
      }}
    >
      <motion.article
        layout
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12, scale: 0.98, transition: { duration: 0.2 } }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
        style={{
          scale,
          backgroundImage: spot.active
            ? `radial-gradient(540px circle at ${spot.x}% ${spot.y}%, rgba(56,189,248,0.09), transparent 58%)`
            : undefined,
        }}
        className="group relative grid grid-cols-1 items-stretch gap-6 overflow-hidden rounded-3xl border border-white/[0.1] bg-[#0c1018] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.75)] transition-colors duration-300 hover:border-sky-400/35 sm:p-7 lg:grid-cols-12 lg:gap-8"
      >
        {/* Top metallic sky hairline sheen */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/45 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Left: Animated UI Mockup */}
        <motion.div style={{ y: mockupY }} className="lg:col-span-5">
          <div className="h-full min-h-[225px] rounded-2xl border border-white/[0.08] bg-[#07090e] p-2.5 transition-all duration-300 group-hover:border-sky-400/25 group-hover:scale-[1.01]">
            <ProjectMockup type={project.mockupType} />
          </div>
        </motion.div>

        {/* Right: Details, Tech Stack, Wipe-hover Links */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-sky-400">
                <span className="inline-block h-px w-4 bg-sky-400 transition-all duration-300 group-hover:w-6" />
                <span>{project.subtitle}</span>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sky-400/30 bg-sky-400/10 font-mono text-xs font-semibold text-sky-300 transition-all duration-300 group-hover:bg-sky-400 group-hover:text-slate-950">
                {project.number}
              </span>
            </div>

            <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-100 sm:text-3xl">
              {project.title}
              <span className="text-sky-400">.</span>
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-zinc-300/85 sm:text-[15px]">
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.highlights.map((hl) => (
                <span
                  key={hl}
                  className="font-mono text-[11px] text-zinc-400 before:mr-1.5 before:text-sky-400 before:content-['•']"
                >
                  {hl}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/[0.08] bg-[#121722] px-3 py-1 font-mono text-xs text-zinc-300 transition-colors duration-200 group-hover:border-sky-400/25"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-xl border border-sky-400 bg-sky-400/10 px-4 py-2 font-mono text-xs font-semibold text-sky-300 transition-colors hover:text-slate-950"
              >
                <span className="pointer-events-none absolute -left-[15%] top-0 h-full w-[130%] -translate-x-full rounded-r-full bg-sky-400 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover/btn:translate-x-0" />
                <span className="relative z-10">Live Project</span>
                <ArrowUpRight className="relative z-10 h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-xs font-medium text-zinc-200 transition-colors hover:border-sky-400/40 hover:text-white"
            >
              <span className="pointer-events-none absolute -left-[15%] top-0 h-full w-[130%] -translate-x-full rounded-r-full bg-white/[0.08] transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover/btn:translate-x-0" />
              <span className="relative z-10">GitHub</span>
              <Github className="relative z-10 h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<FilterType>('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const tabs: { key: FilterType; label: string }[] = [
    { key: 'all', label: `All (${PROJECTS.length})` },
    { key: 'flutter', label: 'Flutter Apps' },
    { key: 'fullstack', label: 'Android & Web' },
  ];

  return (
    <section id="projects" className="relative px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading eyebrow="Projects" titleTop="Selected" titleBottom="Works." />

          <div className="mb-10 flex flex-wrap gap-2 sm:mb-12">
            {tabs.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`relative rounded-full border px-4 py-1.5 font-mono text-xs transition-colors ${
                    active
                      ? 'border-transparent font-semibold text-slate-950'
                      : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:border-sky-400/40 hover:text-zinc-100'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-sky-400"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="space-y-8 lg:space-y-12">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                total={visibleProjects.length}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mt-14 flex justify-center"
        >
          <a
            href={`${PROFILE.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/[0.06] px-5 py-2.5 font-mono text-xs text-sky-300 transition-all hover:border-sky-400 hover:bg-sky-400 hover:text-slate-950"
          >
            <span>Explore all 22 repositories on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
