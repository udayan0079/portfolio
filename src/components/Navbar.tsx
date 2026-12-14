import { useState } from 'react';
import { Github, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-3 left-0 right-0 z-50 flex flex-col items-center px-4 sm:px-6">
      <div className="flex w-full max-w-6xl items-center justify-between rounded-full border border-white/10 bg-[#0d0e12]/80 px-4 py-2 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)] sm:px-5">
        <a
          href="#home"
          className="group relative inline-flex flex-col text-lg font-extrabold tracking-tight text-zinc-100"
        >
          <span>{PROFILE.brand}</span>
          <span className="h-[2px] w-full origin-left bg-zinc-400 transition-transform duration-300 group-hover:scale-x-100" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-white/[0.06] bg-zinc-950/60 p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 lg:px-4 lg:text-sm ${
                  isActive
                    ? 'border border-white/20 bg-zinc-800/80 text-zinc-100 shadow-sm'
                    : 'border border-transparent text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-200 transition-all hover:border-white/30 hover:bg-white/10 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-200 transition-colors hover:border-white/30 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mt-2 w-full max-w-sm rounded-2xl border border-white/10 bg-[#101115]/95 p-3 backdrop-blur-xl shadow-2xl md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-zinc-800 text-zinc-100'
                      : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
