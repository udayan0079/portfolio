import { EDUCATION_INFO, STACK_GROUPS } from '../data/portfolio';

export function About() {
  return (
    <section id="about" className="border-t border-white/[0.06] px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: About & Education */}
        <div className="lg:col-span-6">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
            About
          </h2>

          <div className="mt-5 space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
            <p>
              I&apos;m a Computer Science &amp; Engineering student at{' '}
              <span className="text-zinc-200">{EDUCATION_INFO.institution}</span> focusing on
              cross-platform mobile development with Flutter and Dart.
            </p>
            <p>
              I enjoy taking apps from initial architecture to signed release builds — working with
              Clean Architecture, Provider state management, Cloud Firestore real-time sync, REST
              APIs, and local SQLite persistence.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#111216] p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-sm font-semibold text-zinc-100">{EDUCATION_INFO.degree}</h3>
              <span className="font-mono text-xs text-zinc-400">{EDUCATION_INFO.period}</span>
            </div>
            <p className="mt-1 text-sm text-zinc-400">
              {EDUCATION_INFO.institution} · {EDUCATION_INFO.location}
            </p>

            <div className="mt-4 border-t border-white/[0.07] pt-4">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Languages
              </span>
              <p className="mt-1.5 text-xs text-zinc-300">
                {EDUCATION_INFO.languages
                  .map((l) => `${l.name} (${l.level})`)
                  .join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Clean Typographic Tech Stack */}
        <div className="lg:col-span-6">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
            Technical Stack
          </h2>

          <div className="mt-5 divide-y divide-white/[0.07] border-t border-b border-white/[0.07]">
            {STACK_GROUPS.map((group) => (
              <div
                key={group.label}
                className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline"
              >
                <span className="font-mono text-xs text-zinc-400 sm:col-span-4">
                  {group.label}
                </span>
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-zinc-200 sm:col-span-8">
                  {group.items.map((item, idx) => (
                    <span key={item}>
                      {item}
                      {idx < group.items.length - 1 && (
                        <span className="ml-3 text-zinc-700">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
