import { useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';
import { SectionHeading } from './SectionHeading';

type FilterType = 'all' | 'flutter' | 'fullstack';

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
                  className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-all ${
                    active
                      ? 'border-zinc-200 bg-zinc-100 font-semibold text-zinc-950'
                      : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-zinc-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group grid grid-cols-1 items-stretch gap-6 rounded-3xl border border-white/[0.08] bg-[#0f1014]/90 p-5 transition-all duration-300 hover:border-white/20 sm:p-7 lg:grid-cols-12 lg:gap-8"
            >
              {/* Left: Clean Minimal UI Mockup */}
              <div className="lg:col-span-5">
                <div className="h-full min-h-[220px] rounded-2xl border border-white/[0.08] bg-[#090a0d] p-2.5 transition-transform duration-300 group-hover:-translate-y-0.5">
                  <ProjectMockup type={project.mockupType} />
                </div>
              </div>

              {/* Right: Details, Tech Stack, Links */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                      <span className="inline-block h-px w-4 bg-zinc-500" />
                      <span>{project.subtitle}</span>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] font-mono text-xs font-semibold text-zinc-300">
                      {project.number}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-100 sm:text-3xl">
                    {project.title}
                    <span className="text-zinc-500">.</span>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="font-mono text-[11px] text-zinc-400 before:mr-1.5 before:text-zinc-600 before:content-['•']"
                      >
                        {hl}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/[0.08] bg-zinc-900/90 px-3 py-1 font-mono text-xs text-zinc-300"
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
                      className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-100 px-4 py-2 font-mono text-xs font-semibold text-zinc-950 transition-colors hover:bg-white"
                    >
                      <span>Live Project</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-xs font-medium text-zinc-200 transition-colors hover:border-white/35 hover:bg-white/[0.08] hover:text-white"
                  >
                    <span>GitHub</span>
                    <Github className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href={`${PROFILE.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-5 py-2.5 font-mono text-xs text-zinc-300 transition-all hover:border-white/30 hover:text-white"
          >
            <span>Explore all 22 repositories on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
