import { useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, Map, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ContactTab() {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`,
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
    );

    setSent(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <div className="animate-tab-fade">
      <header>
        <h2 className="article-title text-2xl font-semibold tracking-tight text-[#fafafa] sm:text-[32px]">
          Contact
        </h2>
      </header>

      {/* Lazy-Loaded Map Card matching reference */}
      <section className="mt-6 mb-8">
        <div className="relative h-[250px] w-full overflow-hidden rounded-[16px] border border-[#383838] bg-[#16171a] sm:h-[360px]">
          {mapLoaded ? (
            <iframe
              title="Dhaka, Bangladesh Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=90.33%2C23.72%2C90.47%2C23.87&layer=mapnik&marker=23.8103%2C90.4125"
              className="h-full w-full border-0 [filter:grayscale(1)_invert(0.92)_contrast(0.92)]"
              loading="lazy"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#18191c]">
              {/* Stylized dark Dhaka map vector texture */}
              <svg
                viewBox="0 0 800 380"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
                aria-hidden="true"
              >
                <defs>
                  <pattern id="dhaka-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                    <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#2c2e33" strokeWidth="1" />
                  </pattern>
                </defs>
                <rect width="800" height="380" fill="url(#dhaka-grid)" />
                {/* Stylized roads & Buriganga river path */}
                <path
                  d="M0,310 Q180,260 340,320 T680,295 L800,325"
                  fill="none"
                  stroke="#273244"
                  strokeWidth="16"
                />
                <path
                  d="M120,0 C190,120 260,180 390,190 C520,200 620,120 710,0"
                  fill="none"
                  stroke="#2e3036"
                  strokeWidth="3"
                />
                <path
                  d="M60,210 C220,185 380,195 560,165 C660,148 740,175 800,190"
                  fill="none"
                  stroke="#2e3036"
                  strokeWidth="2.5"
                />
                <path d="M390,20 L405,340" fill="none" stroke="#2e3036" strokeWidth="2.5" />
                <text x="275" y="130" fill="#6b7280" fontSize="13" fontFamily="Manrope, sans-serif">
                  Mirpur
                </text>
                <text x="455" y="140" fill="#6b7280" fontSize="13" fontFamily="Manrope, sans-serif">
                  Gulshan
                </text>
                <text x="315" y="230" fill="#6b7280" fontSize="13" fontFamily="Manrope, sans-serif">
                  Dhanmondi
                </text>
                <text x="380" y="265" fill="#7c828d" fontSize="15" fontWeight="600" fontFamily="Manrope, sans-serif">
                  Dhaka
                </text>
              </svg>

              {/* Center Gold Location Pin */}
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#ffdb70]/40 bg-[#ffdb70]/15 text-[#ffdb70] shadow-[0_0_25px_rgba(255,219,112,0.2)]">
                <MapPin className="h-6 w-6" />
              </div>

              <button
                type="button"
                onClick={() => setMapLoaded(true)}
                className="relative z-10 mt-6 inline-flex items-center gap-2 rounded-full bg-[#ffdb70] px-5 py-2 text-xs font-semibold text-[#121212] shadow-lg transition-transform hover:scale-[1.02]"
              >
                <Map className="h-3.5 w-3.5" />
                <span>Load interactive map</span>
              </button>
            </div>
          )}

          <a
            href="https://maps.google.com/?q=Dhaka,Bangladesh"
            target="_blank"
            rel="noreferrer"
            className="absolute top-3.5 right-3.5 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1e1e1f]/90 px-3 py-1.5 text-xs font-medium text-[#fafafa] backdrop-blur-sm transition-colors hover:border-[#ffdb70]/50 hover:text-[#ffdb70]"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </section>

      {/* Contact Form matching reference */}
      <section>
        <h3 className="text-lg font-bold text-[#fafafa] sm:text-2xl">Contact Form</h3>

        {sent ? (
          <div className="content-card mt-5 p-6 sm:p-7">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#ffdb70]" />
              <div>
                <h4 className="text-base font-semibold text-white">Message Ready!</h4>
                <p className="mt-1 text-sm text-[#d6d6d6]">
                  Your email client should open with this draft to{' '}
                  <a href={`mailto:${PROFILE.email}`} className="text-[#ffdb70] underline">
                    {PROFILE.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-4 rounded-xl border border-[#383838] bg-[#202022] px-4 py-2 text-xs font-medium text-[#fafafa] hover:border-[#ffdb70]/50"
                >
                  Write another message
                </button>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="w-full rounded-[14px] border border-[#383838] bg-transparent px-5 py-3.5 text-sm font-normal text-[#fafafa] placeholder:text-[#d6d6d6]/55 focus:border-[#ffdb70] focus:outline-none"
              />
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full rounded-[14px] border border-[#383838] bg-transparent px-5 py-3.5 text-sm font-normal text-[#fafafa] placeholder:text-[#d6d6d6]/55 focus:border-[#ffdb70] focus:outline-none"
              />
            </div>

            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject"
              className="w-full rounded-[14px] border border-[#383838] bg-transparent px-5 py-3.5 text-sm font-normal text-[#fafafa] placeholder:text-[#d6d6d6]/55 focus:border-[#ffdb70] focus:outline-none"
            />

            <textarea
              id="contact-message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your Message"
              className="w-full resize-y rounded-[14px] border border-[#383838] bg-transparent px-5 py-3.5 text-sm font-normal text-[#fafafa] placeholder:text-[#d6d6d6]/55 focus:border-[#ffdb70] focus:outline-none"
            />

            <div className="flex justify-end">
              <button
                type="submit"
                className="vcard-btn inline-flex h-12 w-full items-center justify-center gap-2.5 px-6 text-sm font-medium text-[#ffdb70] md:w-max"
              >
                <Send className="h-4 w-4" />
                <span>Send Message</span>
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
