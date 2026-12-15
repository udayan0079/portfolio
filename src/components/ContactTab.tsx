import { useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, MapPin, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const EXACT_ADDRESS = 'Mirpur 2, Block H, Road 4, House 8, Dhaka 1216';
const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=House+8,+Road+4,+Block+H,+Mirpur+2,+Dhaka+1216,+Bangladesh&t=&z=17&ie=UTF8&iwloc=&output=embed';
const MAPS_EXTERNAL_URL =
  'https://www.google.com/maps/search/?api=1&query=House+8,+Road+4,+Block+H,+Mirpur+2,+Dhaka+1216,+Bangladesh';

export function ContactTab() {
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

      {/* Auto-Loaded Interactive Map for Mirpur 2, Block H, Road 4, House 8 */}
      <section className="mt-6 mb-8">
        <div className="overflow-hidden rounded-[16px] border border-[#383838] bg-[#16171a]">
          <div className="h-[260px] w-full sm:h-[330px]">
            <iframe
              title={EXACT_ADDRESS}
              src={MAPS_EMBED_URL}
              className="h-full w-full border-0 [filter:grayscale(1)_invert(0.92)_contrast(0.92)]"
              loading="eager"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#383838] bg-[#1b1c20] px-4 py-3">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#fafafa] sm:text-[13px]">
              <MapPin className="h-4 w-4 shrink-0 text-[#ffdb70]" />
              <span>{EXACT_ADDRESS}</span>
            </div>

            <a
              href={MAPS_EXTERNAL_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#383838] bg-[#25262b] px-3.5 py-1.5 text-xs font-medium text-[#ffdb70] transition-colors hover:border-[#ffdb70]/50"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </section>

      {/* Contact Form */}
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
