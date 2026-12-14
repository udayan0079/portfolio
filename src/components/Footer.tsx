import { ArrowUp, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#06080d] px-5 py-10 sm:px-8 lg:py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <h2 className="text-lg font-bold tracking-tight text-zinc-100 sm:text-xl">
            {PROFILE.fullName}
          </h2>
          <div className="mt-1.5 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>
              {PROFILE.location} · {PROFILE.timezone}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs tracking-wider text-zinc-300 transition-all hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-white"
          >
            <Github className="h-3.5 w-3.5" />
            <span>GITHUB</span>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs tracking-wider text-zinc-300 transition-all hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-white"
          >
            <Linkedin className="h-3.5 w-3.5" />
            <span>LINKEDIN</span>
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs tracking-wider text-zinc-300 transition-all hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-white"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>EMAIL</span>
          </a>

          <a
            href={PROFILE.resumePdfUrl}
            download="Md_Muhaiminur_Rahman_Udayan_CV.pdf"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs tracking-wider text-zinc-300 transition-all hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-white"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>RESUME</span>
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/25 bg-sky-400/10 px-3.5 py-2 font-mono text-xs tracking-wider text-sky-300 transition-all hover:-translate-y-0.5 hover:bg-sky-400 hover:text-slate-950"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
