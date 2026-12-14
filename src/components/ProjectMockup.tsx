import { motion } from 'framer-motion';
import type { ProjectItem } from '../data/portfolio';

interface ProjectMockupProps {
  type: ProjectItem['mockupType'];
}

/**
 * Clean monochrome UI frame preview with subtle live & scroll-triggered motion
 * representing each project's real interface without loud rainbow colors.
 */
export function ProjectMockup({ type }: ProjectMockupProps) {
  if (type === 'smartvote') {
    return (
      <div className="flex h-full w-full flex-col justify-between rounded-xl border border-white/10 bg-[#0b0c10] p-4 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-zinc-500">
              ORG: DHAKA-CORP
            </span>
            <p className="flex items-center gap-2 text-sm font-bold text-zinc-100">
              <span>Board Election</span>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
            </p>
          </div>
          <span className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-[10px] text-zinc-300">
            02h : 14m left
          </span>
        </div>

        <div className="my-3 space-y-2">
          {[
            { name: 'Candidate A · EMP-104', share: '58%' },
            { name: 'Candidate B · EMP-119', share: '42%' },
          ].map((c, idx) => (
            <div key={c.name} className="rounded-lg border border-white/[0.07] bg-zinc-900/70 p-2.5">
              <div className="mb-1.5 flex justify-between text-[11px] text-zinc-200">
                <span>{c.name}</span>
                <span className="text-zinc-400">{c.share}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: c.share }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.85, delay: 0.15 + idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-zinc-300"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-zinc-950 px-3 py-2 text-[10px] text-zinc-400">
          <span>Receipt: VOTE-E75BFA1B3E7C</span>
          <span className="text-zinc-200">Verified ✓</span>
        </div>
      </div>
    );
  }

  if (type === 'craftybay') {
    return (
      <div className="flex h-full w-full flex-col justify-between rounded-xl border border-white/10 bg-[#0b0c10] p-4 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
          <span className="text-sm font-bold text-zinc-100">CraftyBay</span>
          <span className="rounded-md border border-white/10 bg-zinc-900 px-2 py-0.5 text-[10px] text-zinc-300">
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
              animate={{ y: [0, idx === 0 ? -3 : -2, 0] }}
              transition={{
                duration: 3.4,
                delay: idx * 0.45,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="flex flex-col justify-between rounded-lg border border-white/[0.07] bg-zinc-900/70 p-3 transition-colors group-hover:border-white/20"
            >
              <div className="relative mb-2.5 h-12 overflow-hidden rounded-md border border-white/[0.06] bg-zinc-950/90">
                <motion.div
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }}
                  className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent"
                />
              </div>
              <p className="text-[11px] font-semibold text-zinc-100">{item.name}</p>
              <div className="mt-1 flex items-center justify-between text-[10px] text-zinc-400">
                <span>{item.price}</span>
                <span className="text-zinc-300">{item.tag}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-zinc-950 px-3 py-2 text-[10px] text-zinc-400">
          <span>NetworkCaller · JWT Sync</span>
          <span className="inline-flex items-center gap-1.5 text-zinc-200">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            200 OK
          </span>
        </div>
      </div>
    );
  }

  if (type === 'expense') {
    return (
      <div className="flex h-full w-full flex-col justify-between rounded-xl border border-white/10 bg-[#0b0c10] p-4 font-mono text-xs">
        <motion.div
          initial={{ opacity: 0.6, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="rounded-lg border border-white/10 bg-zinc-900/80 p-3"
        >
          <span className="text-[10px] uppercase tracking-widest text-zinc-500">Current Balance</span>
          <p className="mt-0.5 text-lg font-bold text-zinc-100">BDT 18,450.00</p>
          <div className="mt-2 grid grid-cols-2 gap-2 text-[10px]">
            <div className="rounded border border-white/[0.06] bg-zinc-950 px-2 py-1 text-zinc-300">
              Income: +32,000
            </div>
            <div className="rounded border border-white/[0.06] bg-zinc-950 px-2 py-1 text-zinc-400">
              Expense: -13,550
            </div>
          </div>
        </motion.div>

        <div className="mt-3 space-y-1.5">
          {[
            { title: 'Freelance Milestone', cat: 'Income', val: '+12,000' },
            { title: 'Groceries & Transport', cat: 'Expense', val: '-1,450' },
          ].map((tx, idx) => (
            <motion.div
              key={tx.title}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: 0.15 + idx * 0.1 }}
              className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-zinc-900/50 px-3 py-2 text-[11px]"
            >
              <div>
                <p className="text-zinc-200">{tx.title}</p>
                <p className="text-[10px] text-zinc-500">{tx.cat} · sqflite</p>
              </div>
              <span className="font-semibold text-zinc-200">{tx.val}</span>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'uduchat') {
    return (
      <div className="flex h-full w-full flex-col justify-between rounded-xl border border-white/10 bg-[#0b0c10] p-4 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-sm font-bold text-zinc-100">Udu&apos;s Chat</span>
          </div>
          <span className="text-[10px] text-zinc-400">E.164 · Firestore</span>
        </div>

        <div className="my-3 space-y-2 text-[11px]">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="w-4/5 rounded-xl rounded-tl-sm border border-white/[0.08] bg-zinc-900 px-3 py-2 text-zinc-300"
          >
            Voice note · 0:18 · Sent via Compose
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="ml-auto w-4/5 rounded-xl rounded-tr-sm border border-white/15 bg-zinc-800 px-3 py-2 text-zinc-100"
          >
            Synced live with read receipts ✓✓
          </motion.div>
          <div className="flex w-fit items-center gap-1 rounded-full border border-white/[0.06] bg-zinc-900/70 px-2.5 py-1.5">
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                transition={{ duration: 1.2, delay: dot * 0.2, repeat: Infinity }}
                className="h-1 w-1 rounded-full bg-zinc-400"
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-zinc-950 px-3 py-2 text-[10px] text-zinc-400">
          <span>24h Stories · Group Signaling</span>
          <span className="text-zinc-200">Online</span>
        </div>
      </div>
    );
  }

  if (type === 'bdmap') {
    return (
      <div className="flex h-full w-full flex-col justify-between rounded-xl border border-white/10 bg-[#0b0c10] p-4 font-mono text-xs">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
          <span className="text-sm font-bold text-zinc-100">Bangladesh GIS</span>
          <span className="text-[10px] text-zinc-400">64 Districts · 460+ Thanas</span>
        </div>

        <div className="relative my-3 flex h-24 items-center justify-center overflow-hidden rounded-lg border border-white/[0.07] bg-zinc-950">
          <svg viewBox="0 0 220 90" className="h-full w-full opacity-80">
            <motion.path
              d="M25 65 Q70 20 115 48 T195 28"
              fill="none"
              stroke="#e4e4e7"
              strokeWidth="2"
              strokeDasharray="4 3"
              initial={{ pathLength: 0, opacity: 0.4 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
            />
            <motion.circle
              cx="25"
              cy="65"
              r="4"
              fill="#fafafa"
              animate={{ r: [3.5, 5, 3.5] }}
              transition={{ duration: 2.4, repeat: Infinity }}
            />
            <motion.circle
              cx="195"
              cy="28"
              r="4"
              fill="#fafafa"
              animate={{ r: [3.5, 5, 3.5] }}
              transition={{ duration: 2.4, delay: 0.8, repeat: Infinity }}
            />
          </svg>
          <span className="absolute bottom-2 left-2 rounded bg-zinc-900/90 px-2 py-0.5 text-[10px] text-zinc-300">
            Dhaka → Dinajpur · OSRM Route
          </span>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-zinc-950 px-3 py-2 text-[10px] text-zinc-400">
          <span>Inverse Border Masking</span>
          <span className="text-zinc-200">Leaflet.js</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-xl border border-white/10 bg-[#0b0c10] p-4 font-mono text-xs">
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
        <span className="text-sm font-bold text-zinc-100">WeatherLog</span>
        <span className="text-[10px] text-zinc-400">Open-Meteo</span>
      </div>

      <div className="my-3 flex items-center justify-between rounded-lg border border-white/[0.07] bg-zinc-900/70 p-3.5">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-zinc-500">Dhaka, BD</p>
          <p className="mt-0.5 text-2xl font-bold text-zinc-100">27°C</p>
          <p className="text-[11px] text-zinc-400">Clear Sky · Wind 9 km/h</p>
        </div>
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.06, 1] }}
          transition={{
            rotate: { duration: 18, repeat: Infinity, ease: 'linear' },
            scale: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-white/30 bg-zinc-800/80"
        >
          <div className="h-6 w-6 rounded-full bg-zinc-200/90" />
        </motion.div>
      </div>

      <div className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-zinc-950 px-3 py-2 text-[10px] text-zinc-400">
        <span>Flask Station Card · Animated SVG</span>
        <span className="text-zinc-200">Live</span>
      </div>
    </div>
  );
}
