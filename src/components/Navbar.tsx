import { NAV_TABS, type TabId } from '../data/portfolio';

interface NavbarProps {
  activeTab: TabId;
  onSelect: (tab: TabId) => void;
}

export function Navbar({ activeTab, onSelect }: NavbarProps) {
  return (
    <nav
      aria-label="Primary sections"
      className="fixed right-0 bottom-0 left-0 z-40 rounded-t-[12px] border border-[#383838] bg-[rgba(43,43,44,0.82)] shadow-[0_16px_30px_rgba(0,0,0,0.35)] backdrop-blur-md lg:absolute lg:top-0 lg:right-0 lg:bottom-auto lg:left-auto lg:rounded-none lg:rounded-tr-[20px] lg:rounded-bl-[20px] lg:border-t-0 lg:border-r-0 lg:bg-[rgba(43,43,44,0.75)] lg:px-5 lg:shadow-none"
    >
      <ul className="flex flex-wrap items-center justify-center gap-1 px-2.5 sm:gap-5 lg:gap-7">
        {NAV_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <li key={tab.id}>
              <button
                type="button"
                onClick={() => onSelect(tab.id)}
                className={`px-2 py-4 text-[12px] font-medium transition-colors sm:text-sm lg:py-5 lg:text-[15px] ${
                  isActive
                    ? 'text-[#ffdb70]'
                    : 'text-[#d6d6d6] hover:text-[#d6d6d6]/70 focus-visible:text-[#d6d6d6]/70'
                }`}
              >
                {tab.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
