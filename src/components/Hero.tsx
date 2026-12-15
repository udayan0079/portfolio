import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  const socials = [
    { label: 'GitHub', href: PROFILE.github, icon: Github },
    { label: 'LinkedIn', href: PROFILE.linkedin, icon: Linkedin },
    { label: 'Telegram', href: PROFILE.telegram, icon: Send },
    { label: 'Email', href: `mailto:${PROFILE.email}`, icon: Mail },
  ];

  return (
    <section id="home" className="relative px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="lg:col-span-7"
        >
          <div className="mb-5 flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5 text-zinc-300">
              <MapPin className="h-3.5 w-3.5 text-blue-400" />
              {PROFILE.location}
            </span>
            <span className="text-zinc-700">/</span>
            <span>{PROFILE.role}</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-50 sm:text-5xl lg:text-[52px] lg:leading-[1.1]">
            {PROFILE.fullName}
          </h1>

          <p className="mt-4 text-lg font-medium text-zinc-300 sm:text-xl">
            {PROFILE.headline}
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {PROFILE.heroBio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-white"
            >
              <span>See my work</span>
              <ArrowDown className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.resumePdfUrl}
              download="Md_Muhaiminur_Rahman_Udayan_CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.06] hover:text-white"
            >
              <span>Download CV</span>
              <ArrowUpRight className="h-4 w-4 text-zinc-400" />
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4 border-t border-white/[0.07] pt-6">
            <span className="font-mono text-xs text-zinc-500">Links</span>
            <div className="flex items-center gap-2.5">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-zinc-400 transition-colors hover:border-white/25 hover:text-zinc-100"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
          className="mx-auto w-full max-w-[320px] sm:max-w-[340px] lg:col-span-5 lg:ml-auto"
        >
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111216] p-3">
            <div className="aspect-[4/4.6] overflow-hidden rounded-xl bg-zinc-900">
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.fullName}
                className="h-full w-full object-cover object-[50%_20%]"
              />
            </div>
            <div className="mt-3 flex items-center justify-between px-1 pb-0.5 text-xs">
              <span className="font-medium text-zinc-200">B.Sc. in CSE · BUBT</span>
              <span className="font-mono text-zinc-400">Open to work</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
