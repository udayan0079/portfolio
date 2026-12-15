import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Copy, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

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

  return (
    <section id="contact" className="border-t border-white/[0.06] px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl">
            Get in touch
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
            Open to Junior Flutter Developer roles, internships, and mobile/web collaborations.
            Reach out directly or drop a note here.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#111216] px-4 py-3.5">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-zinc-400" />
                <div>
                  <span className="block font-mono text-[11px] text-zinc-500">Email</span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-sm font-medium text-zinc-200 hover:text-white"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 rounded-md border border-white/10 px-2.5 py-1 font-mono text-[11px] text-zinc-400 hover:border-white/25 hover:text-zinc-100"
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
            </div>

            <a
              href={PROFILE.phoneHref}
              className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#111216] px-4 py-3.5 transition-colors hover:border-white/20"
            >
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-zinc-400" />
                <div>
                  <span className="block font-mono text-[11px] text-zinc-500">Phone</span>
                  <span className="text-sm font-medium text-zinc-200">{PROFILE.phoneDisplay}</span>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-zinc-500" />
            </a>

            <a
              href={PROFILE.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#111216] px-4 py-3.5 transition-colors hover:border-white/20"
            >
              <div className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 text-zinc-400" />
                <div>
                  <span className="block font-mono text-[11px] text-zinc-500">WhatsApp</span>
                  <span className="text-sm font-medium text-zinc-200">{PROFILE.phoneDisplay}</span>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-zinc-500" />
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#111216] p-6 sm:p-8 lg:col-span-7">
          {submitted ? (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center text-center">
              <CheckCircle2 className="mb-3 h-9 w-9 text-zinc-200" />
              <h3 className="text-lg font-bold text-zinc-100">Message Ready!</h3>
              <p className="mt-1.5 max-w-md text-sm text-zinc-400">
                Thanks, {name}. Open your email app below to send it directly to {PROFILE.email}.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={mailtoLink}
                  className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-5 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-white"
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
                  className="rounded-xl border border-white/15 px-4 py-2.5 text-xs font-medium text-zinc-300 hover:text-white"
                >
                  Write another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-white/10 bg-[#0a0a0c] px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-white/30"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-zinc-300">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#0a0a0c] px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-white/30"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project or role..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#0a0a0c] px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 outline-none focus:border-white/30"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-zinc-100 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-white"
              >
                <span>Send Message</span>
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
