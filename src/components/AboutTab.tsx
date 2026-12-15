import { ABOUT_PARAGRAPHS, PROFILE, PROJECTS, SERVICES, SKILL_ROWS, type SkillBadge } from '../data/portfolio';
import { AiPlatformLogo, ServiceGoldIcon, SkillIcon } from './TechIcons';

function MarqueeTrack({ items, reverse = false }: { items: SkillBadge[]; reverse?: boolean }) {
  const repeated = [...items, ...items];
  return (
    <div className="marquee-row marquee-mask overflow-hidden py-1">
      <div
        className={`flex w-max gap-3 ${reverse ? 'animate-marquee-right' : 'animate-marquee-left'}`}
      >
        {repeated.map((skill, idx) => (
          <div
            key={`${skill.name}-${idx}`}
            className="flex shrink-0 items-center gap-2.5 rounded-xl border border-[#383838] bg-[#202022] px-3.5 py-2 text-xs font-medium text-[#fafafa] transition-colors hover:border-[#ffdb70]/45 sm:text-[13px]"
          >
            <SkillIcon iconKey={skill.iconKey} />
            <span className="whitespace-nowrap">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AboutTab() {
  const aiPrompt = encodeURIComponent(
    `Tell me about ${PROFILE.fullName}, a ${PROFILE.role}, based on ${PROFILE.portfolioUrl}`,
  );

  const aiLinks = [
    {
      kind: 'chatgpt' as const,
      label: `Ask ChatGPT about ${PROFILE.shortName}`,
      href: `https://chatgpt.com/?q=${aiPrompt}`,
    },
    {
      kind: 'claude' as const,
      label: `Ask Claude about ${PROFILE.shortName}`,
      href: `https://claude.ai/new?q=${aiPrompt}`,
    },
    {
      kind: 'gemini' as const,
      label: `Ask Gemini about ${PROFILE.shortName}`,
      href: `https://gemini.google.com/app?q=${aiPrompt}`,
    },
  ];

  return (
    <div className="animate-tab-fade">
      <header>
        <h2 className="article-title text-2xl font-semibold tracking-tight text-[#fafafa] sm:text-[32px]">
          About me
        </h2>
      </header>

      {/* Bio paragraphs */}
      <section className="mt-5 space-y-4 text-sm font-light leading-[1.65] text-[#d6d6d6] sm:mt-6 sm:text-[15px]">
        {ABOUT_PARAGRAPHS.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </section>

      {/* Highlight Projects Banner */}
      <section className="mt-7 sm:mt-8">
        <div className="content-card relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-[16px] sm:h-[210px] sm:flex-row sm:items-center">
          <div className="relative z-10 max-w-sm p-6 sm:p-8">
            <p className="text-[13px] font-medium text-[#ffdb70] sm:text-sm">
              Projects Built &amp; Shipped
            </p>
            <p className="mt-2 text-[46px] font-extrabold leading-none tracking-[-1.5px] text-white sm:text-[52px]">
              {PROJECTS.length}+
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#d6d6d6] sm:text-[13px]">
              Flutter mobile applications and interactive web tools built from clean architecture to live release.
            </p>
          </div>

          <div className="relative h-32 w-full sm:absolute sm:inset-y-0 sm:right-0 sm:h-full sm:w-[68%]">
            <img
              src="/workspace-banner.jpg"
              alt="Mobile and web applications showcase"
              className="h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1e1e1f] via-[#1e1e1f]/35 to-transparent sm:bg-gradient-to-r sm:from-[#1e1e1f] sm:via-[#1e1e1f]/45 sm:to-transparent" />
          </div>
        </div>
      </section>

      {/* What I'm doing - 2x2 service grid */}
      <section className="mt-9 sm:mt-10">
        <h3 className="text-lg font-bold text-[#fafafa] sm:text-2xl">What i&apos;m doing</h3>

        <ul className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SERVICES.map((service) => (
            <li
              key={service.id}
              className="content-card group flex flex-col items-center gap-3.5 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(0,0,0,0.3)] sm:flex-row sm:items-start sm:gap-5 sm:p-7 sm:text-left"
            >
              <div className="mt-0.5 shrink-0">
                <ServiceGoldIcon id={service.id} />
              </div>
              <div>
                <h4 className="text-base font-bold text-[#fafafa] sm:text-lg">
                  {service.title}
                </h4>
                <p className="mt-1.5 text-sm font-light leading-[1.6] text-[#d6d6d6] sm:text-[14.5px]">
                  {service.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Skills 3-row marquee */}
      <section className="mt-9 sm:mt-10">
        <h3 className="text-lg font-bold text-[#fafafa] sm:text-2xl">Skills</h3>
        <div className="mt-4 space-y-2.5 sm:mt-5">
          {SKILL_ROWS.map((row, idx) => (
            <MarqueeTrack key={idx} items={row} reverse={idx % 2 === 1} />
          ))}
        </div>
      </section>

      {/* Ask AI strip matching reference */}
      <section className="mt-10 border-t border-[#383838]/70 pt-7 text-center">
        <h2 className="text-[15px] font-semibold text-[#fafafa]">
          Still curious? Ask AI about my work
        </h2>
        <div className="mt-4 flex items-center justify-center gap-7">
          {aiLinks.map((ai) => (
            <a
              key={ai.kind}
              href={ai.href}
              target="_blank"
              rel="noreferrer"
              aria-label={ai.label}
              title={ai.label}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-white/80 transition-all duration-200 hover:scale-110 hover:text-[#ffdb70]"
            >
              <AiPlatformLogo kind={ai.kind} />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
