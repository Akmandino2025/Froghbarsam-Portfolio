import React, { useEffect, useState } from 'react';
import { Language } from '../types';

interface ScrollProgressBarProps {
  lang: Language;
}

interface SectionInfo {
  id: string;
  label: { fa: string; en: string };
}

const TRACKED_SECTIONS: SectionInfo[] = [
  { id: 'about', label: { fa: 'درباره و چکیده سوابق', en: 'Executive Summary' } },
  { id: 'competencies', label: { fa: 'شایستگی‌های کلیدی', en: 'Core Competencies' } },
  { id: 'experience', label: { fa: 'سوابق مدیریتی (۱۰ سال)', en: '10-Year Career Experience' } },
  { id: 'credentials', label: { fa: 'تحصیلات MBA و مدارک حرفه‌ای', en: 'MBA & Professional Credentials' } },
  { id: 'achievements', label: { fa: 'مطالعه تحولات سازمانی (Case Studies)', en: 'Case Studies & Transformations' } },
  { id: 'philosophy', label: { fa: 'اصول و جهان‌بینی رهبری', en: 'Leadership Philosophy' } },
  { id: 'contact', label: { fa: 'ارتباط مستقیم و لینکدین', en: 'Contact & LinkedIn' } },
];

export const ScrollProgressBar: React.FC<ScrollProgressBarProps> = ({ lang }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<SectionInfo | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
          const currentScroll = window.scrollY;

          if (totalHeight > 0) {
            const progress = Math.min(Math.max(currentScroll / totalHeight, 0), 1);
            setScrollProgress(progress);
            setIsVisible(currentScroll > 100);
          }

          // Detect active section for reading context
          const scrollPosition = currentScroll + 160;
          let current: SectionInfo | null = null;

          for (const section of TRACKED_SECTIONS) {
            const el = document.getElementById(section.id);
            if (el) {
              const top = el.offsetTop;
              const height = el.offsetHeight;
              if (scrollPosition >= top && scrollPosition < top + height) {
                current = section;
                break;
              }
            }
          }

          setActiveSection(current);
          ticking = false;
        });

        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const percentage = Math.round(scrollProgress * 100);
  const isRtl = lang === 'fa';

  return (
    <div className="fixed top-0 inset-x-0 z-50 pointer-events-none select-none">
      {/* Background track */}
      <div className="w-full h-1 bg-slate-200/50 dark:bg-slate-800/40 backdrop-blur-xs">
        {/* Progress bar fill using GPU-accelerated transform */}
        <div
          className="h-full bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 transition-transform duration-75 ease-out shadow-[0_0_10px_rgba(245,158,11,0.6)]"
          style={{
            transform: `scaleX(${scrollProgress})`,
            transformOrigin: isRtl ? 'right' : 'left',
          }}
        />
      </div>

      {/* Floating active reading context indicator (prominently visible when reading long-form sections) */}
      {isVisible && activeSection && (
        <div
          className={`absolute top-2 transition-all duration-300 pointer-events-auto ${
            isRtl ? 'start-4' : 'end-4'
          }`}
        >
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 dark:bg-slate-950/90 text-slate-200 border border-slate-700/70 shadow-lg text-[11px] backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="font-medium text-slate-300 truncate max-w-[200px] sm:max-w-xs">
              {activeSection.label[lang]}
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="font-mono text-amber-400 font-bold tabular-nums text-[10px]">
              {percentage}%
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
