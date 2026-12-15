import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import type { ProjectItem, ProjectScreenshot } from '../data/portfolio';

interface ProjectMockupProps {
  type: ProjectItem['mockupType'];
  thumbnail?: string;
  screenshots?: ProjectScreenshot[];
  onOpenGallery?: (index: number) => void;
}

function ScreenshotStage({
  screenshots,
  onOpenGallery,
}: {
  screenshots: ProjectScreenshot[];
  onOpenGallery?: (index: number) => void;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || screenshots.length <= 1) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % screenshots.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [paused, screenshots.length]);

  const prevIdx = (active - 1 + screenshots.length) % screenshots.length;
  const nextIdx = (active + 1) % screenshots.length;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex h-full min-h-[255px] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#070a11] p-3"
    >
      {/* Subtle studio lighting behind the 3 phone frames */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,0.16),transparent_68%)]" />

      <div className="relative z-10 flex items-center justify-between px-1 font-mono text-[10px]">
        <span className="inline-flex items-center gap-1.5 text-sky-300">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          <span>v2.0.2 · App Screens</span>
        </span>
        {onOpenGallery && (
          <button
            type="button"
            onClick={() => onOpenGallery(active)}
            aria-label="Expand SmartVote screenshots"
            className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/[0.04] px-2 py-0.5 text-[10px] text-zinc-300 transition-colors hover:border-sky-400/45 hover:text-sky-300"
          >
            <Expand className="h-2.5 w-2.5" />
            <span>Zoom</span>
          </button>
        )}
      </div>

      {/* 3-phone studio showcase */}
      <div className="relative z-10 my-2 flex flex-1 items-center justify-center gap-2 sm:gap-3">
        {/* Left recessed screen */}
        <button
          type="button"
          onClick={() => setActive(prevIdx)}
          aria-label={`View ${screenshots[prevIdx].label}`}
          className="hidden h-[178px] w-[86px] shrink-0 -rotate-3 overflow-hidden rounded-[14px] border border-white/15 bg-zinc-950 opacity-70 shadow-lg transition-all duration-300 hover:opacity-95 hover:scale-105 sm:block"
        >
          <img
            src={screenshots[prevIdx].src}
            alt={screenshots[prevIdx].label}
            className="h-full w-full object-cover object-top"
          />
        </button>

        {/* Center hero phone frame */}
        <div
          onClick={() => onOpenGallery?.(active)}
          role={onOpenGallery ? 'button' : undefined}
          tabIndex={onOpenGallery ? 0 : undefined}
          onKeyDown={(e) => {
            if (onOpenGallery && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              onOpenGallery(active);
            }
          }}
          className="relative h-[212px] w-[104px] shrink-0 cursor-pointer overflow-hidden rounded-[18px] border-2 border-sky-400/40 bg-zinc-950 p-[2px] shadow-[0_14px_35px_rgba(0,0,0,0.75)] transition-transform duration-300 hover:scale-[1.03] sm:h-[222px] sm:w-[110px]"
        >
          <div className="h-full w-full overflow-hidden rounded-[14px] bg-white">
            <AnimatePresence mode="wait">
              <motion.img
                key={screenshots[active].src}
                src={screenshots[active].src}
                alt={screenshots[active].label}
                initial={{ opacity: 0.2, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.2, scale: 1.02 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="h-full w-full object-cover object-top"
              />
            </AnimatePresence>
          </div>
        </div>

        {/* Right recessed screen */}
        <button
          type="button"
          onClick={() => setActive(nextIdx)}
          aria-label={`View ${screenshots[nextIdx].label}`}
          className="hidden h-[178px] w-[86px] shrink-0 rotate-3 overflow-hidden rounded-[14px] border border-white/15 bg-zinc-950 opacity-70 shadow-lg transition-all duration-300 hover:opacity-95 hover:scale-105 sm:block"
        >
          <img
            src={screenshots[nextIdx].src}
            alt={screenshots[nextIdx].label}
            className="h-full w-full object-cover object-top"
          />
        </button>
      </div>

      {/* Screen selector pills */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-1">
        {screenshots.map((shot, idx) => {
          const isCurrent = idx === active;
          return (
            <button
              key={shot.label}
              type="button"
              onClick={() => setActive(idx)}
              className={`rounded-full px-2 py-0.5 font-mono text-[10px] transition-all ${
                isCurrent
                  ? 'bg-sky-400 font-semibold text-slate-950'
                  : 'border border-white/10 bg-white/[0.04] text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {shot.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Animated UI preview cards with thumbnail / real screenshot gallery support + continuous subtle live motion.
 */
export function ProjectMockup({ type, thumbnail, screenshots, onOpenGallery }: ProjectMockupProps) {
  if (thumbnail) {
    return (
      <div
        onClick={() => onOpenGallery?.(0)}
        role={onOpenGallery ? 'button' : undefined}
        tabIndex={onOpenGallery ? 0 : undefined}
        onKeyDown={(e) => {
          if (onOpenGallery && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onOpenGallery(0);
          }
        }}
        className="group/thumb relative flex h-full min-h-[255px] w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#07090e]"
      >
        <img
          src={thumbnail}
          alt="Project showcase thumbnail"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover/thumb:scale-[1.03]"
        />
        {onOpenGallery && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenGallery(0);
            }}
            aria-label="Expand project showcase"
            className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-white/20 bg-[#07090e]/85 px-2.5 py-1 font-mono text-[10px] text-zinc-200 opacity-90 backdrop-blur-md transition-all hover:border-sky-400/50 hover:text-sky-300 md:opacity-0 md:group-hover/thumb:opacity-100"
          >
            <Expand className="h-2.5 w-2.5" />
            <span>Gallery</span>
          </button>
        )}
      </div>
    );
  }
  if (screenshots && screenshots.length > 0) {
    return <ScreenshotStage screenshots={screenshots} onOpenGallery={onOpenGallery} />;
  }
  if (type === 'smartvote') {
    return (
      <div className="flex h-full w-full flex-col justify-between rounded-xl border border-white/10 bg-[#080b12] p-4 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-sky-400/80">
              CODE: U7RVJ9 · FIRESTORE
            </span>
            <p className="flex items-center gap-2 text-sm font-bold text-zinc-100">
              <span>CR &amp; Org Election</span>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
            </p>
          </div>
          <span className="rounded-full border border-sky-400/25 bg-sky-400/10 px-2.5 py-0.5 text-[10px] text-sky-300">
            02h : 14m left
          </span>
        </div>

        <div className="my-3 space-y-2.5">
          {[
            { name: 'Candidate A · EMP-104', base: '58%', alt: '62%' },
            { name: 'Candidate B · EMP-119', base: '42%', alt: '38%' },
          ].map((c, idx) => (
            <div key={c.name} className="rounded-lg border border-white/[0.07] bg-[#101521] p-2.5">
              <div className="mb-1.5 flex justify-between text-[11px] text-zinc-200">
                <span>{c.name}</span>
                <span className="text-sky-300">{c.base}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <motion.div
                  animate={{ width: [c.base, c.alt, c.base] }}
                  transition={{ duration: 4.5, delay: idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-sky-500 to-sky-300"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="relative flex items-center justify-between overflow-hidden rounded-lg border border-white/[0.07] bg-[#06080d] px-3 py-2 text-[10px] text-zinc-400">
          <motion.div
            animate={{ x: ['-100%', '220%'] }}
            transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-sky-400/10 to-transparent"
          />
          <span>SHA-256: VOTE-E75BFA1B3E</span>
          <span className="text-emerald-400">Locked ✓</span>
        </div>
      </div>
    );
  }

  if (type === 'craftybay') {
    return (
      <div className="flex h-full w-full flex-col justify-between rounded-xl border border-white/10 bg-[#080b12] p-4 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
          <span className="text-sm font-bold text-zinc-100">CraftyBay</span>
          <span className="rounded-md border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 text-[10px] text-sky-300">
            Cart (3) · OTP Auth
          </span>
        </div>

        <div className="my-3 grid grid-cols-2 gap-2.5">
          {[
            { name: 'Wireless Studio', price: '$129.00', tag: 'Popular' },
            { name: 'Minimal Watch', price: '$84.00', tag: 'New' },
          ].map((item, idx) => (
            <motion.div
              key={item.name}
              animate={{ y: [0, idx === 0 ? -4 : -2.5, 0] }}
              transition={{
                duration: 3.2,
                delay: idx * 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="flex flex-col justify-between rounded-lg border border-white/[0.07] bg-[#101521] p-3"
            >
              <div className="relative mb-2.5 h-12 overflow-hidden rounded-md border border-white/[0.06] bg-[#070a10]">
                <motion.div
                  animate={{ x: ['-100%', '220%'] }}
                  transition={{ duration: 2.8, delay: idx * 0.6, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
                  className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-sky-400/15 to-transparent"
                />
              </div>
              <p className="text-[11px] font-semibold text-zinc-100">{item.name}</p>
              <div className="mt-1 flex items-center justify-between text-[10px] text-zinc-400">
                <span className="text-sky-300">{item.price}</span>
                <span>{item.tag}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#06080d] px-3 py-2 text-[10px] text-zinc-400">
          <span>NetworkCaller · JWT Sync</span>
          <span className="inline-flex items-center gap-1.5 text-emerald-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            200 OK
          </span>
        </div>
      </div>
    );
  }

  if (type === 'expense') {
    const bars = [42, 68, 52, 84, 61];
    return (
      <div className="flex h-full w-full flex-col justify-between rounded-xl border border-white/10 bg-[#080b12] p-4 font-mono text-xs">
        <div className="flex items-end justify-between rounded-lg border border-white/10 bg-[#101521] p-3">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-zinc-500">Current Balance</span>
            <p className="mt-0.5 text-lg font-bold text-zinc-100">BDT 18,450</p>
            <div className="mt-1.5 flex gap-2 text-[10px]">
              <span className="text-emerald-400">+32,000</span>
              <span className="text-zinc-500">/</span>
              <span className="text-sky-300">-13,550</span>
            </div>
          </div>

          {/* Animated mini bar chart */}
          <div className="flex h-12 items-end gap-1.5">
            {bars.map((h, i) => (
              <motion.div
                key={i}
                animate={{ height: [`${h * 0.7}%`, `${h}%`, `${h * 0.7}%`] }}
                transition={{ duration: 2.6, delay: i * 0.25, repeat: Infinity, ease: 'easeInOut' }}
                className="w-2 rounded-t bg-gradient-to-t from-sky-500/60 to-sky-300"
              />
            ))}
          </div>
        </div>

        <div className="mt-3 space-y-1.5">
          {[
            { title: 'Freelance Milestone', cat: 'Income · sqflite', val: '+12,000', tone: 'text-emerald-400' },
            { title: 'Groceries & Transport', cat: 'Expense · sqflite', val: '-1,450', tone: 'text-sky-300' },
          ].map((tx, idx) => (
            <motion.div
              key={tx.title}
              animate={{ opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 3, delay: idx * 0.7, repeat: Infinity }}
              className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#0d111b] px-3 py-2 text-[11px]"
            >
              <div>
                <p className="text-zinc-200">{tx.title}</p>
                <p className="text-[10px] text-zinc-500">{tx.cat}</p>
              </div>
              <span className={`font-semibold ${tx.tone}`}>{tx.val}</span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'uduchat') {
    return (
      <div className="flex h-full w-full flex-col justify-between rounded-xl border border-white/10 bg-[#080b12] p-4 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-sm font-bold text-zinc-100">Udu&apos;s Chat</span>
          </div>
          <span className="text-[10px] text-sky-300">Flutter · Firestore</span>
        </div>

        <div className="my-3 space-y-2 text-[11px]">
          <motion.div
            animate={{ y: [0, -1.5, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-4/5 rounded-xl rounded-tl-sm border border-white/[0.08] bg-[#111623] px-3 py-2 text-zinc-300"
          >
            Swipe right to reply · Emoji picker 😊
          </motion.div>
          <motion.div
            animate={{ y: [0, -1.5, 0] }}
            transition={{ duration: 3.6, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
            className="ml-auto w-4/5 rounded-xl rounded-tr-sm border border-sky-400/25 bg-sky-400/10 px-3 py-2 text-zinc-100"
          >
            Delivered &amp; Seen in real time <span className="text-sky-300">✓✓</span>
          </motion.div>
          <div className="flex w-fit items-center gap-1 rounded-full border border-white/[0.08] bg-[#111623] px-3 py-1.5">
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                animate={{ opacity: [0.3, 1, 0.3], y: [0, -2.5, 0] }}
                transition={{ duration: 1.1, delay: dot * 0.18, repeat: Infinity }}
                className="h-1.5 w-1.5 rounded-full bg-sky-400"
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#06080d] px-3 py-2 text-[10px] text-zinc-400">
          <span>Unique User ID · Friends &amp; Groups</span>
          <span className="text-emerald-400">v1.0.6 Live</span>
        </div>
      </div>
    );
  }

  if (type === 'bdmap') {
    return (
      <div className="flex h-full w-full flex-col justify-between rounded-xl border border-white/10 bg-[#080b12] p-4 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
          <span className="text-sm font-bold text-zinc-100">Bangladesh GIS</span>
          <span className="text-[10px] text-sky-300">64 Districts · 460+ Thanas</span>
        </div>

        <div className="relative my-3 flex h-24 items-center justify-center overflow-hidden rounded-lg border border-white/[0.07] bg-[#06080d]">
          <svg viewBox="0 0 220 90" className="h-full w-full">
            <path
              id="bd-route-path"
              d="M25 65 Q75 18 118 48 T195 26"
              fill="none"
              stroke="rgba(56,189,248,0.45)"
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <motion.circle
              r="3.5"
              fill="#38bdf8"
              animate={{
                cx: [25, 72, 118, 158, 195],
                cy: [65, 36, 48, 42, 26],
              }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.circle
              cx="25"
              cy="65"
              r="4"
              fill="#fafafa"
              animate={{ scale: [1, 1.35, 1] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            />
            <motion.circle
              cx="195"
              cy="26"
              r="4"
              fill="#38bdf8"
              animate={{ scale: [1, 1.35, 1] }}
              transition={{ duration: 2.2, delay: 0.7, repeat: Infinity }}
            />
          </svg>
          <span className="absolute bottom-2 left-2 rounded border border-white/10 bg-[#0d111a]/90 px-2 py-0.5 text-[10px] text-zinc-300">
            Dhaka → Dinajpur · OSRM Live
          </span>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#06080d] px-3 py-2 text-[10px] text-zinc-400">
          <span>Inverse Border Masking</span>
          <span className="text-sky-300">Leaflet.js</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-xl border border-white/10 bg-[#080b12] p-4 font-mono text-xs">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
        <span className="text-sm font-bold text-zinc-100">WeatherLog</span>
        <span className="text-[10px] text-sky-300">Open-Meteo</span>
      </div>

      <div className="my-3 flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#101521] p-3.5">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-zinc-500">Dhaka, BD</p>
          <p className="mt-0.5 text-2xl font-bold text-zinc-100">27°C</p>
          <p className="text-[11px] text-zinc-400">Clear Sky · Wind 9 km/h</p>
        </div>
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.08, 1] }}
          transition={{
            rotate: { duration: 16, repeat: Infinity, ease: 'linear' },
            scale: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-sky-400/50 bg-sky-400/10"
        >
          <div className="h-6 w-6 rounded-full bg-sky-300/90 shadow-[0_0_16px_rgba(56,189,248,0.45)]" />
        </motion.div>
      </div>

      <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-[#06080d] px-3 py-2 text-[10px] text-zinc-400">
        <span>Flask Station Card · Animated SVG</span>
        <span className="text-emerald-400">Live</span>
      </div>
    </div>
  );
}
