import { BookOpen, Code2, Download, Languages } from 'lucide-react';
import { EDUCATION_INFO, FEATURED_BUILDS, PROFILE } from '../data/portfolio';

export function ResumeTab() {
  return (
    <div className="animate-tab-fade">
      <header>
        <h2 className="article-title text-2xl font-semibold tracking-tight text-[#fafafa] sm:text-[32px]">
          Resume
        </h2>
      </header>

      {/* Education */}
      <section className="mt-7 sm:mt-8">
        <div className="mb-6 flex items-center gap-3.5 sm:gap-4">
          <div className="icon-box h-[34px] w-[34px] rounded-[10px] sm:h-[46px] sm:w-[46px] sm:rounded-[12px]">
            <BookOpen className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
          </div>
          <h3 className="text-lg font-bold text-[#fafafa] sm:text-2xl">Education</h3>
        </div>

        <ol className="timeline-list">
          <li className="timeline-item">
            <h4 className="text-[15px] font-semibold leading-snug text-[#fafafa] sm:text-base">
              {EDUCATION_INFO.institution}
            </h4>
            <p className="mt-1 text-sm font-normal text-[#d6d6d6]">
              {EDUCATION_INFO.degree}
            </p>
            <span className="mt-1 inline-block text-xs font-normal text-[#ffdb70] sm:text-[13px]">
              {EDUCATION_INFO.period} · {EDUCATION_INFO.location}
            </span>
          </li>
        </ol>
      </section>

      {/* Key Engineering Builds */}
      <section className="mt-9 sm:mt-10">
        <div className="mb-6 flex items-center gap-3.5 sm:gap-4">
          <div className="icon-box h-[34px] w-[34px] rounded-[10px] sm:h-[46px] sm:w-[46px] sm:rounded-[12px]">
            <Code2 className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
          </div>
          <h3 className="text-lg font-bold text-[#fafafa] sm:text-2xl">
            Key Engineering Builds
          </h3>
        </div>

        <ol className="timeline-list">
          {FEATURED_BUILDS.map((build) => (
            <li key={build.title} className="timeline-item">
              <h4 className="text-[15px] font-semibold leading-snug text-[#fafafa] sm:text-base">
                {build.title}
              </h4>
              <p className="mt-1 text-[13px] font-normal text-[#d6d6d6] sm:text-sm">
                {build.subtitle}
              </p>
              <span className="mt-1 inline-block text-xs font-normal text-[#ffdb70] sm:text-[13px]">
                {build.period}
              </span>
              <ul className="mt-2.5 space-y-1.5 text-[13px] font-light leading-relaxed text-[#d6d6d6] sm:text-sm">
                {build.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#ffdb70]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {/* Languages */}
      <section className="mt-9 sm:mt-10">
        <div className="mb-5 flex items-center gap-3.5 sm:gap-4">
          <div className="icon-box h-[34px] w-[34px] rounded-[10px] sm:h-[46px] sm:w-[46px] sm:rounded-[12px]">
            <Languages className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
          </div>
          <h3 className="text-lg font-bold text-[#fafafa] sm:text-2xl">Languages</h3>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:ml-[44px] sm:grid-cols-3">
          {EDUCATION_INFO.languages.map((lang) => (
            <div
              key={lang.name}
              className="rounded-xl border border-[#383838] bg-[#202022] px-4 py-3"
            >
              <p className="text-sm font-semibold text-[#fafafa]">{lang.name}</p>
              <p className="mt-0.5 text-xs text-[#ffdb70]">{lang.level}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom-Right Download CV Button matching reference */}
      <div className="mt-9 flex justify-end sm:mt-10">
        <a
          href={PROFILE.resumePdfUrl}
          target="_blank"
          rel="noreferrer"
          className="vcard-btn inline-flex h-12 items-center gap-2.5 px-6 text-sm font-medium text-[#ffdb70]"
        >
          <Download className="h-4 w-4" />
          <span>Download CV</span>
        </a>
      </div>
    </div>
  );
}
