import {
  Braces,
  Code2,
  Cpu,
  Database,
  Flame,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  MapPin,
  Send,
  ShieldCheck,
  Smartphone,
  Terminal,
  Zap,
} from 'lucide-react';
import type { ServiceItem } from '../data/portfolio';

export function ServiceGoldIcon({ id }: { id: ServiceItem['id'] }) {
  const cls = 'h-9 w-9 text-[#ffdb70] stroke-[1.6] transition-transform duration-300 group-hover:scale-105';
  switch (id) {
    case 'mobile':
      return <Smartphone className={cls} />;
    case 'web':
      return <Code2 className={cls} />;
    case 'arch':
      return <Layers className={cls} />;
    case 'backend':
      return <Database className={cls} />;
  }
}

export function SkillIcon({ iconKey }: { iconKey: string }) {
  const size = 'h-4 w-4 shrink-0';
  switch (iconKey) {
    case 'flutter':
      return (
        <svg viewBox="0 0 24 24" className={size} aria-hidden="true">
          <path fill="#45D1FD" d="M14.3 2L4.3 12l3.1 3.1L20.5 2z" />
          <path fill="#02539A" d="M14.3 11.4L9 16.7l3.1 3.1 8.4-8.4z" />
          <path fill="#45D1FD" d="M9 16.7L12.1 19.8 14.3 22h6.2l-5.3-5.3z" />
        </svg>
      );
    case 'dart':
      return (
        <svg viewBox="0 0 24 24" className={size} aria-hidden="true">
          <path fill="#01579B" d="M6.4 6.4L13.5 3l6.8 6.8v7.7l-7.2 3.5-6.7-6.7z" />
          <path fill="#40C4FF" d="M6.4 6.4l11.9 11.9-5.2 2.5-6.7-6.7z" />
        </svg>
      );
    case 'firebase':
      return <Flame className={`${size} text-amber-400`} />;
    case 'python':
      return <Terminal className={`${size} text-sky-400`} />;
    case 'javascript':
      return <Braces className={`${size} text-yellow-300`} />;
    case 'git':
      return <GitBranch className={`${size} text-orange-400`} />;
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={`${size} fill-white`} aria-hidden="true">
          <path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.08 3.29 9.38 7.86 10.9.58.1.79-.25.79-.55v-1.95c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.64 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
        </svg>
      );
    case 'sqlite':
      return <Database className={`${size} text-cyan-400`} />;
    case 'map':
      return <MapPin className={`${size} text-emerald-400`} />;
    case 'postman':
      return <Send className={`${size} text-orange-400`} />;
    case 'api':
      return <Globe className={`${size} text-indigo-300`} />;
    case 'android':
      return <Smartphone className={`${size} text-emerald-400`} />;
    case 'flask':
      return <Zap className={`${size} text-zinc-200`} />;
    case 'google':
      return <ShieldCheck className={`${size} text-sky-400`} />;
    case 'hive':
    case 'storage':
      return <HardDrive className={`${size} text-amber-300`} />;
    case 'arch':
    case 'provider':
    case 'state':
      return <Layers className={`${size} text-[#ffdb70]`} />;
    default:
      return <Cpu className={`${size} text-sky-300`} />;
  }
}

export function AiPlatformLogo({ kind }: { kind: 'chatgpt' | 'claude' | 'gemini' }) {
  if (kind === 'chatgpt') {
    return (
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
        <path d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.2 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.08Zm-9.02 12.6a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .4-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.5 4.5Zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.08 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06L9.74 19.9a4.5 4.5 0 0 1-6.14-1.65Zm-1.26-10.4a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0L4.02 14a4.5 4.5 0 0 1-1.68-6.15Zm16.6 3.86-5.84-3.38 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.49 4.49 0 0 1-.68 8.1v-5.68a.79.79 0 0 0-.4-.67Zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.4 9.22V6.89a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66ZM8.3 12.86l-2.02-1.17a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.4.68Zm1.1-2.37 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5Z" />
      </svg>
    );
  }
  if (kind === 'claude') {
    return (
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
        <path d="M12 2.2l1.65 6.72 5.2-4.63-2.78 6.32 6.83 1.39-6.48 2.4 3.86 5.75-6.15-3.17L12 22.8l-2.13-5.82-6.15 3.17 3.86-5.75-6.48-2.4 6.83-1.39L5.15 4.29l5.2 4.63z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
      <path d="M12 2c.7 5.2 4.8 9.3 10 10-5.2.7-9.3 4.8-10 10-.7-5.2-4.8-9.3-10-10 5.2-.7 9.3-4.8 10-10z" />
    </svg>
  );
}
