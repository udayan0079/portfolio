import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Download, Github, Images, X } from 'lucide-react';
import { PROJECTS, type ProjectItem, type ProjectScreenshot } from '../data/portfolio';

type FilterType = 'all' | 'flutter' | 'web';

export function Projects() {
  const [filter, setFilter] = useState<FilterType>('all');
  const [gallery, setGallery] = useState<{
    shots: ProjectScreenshot[];
    index: number;
    title: string;
  } | null>(null);

  const visible =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const featured = filter === 'all' ? visible.filter((p) => p.featured) : visible;
  const secondary = filter === 'all' ? visible.filter((p) => !p.featured) : [];

  const openProjectGallery = (project: ProjectItem) => {
    const shots =
      project.screenshots && project.screenshots.length > 0
        ? [{ src: project.cover, label: `${project.title} Overview` }, ...project.screenshots]
        : [{ src: project.cover, label: project.title }];
    setGallery({ shots, index: 0, title: project.title });
  };

  const tabs: { key: FilterType; label: string }[] = [
    { key: 'all', label: `All (${PROJECTS.length})` },
    { key: 'flutter', label: 'Flutter Apps' },
    { key: 'web', label: 'Web Apps' },
  ];

  return (
    <section id="projects" className="border-t border-white/[0.06] px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
              Projects
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Selected Flutter mobile applications and web tools from my GitHub.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {tabs.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'border border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Showcase Rows (Alternating clean layout, zero card overlap) */}
        <div className="space-y-8">
          {featured.map((project, idx) => {
            const reverseOnDesktop = filter === 'all' && idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="group grid grid-cols-1 items-center gap-7 rounded-2xl border border-white/[0.08] bg-[#111216] p-5 transition-colors hover:border-white/[0.16] sm:p-7 lg:grid-cols-12 lg:gap-10"
              >
                <div
                  className={`lg:col-span-7 ${
                    reverseOnDesktop ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => openProjectGallery(project)}
                    aria-label={`Preview ${project.title} visuals`}
                    className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0b0c10] text-left"
                  >
                    <img
                      src={project.cover}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                    {project.screenshots && (
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-sm transition-opacity md:opacity-0 md:group-hover:opacity-100">
                        <Images className="h-3 w-3" />
                        <span>{project.screenshots.length} screens</span>
                      </span>
                    )}
                  </button>
                </div>

                <div
                  className={`flex flex-col justify-between lg:col-span-5 ${
                    reverseOnDesktop ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs text-zinc-500">
                      <span className="text-zinc-300">{project.number}</span>
                      <span>/</span>
                      <span>{project.kindLabel}</span>
                    </div>

                    <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-zinc-50 sm:text-[28px]">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.releaseUrl && (
                      <a
                        href={project.releaseUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3.5 py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-white"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>{project.releaseLabel ?? 'APK'}</span>
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                    {project.screenshots && (
                      <button
                        type="button"
                        onClick={() => openProjectGallery(project)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100"
                      >
                        <span>Screens</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Additional Builds (Clean 3-Column Bento Grid) */}
        {secondary.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {secondary.map((project) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111216] p-5 transition-colors hover:border-white/[0.16]"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => openProjectGallery(project)}
                    aria-label={`Preview ${project.title}`}
                    className="block aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0b0c10]"
                  >
                    <img
                      src={project.cover}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-zinc-500">
                    <span>{project.kindLabel}</span>
                    <span>{project.number}</span>
                  </div>

                  <h3 className="mt-1.5 text-lg font-bold tracking-tight text-zinc-100">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 border-t border-white/[0.07] pt-3.5 text-xs font-medium">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-blue-400 transition-colors hover:text-blue-300"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Gallery Modal */}
      <AnimatePresence>
        {gallery && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setGallery(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-fit max-w-[94vw] flex-col items-center rounded-2xl border border-white/15 bg-[#111216] p-4 sm:p-5"
            >
              <div className="mb-3 flex w-full items-center justify-between gap-6">
                <div>
                  <p className="font-mono text-[11px] text-zinc-400">
                    {gallery.title} · {gallery.index + 1} / {gallery.shots.length}
                  </p>
                  <p className="text-sm font-semibold text-zinc-100">
                    {gallery.shots[gallery.index].label}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setGallery(null)}
                  aria-label="Close gallery"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-zinc-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 sm:gap-3">
                {gallery.shots.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setGallery((prev) =>
                        prev
                          ? { ...prev, index: (prev.index - 1 + prev.shots.length) % prev.shots.length }
                          : null,
                      )
                    }
                    aria-label="Previous image"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-300 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                )}

                <div className="max-h-[72vh] overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0c]">
                  <img
                    src={gallery.shots[gallery.index].src}
                    alt={gallery.shots[gallery.index].label}
                    className="max-h-[72vh] w-auto object-contain"
                  />
                </div>

                {gallery.shots.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setGallery((prev) =>
                        prev ? { ...prev, index: (prev.index + 1) % prev.shots.length } : null,
                      )
                    }
                    aria-label="Next image"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-300 hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
