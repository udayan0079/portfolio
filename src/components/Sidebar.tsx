import { useEffect, useState } from 'react';
import { ChevronDown, Clock, Github, Linkedin, Mail, MapPin, Phone, Send, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE } from '../data/portfolio';

function getDhakaTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Dhaka',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '14:00';
  }
}

export function Sidebar() {
  const [expanded, setExpanded] = useState(false);
  const [photoOpen, setPhotoOpen] = useState(false);
  const [localTime, setLocalTime] = useState<string>(getDhakaTime);

  useEffect(() => {
    const id = window.setInterval(() => setLocalTime(getDhakaTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!photoOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPhotoOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [photoOpen]);

  const contacts = [
    {
      label: 'Email',
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
      icon: <Mail className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />,
    },
    {
      label: 'Phone',
      value: PROFILE.phoneDisplay,
      href: PROFILE.phoneHref,
      icon: <Phone className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />,
    },
    {
      label: 'Location',
      value: PROFILE.location,
      icon: <MapPin className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />,
    },
    {
      label: 'Local Time',
      value: `${localTime} (${PROFILE.timezoneLabel})`,
      icon: <Clock className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />,
    },
  ];

  const socials = [
    { label: 'GitHub', href: PROFILE.github, icon: <Github className="h-[18px] w-[18px]" /> },
    { label: 'LinkedIn', href: PROFILE.linkedin, icon: <Linkedin className="h-[18px] w-[18px]" /> },
    { label: 'Telegram', href: PROFILE.telegram, icon: <Send className="h-[18px] w-[18px]" /> },
    { label: 'WhatsApp', href: PROFILE.whatsappHref, icon: <MessageCircle className="h-[18px] w-[18px]" /> },
    { label: 'Email', href: `mailto:${PROFILE.email}`, icon: <Mail className="h-[18px] w-[18px]" /> },
  ];

  return (
    <>
      <aside
        className={`vcard-panel relative w-full overflow-hidden p-4 transition-[max-height] duration-500 ease-in-out sm:p-[30px] xl:sticky xl:top-[60px] xl:w-[320px] xl:shrink-0 xl:max-h-none xl:pt-[52px] ${
          expanded ? 'max-h-[620px]' : 'max-h-[112px] sm:max-h-[180px]'
        }`}
      >
        {/* Mobile & Tablet folded corner contacts toggle */}
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label={expanded ? 'Hide Contacts' : 'Show Contacts'}
          className="vcard-btn absolute top-0 right-0 flex items-center gap-2 rounded-none rounded-bl-[15px] rounded-tr-[20px] px-3 py-2.5 text-xs font-medium text-[#ffdb70] xl:hidden sm:px-4 sm:py-2.5"
        >
          <span className="hidden sm:inline">{expanded ? 'Hide Contacts' : 'Show Contacts'}</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
          />
        </button>

        {/* Top Identity Header */}
        <div className="flex items-center gap-4 sm:gap-6 xl:flex-col xl:text-center">
          <button
            type="button"
            onClick={() => setPhotoOpen(true)}
            aria-label="View photo"
            className="group relative h-[80px] w-[80px] shrink-0 overflow-hidden rounded-[20px] bg-gradient-to-br from-[#3f3f42] to-[#303030] p-[2px] shadow-md transition-transform duration-300 hover:scale-[1.03] sm:h-[116px] sm:w-[116px] sm:rounded-[28px] xl:h-[148px] xl:w-[148px] xl:rounded-[30px]"
          >
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.fullName}
              className="h-full w-full rounded-[18px] object-cover object-top sm:rounded-[26px] xl:rounded-[28px]"
            />
          </button>

          <div className="min-w-0 pr-8 sm:pr-24 xl:pr-0">
            <h1 className="text-[17px] font-semibold leading-snug tracking-[-0.25px] text-white sm:text-[22px]">
              {PROFILE.fullName}
            </h1>
            <p className="mt-2 inline-block rounded-[8px] bg-[#2b2b2c] px-3.5 py-1 text-[11px] font-light text-white/95 sm:mt-2.5 sm:px-4 sm:text-xs">
              {PROFILE.role}
            </p>
          </div>
        </div>

        {/* Collapsible Contact & Social Info */}
        <div
          className={`transition-opacity duration-500 xl:opacity-100 ${
            expanded ? 'opacity-100' : 'opacity-0 pointer-events-none xl:pointer-events-auto'
          }`}
        >
          <div className="my-5 h-px w-full bg-[#383838] sm:my-7" />

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-1 xl:gap-4">
            {contacts.map((item) => (
              <li key={item.label} className="flex items-center gap-3.5 sm:gap-4">
                <div className="icon-box h-[30px] w-[30px] shrink-0 rounded-[8px] sm:h-[44px] sm:w-[44px] sm:rounded-[12px]">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wide text-[#d6d6d6]/70">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="block truncate text-[13px] font-normal text-[#fafafa] transition-colors hover:text-[#ffdb70] sm:text-sm"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="truncate text-[13px] font-normal text-[#fafafa] sm:text-sm">
                      {item.value}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="my-5 h-px w-full bg-[#383838] sm:my-7" />

          <ul className="flex items-center justify-start gap-4 pb-1 sm:justify-center xl:pb-0">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#d6d6d6]/75 transition-colors hover:text-[#ffdb70]"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Avatar Lightbox Modal matching reference */}
      <AnimatePresence>
        {photoOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPhotoOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              className="relative z-10 w-full max-w-[400px] overflow-hidden rounded-[20px] border border-white/10 bg-[#1e1e1f] p-2 shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
            >
              <button
                type="button"
                onClick={() => setPhotoOpen(false)}
                aria-label="Close photo preview"
                className="absolute top-4 right-4 z-10 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#2b2b2c]/90 text-white transition-colors hover:bg-[#383838] hover:text-[#ffdb70]"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={PROFILE.avatarUrl}
                alt={PROFILE.fullName}
                className="aspect-square w-full rounded-[16px] object-cover object-top"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
