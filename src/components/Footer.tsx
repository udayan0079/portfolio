import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-zinc-500 sm:flex-row">
        <p>
          {PROFILE.fullName} · {PROFILE.location}
        </p>

        <div className="flex items-center gap-5">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-zinc-200">
            GitHub
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-zinc-200">
            LinkedIn
          </a>
          <a href={PROFILE.resumePdfUrl} target="_blank" rel="noreferrer" className="hover:text-zinc-200">
            Resume
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1 text-zinc-300 hover:text-white"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
