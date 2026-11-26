import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { ArrowUp } from 'lucide-react';

interface BackToTopButtonProps {
  lang: Language;
}

export const BackToTopButton: React.FC<BackToTopButtonProps> = ({ lang }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const totalHeight = document.documentElement.scrollHeight - window.innerHeight;

          // Appears after scrolling down 500 pixels
          setIsVisible(scrollY > 500);

          if (totalHeight > 0) {
            setScrollProgress(Math.min(Math.max(scrollY / totalHeight, 0), 1));
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const tooltipText = lang === 'fa' ? 'بازگشت به ابتدای صفحه' : 'Back to top';

  // SVG circular progress calculation
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - scrollProgress * circumference;

  return (
    <div
      className={`fixed bottom-6 z-40 transition-all duration-300 ease-out ${
        lang === 'fa' ? 'left-6' : 'right-6'
      } ${
        isVisible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <button
        onClick={scrollToTop}
        aria-label={tooltipText}
        title={tooltipText}
        className="group relative w-12 h-12 rounded-full flex items-center justify-center bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-xl hover:border-amber-500/50 hover:bg-slate-50 dark:hover:bg-slate-850 transition-all focus:outline-hidden focus-visible:ring-2 focus-visible:ring-amber-500"
      >
        {/* Circular Scroll Progress Ring */}
        <svg
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          viewBox="0 0 48 48"
        >
          {/* Background track circle */}
          <circle
            cx="24"
            cy="24"
            r={radius}
            className="stroke-slate-200/60 dark:stroke-slate-800/80 fill-none"
            strokeWidth="2.5"
          />
          {/* Animated active progress circle */}
          <circle
            cx="24"
            cy="24"
            r={radius}
            className="stroke-amber-500 fill-none transition-[stroke-dashoffset] duration-150"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>

        {/* Center Arrow Icon */}
        <ArrowUp className="w-4 h-4 text-slate-700 dark:text-slate-200 group-hover:text-amber-500 group-hover:-translate-y-0.5 transition-all" />

        {/* Subtle Tooltip on Hover */}
        <span
          className={`absolute bottom-full mb-2 px-2.5 py-1 text-[11px] font-semibold text-white bg-slate-900 dark:bg-slate-800 border border-slate-700 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none ${
            lang === 'fa' ? 'left-0' : 'right-0'
          }`}
        >
          {tooltipText}
        </span>
      </button>
    </div>
  );
};
