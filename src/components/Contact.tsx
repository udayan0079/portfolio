import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, CheckCircle2, Copy, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoLink = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${name.trim() || 'Visitor'}`,
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
  )}`;

  const channels = [
    {
      label: 'PHONE',
      value: PROFILE.phoneDisplay,
      action: 'Call me',
      href: PROFILE.phoneHref,
      icon: Phone,
      external: false,
    },
    {
      label: 'WHATSAPP',
      value: PROFILE.phoneDisplay,
      action: 'Message me',
      href: PROFILE.whatsappHref,
      icon: MessageCircle,
      external: true,
    },
    {
      label: 'EMAIL',
      value: PROFILE.email,
      action: 'Send email',
      href: `mailto:${PROFILE.email}`,
      icon: Mail,
      external: false,
      canCopy: true,
    },
  ];

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] bg-[#06080d] px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Contact" titleTop="Let's" titleBottom="Connect." />

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {/* Left: Contact Info Cards */}
          <div className="flex flex-col divide-y divide-white/[0.08] overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0c1018]/90 lg:col-span-4">
            {channels.map(({ label, value, action, href, icon: Icon, external, canCopy }) => (
              <div
                key={label}
                className="flex flex-1 flex-col items-center justify-center p-6 text-center transition-colors hover:bg-white/[0.02]"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-sky-400/25 bg-sky-400/10 text-sky-300">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                  {label}
                </span>
                <p className="mt-1 text-base font-bold text-zinc-100">{value}</p>
                <div className="mt-2 flex items-center gap-3">
                  <a
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-1 font-mono text-xs text-sky-400 transition-colors hover:text-sky-300"
                  >
                    <span>{action}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  {canCopy && (
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-400 transition-colors hover:border-sky-400/40 hover:text-sky-300"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right: Contact Form */}
          <div className="rounded-3xl border border-white/[0.08] bg-[#0c1018]/90 p-6 sm:p-8 lg:col-span-8">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  className="flex h-full min-h-[320px] flex-col items-center justify-center text-center"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-sky-400/30 bg-sky-400/10 text-sky-300">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-zinc-100">Message Ready!</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
                    Thanks for reaching out, {name}. Click below to send directly from your email
                    app, or reach me anytime at <span className="text-zinc-200">{PROFILE.email}</span>.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={mailtoLink}
                      className="inline-flex items-center gap-2 rounded-xl border border-sky-400 bg-sky-400 px-5 py-2.5 font-mono text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-300"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="rounded-xl border border-white/15 bg-white/[0.03] px-5 py-2.5 font-mono text-xs text-zinc-300 transition-colors hover:border-sky-400/40 hover:text-white"
                    >
                      Send Another Message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  onSubmit={handleSubmit}
                  className="flex h-full flex-col justify-between gap-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-semibold text-zinc-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full rounded-xl border border-white/10 bg-[#121722] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-sky-400/60"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-semibold text-zinc-300"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-white/10 bg-[#121722] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-sky-400/60"
                      />
                    </div>
                  </div>

                  <div className="flex-1">
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-xs font-semibold text-zinc-300"
                    >
                      Your Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={6}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your project or role..."
                      className="h-full min-h-[150px] w-full resize-none rounded-xl border border-white/10 bg-[#121722] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-sky-400/60"
                    />
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-sky-400 bg-sky-400 px-6 py-3.5 font-mono text-sm font-semibold text-slate-950 transition-all hover:bg-sky-300 active:scale-[0.99] sm:w-auto"
                    >
                      <span>Send Message</span>
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
