import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Github,
  Images,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem, type ProjectScreenshot } from '../data/portfolio';

type FilterKey = 'all' | 'flutter' | 'web';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'flutter', label: 'Applications' },
  { key: 'web', label: 'Web development' },
];

export function PortfolioTab() {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selectOpen, setSelectOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const openProjectSheet = (project: ProjectItem) => {
    setActiveProject(project);
    setSlideIdx(0);
  };

  const slides: ProjectScreenshot[] = activeProject
    ? activeProject.screenshots && activeProject.screenshots.length > 0
      ? [{ src: activeProject.cover, label: 'Cover' }, ...activeProject.screenshots]
      : [{ src: activeProject.cover, label: activeProject.title }]
    : [];

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
      if (e.key === 'ArrowRight' && slides.length > 1) {
        setSlideIdx((i) => (i + 1) % slides.length);
      }
      if (e.key === 'ArrowLeft' && slides.length > 1) {
        setSlideIdx((i) => (i - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeProject, slides.length]);

  const activeFilterLabel = FILTERS.find((f) => f.key === filter)?.label ?? 'All';

  return (
    <div className="animate-tab-fade">
      <header>
        <h2 className="article-title text-2xl font-semibold tracking-tight text-[#fafafa] sm:text-[32px]">
          Portfolio
        </h2>
      </header>

      {/* Desktop Filter Buttons matching reference */}
      <ul className="mt-6 mb-7 hidden flex-wrap items-center gap-6 md:flex">
        {FILTERS.map((item) => {
          const active = filter === item.key;
          return (
            <li key={item.key}>
              <button
                type="button"
                onClick={() => setFilter(item.key)}
                className={`text-[15px] font-normal transition-colors ${
                  active ? 'text-[#ffdb70]' : 'text-[#d6d6d6] hover:text-[#d6d6d6]/70'
                }`}
              >
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Mobile Select Dropdown matching reference */}
      <div className="relative mt-5 mb-6 md:hidden">
        <button
          type="button"
          onClick={() => setSelectOpen((o) => !o)}
          className="flex w-full items-center justify-between rounded-[14px] border border-[#383838] bg-[#1e1e1f] px-4 py-3 text-sm font-light text-[#d6d6d6]"
        >
          <span>{activeFilterLabel}</span>
          <ChevronDown
            className={`h-4 w-4 text-[#d6d6d6] transition-transform duration-200 ${
              selectOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {selectOpen && (
          <ul className="absolute top-[calc(100%+6px)] right-0 left-0 z-30 rounded-[14px] border border-[#383838] bg-[#1e1e1f] p-1.5 shadow-[0_16px_30px_rgba(0,0,0,0.4)]">
            {FILTERS.map((item) => (
              <li key={item.key}>
                <button
                  type="button"
                  onClick={() => {
                    setFilter(item.key);
                    setSelectOpen(false);
                  }}
                  className={`w-full rounded-[8px] px-3 py-2 text-left text-sm font-light transition-colors hover:bg-[#2b2b2c] ${
                    filter === item.key ? 'text-[#ffdb70]' : 'text-[#d6d6d6]'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* 3-Column Reference Card Grid */}
      <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visibleProjects.map((project) => (
          <li key={project.id}>
            <div className="content-card group flex h-full flex-col rounded-[16px] p-3 shadow-[0_25px_50px_rgba(0,0,0,0.16)]">
              <button
                type="button"
                onClick={() => openProjectSheet(project)}
                aria-label={`View ${project.title}`}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#141416] text-left"
              >
                <img
                  src={project.cover}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                />

                {/* Subtle bottom dark gradient overlay on hover */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Gold Pill Action matching aakashrajbanshi.com.np */}
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#ffdb70] px-3 py-1.5 text-xs font-semibold text-[#121212] shadow-md transition-all duration-300 md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                  <Eye className="h-3.5 w-3.5" />
                  <span>View Project</span>
                </span>

                {project.screenshots && (
                  <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/70 px-2 py-0.5 text-[11px] font-medium text-[#fafafa] backdrop-blur-sm">
                    <Images className="h-3 w-3 text-[#ffdb70]" />
                    <span>{project.screenshots.length}</span>
                  </span>
                )}
              </button>

              <div className="mt-3.5 flex flex-1 flex-col justify-between px-1 pb-1">
                <div>
                  <button
                    type="button"
                    onClick={() => openProjectSheet(project)}
                    className="text-left text-[15px] font-semibold leading-snug text-[#fafafa] transition-colors group-hover:text-[#ffdb70]"
                  >
                    {project.title}
                  </button>
                  <p className="mt-0.5 text-xs font-light text-[#d6d6d6]/70">
                    {project.shortCategory} · {project.kindLabel}
                  </p>
                  <p className="mt-2 line-clamp-2 text-[13px] font-light leading-relaxed text-[#d6d6d6]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-[16px] border border-[#383838] bg-[#1e1e1f] px-2.5 py-1 text-[11px] font-light text-[#d6d6d6]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Slide-Over Detail Sheet (inspired by reference side-sheet + gallery viewer) */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="relative z-10 flex h-full w-full max-w-[460px] flex-col overflow-y-auto border-l border-[#383838] bg-[#1e1e1f] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.6)] sm:p-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#383838] pb-4">
                <div>
                  <span className="text-xs font-medium text-[#ffdb70]">
                    Project {activeProject.number} · {activeProject.kindLabel}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2b2b2c] text-[#d6d6d6] transition-colors hover:bg-[#383838] hover:text-[#ffdb70]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Active Image Preview Stage */}
              <div className="mt-5">
                <div className="relative overflow-hidden rounded-[14px] border border-[#383838] bg-[#121212]">
                  <img
                    src={slides[slideIdx]?.src}
                    alt={slides[slideIdx]?.label ?? activeProject.title}
                    className="h-[250px] w-full object-contain sm:h-[290px]"
                  />

                  {slides.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setSlideIdx((i) => (i - 1 + slides.length) % slides.length)
                        }
                        aria-label="Previous image"
                        className="absolute top-1/2 left-2.5 -translate-y-1/2 rounded-full bg-black/70 p-1.5 text-white transition-colors hover:text-[#ffdb70]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setSlideIdx((i) => (i + 1) % slides.length)}
                        aria-label="Next image"
                        className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full bg-black/70 p-1.5 text-white transition-colors hover:text-[#ffdb70]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>

                {slides.length > 1 && (
                  <div className="mt-3">
                    <p className="mb-2 text-xs text-[#d6d6d6]/75">
                      {slides[slideIdx]?.label} ({slideIdx + 1}/{slides.length})
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {slides.map((s, idx) => (
                        <button
                          key={s.src}
                          type="button"
                          onClick={() => setSlideIdx(idx)}
                          className={`rounded-lg border px-2.5 py-1 text-[11px] transition-colors ${
                            idx === slideIdx
                              ? 'border-[#ffdb70] bg-[#ffdb70]/15 text-[#ffdb70]'
                              : 'border-[#383838] bg-[#202022] text-[#d6d6d6] hover:border-[#ffdb70]/40'
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <p className="mt-5 text-sm font-light leading-relaxed text-[#d6d6d6]">
                {activeProject.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#383838] bg-[#202022] px-3 py-1 text-xs text-[#fafafa]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-end gap-3 border-t border-[#383838] pt-5">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#383838] bg-[#202022] px-4 text-xs font-medium text-[#fafafa] transition-colors hover:border-[#ffdb70]/50 hover:text-[#ffdb70]"
                >
                  <Github className="h-4 w-4" />
                  <span>Source Code</span>
                </a>

                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#ffdb70] px-4 text-xs font-semibold text-[#121212] transition-opacity hover:opacity-90"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}

                {activeProject.releaseUrl && (
                  <a
                    href={activeProject.releaseUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#ffdb70] px-4 text-xs font-semibold text-[#121212] transition-opacity hover:opacity-90"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{activeProject.releaseLabel ?? 'Download APK'}</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
