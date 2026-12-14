import { useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, mx: 50, my: 50 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: Number((-(py - 0.5) * 10).toFixed(2)),
      rotateY: Number(((px - 0.5) * 10).toFixed(2)),
      mx: Math.round(px * 100),
      my: Math.round(py * 100),
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0, mx: 50, my: 50 });

  const socials = [
    { label: 'GitHub', href: PROFILE.github, icon: Github },
    { label: 'LinkedIn', href: PROFILE.linkedin, icon: Linkedin },
    { label: 'Telegram', href: PROFILE.telegram, icon: Send },
    { label: 'Email', href: `mailto:${PROFILE.email}`, icon: Mail },
  ];

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100vh-3rem)] items-center justify-center px-5 pt-28 pb-16 sm:px-8 lg:pt-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: 3D-tilt glass profile card with breathing sky ambient aura */}
        <motion.div
          initial={{ opacity: 0, x: -36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-2 mx-auto w-full max-w-[340px] sm:max-w-[360px] lg:order-1 lg:col-span-5"
          style={{ perspective: '1000px' }}
        >
          <motion.div
            animate={{ opacity: [0.16, 0.28, 0.16], scale: [0.96, 1.04, 0.96] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -inset-4 -z-10 rounded-full bg-sky-400/20 blur-[70px]"
          />

          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
            style={{
              transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
              backgroundImage: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(56,189,248,0.12), transparent 58%)`,
            }}
            className="relative rounded-2xl border border-white/10 bg-[#0e121b]/85 p-4 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.6)] sm:p-5"
          >
            <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-xl border border-white/10 bg-zinc-950">
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.fullName}
                className="h-full w-full object-cover object-[50%_20%] contrast-[1.04] brightness-[0.95] transition-transform duration-500 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090e]/85 via-transparent to-sky-400/[0.06]" />
            </div>

            <div className="mt-4 flex flex-col gap-3 px-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold tracking-tight text-sky-400">
                    {PROFILE.fullName}
                  </h2>
                  <p className="text-xs font-medium text-zinc-300/80 sm:text-sm">
                    {PROFILE.role}
                  </p>
                </div>
                <a
                  href="#contact"
                  aria-label="Jump to contact section"
                  className="mt-0.5 text-zinc-400 transition-transform duration-200 hover:translate-x-0.5 hover:-translate-y-0.5 hover:text-sky-300"
                >
                  <ArrowUpRight className="h-5 w-5" />
                </a>
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-1.5">
                  {socials.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noreferrer' : undefined}
                      aria-label={label}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300 transition-all hover:-translate-y-0.5 hover:border-sky-400/50 hover:text-sky-300"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="inline-flex shrink-0 items-center rounded-full border border-sky-400/35 bg-sky-400/10 px-3.5 py-1.5 text-xs font-semibold text-sky-300 transition-all hover:bg-sky-400 hover:text-slate-950"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Hero Headline & CTAs with staggered reveal */}
        <div className="order-1 lg:order-2 lg:col-span-7 lg:pl-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/[0.06] px-3.5 py-1 font-mono text-xs uppercase tracking-[0.18em] text-sky-300"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            <span>Hello, I&apos;m {PROFILE.shortName}</span>
          </motion.div>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl font-black leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl"
          >
            <span className="block text-zinc-100">{PROFILE.headlineTop}</span>
            <span className="block text-sky-400">{PROFILE.headlineBottom}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-sm leading-relaxed text-zinc-300/85 sm:text-base lg:text-lg"
          >
            {PROFILE.heroBio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3.5 sm:flex-row"
          >
            <a
              href={PROFILE.resumePdfUrl}
              download="Md_Muhaiminur_Rahman_Udayan_CV.pdf"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl border border-sky-400 bg-sky-400/10 px-6 py-3 font-mono text-sm font-semibold text-white shadow-[0_0_24px_rgba(56,189,248,0.16)] transition-colors duration-300 hover:text-slate-950 active:scale-[0.98]"
            >
              <span className="pointer-events-none absolute -left-[15%] top-0 h-full w-[130%] -translate-x-full rounded-r-full bg-sky-400 transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-x-0" />
              <span className="relative z-10">Resume</span>
              <Download className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl border border-white/15 bg-white/[0.02] px-6 py-3 font-mono text-sm font-medium text-zinc-200 transition-colors duration-300 hover:border-sky-400/40 hover:text-white active:scale-[0.98]"
            >
              <span className="pointer-events-none absolute -left-[15%] top-0 h-full w-[130%] -translate-x-full rounded-r-full bg-white/[0.07] transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:translate-x-0" />
              <span className="relative z-10">Contact Me</span>
              <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
