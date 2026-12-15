import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AboutTab } from './components/AboutTab';
import { ContactTab } from './components/ContactTab';
import { Navbar } from './components/Navbar';
import { PortfolioTab } from './components/PortfolioTab';
import { ResumeTab } from './components/ResumeTab';
import { Sidebar } from './components/Sidebar';
import { NAV_TABS, PROFILE, type TabId } from './data/portfolio';

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('about');

  useEffect(() => {
    const label = NAV_TABS.find((t) => t.id === activeTab)?.label ?? 'About';
    document.title = `${label} — ${PROFILE.fullName}`;
  }, [activeTab]);

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#121212] text-[#fafafa]">
        <main className="mx-auto mt-4 mb-[78px] flex max-w-[1280px] flex-col gap-4 px-3 sm:mt-[60px] sm:mb-[96px] sm:gap-[25px] sm:px-6 xl:mb-[60px] xl:flex-row xl:items-start xl:px-4">
          <Sidebar />

          <div className="vcard-panel relative min-w-0 flex-1 p-4 sm:p-[30px]">
            <Navbar activeTab={activeTab} onSelect={handleTabChange} />

            {activeTab === 'about' && <AboutTab />}
            {activeTab === 'resume' && <ResumeTab />}
            {activeTab === 'portfolio' && <PortfolioTab />}
            {activeTab === 'contact' && <ContactTab />}
          </div>
        </main>
      </div>
    </MotionConfig>
  );
}
