import React from 'react';
import { Language } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, ArrowUp, Globe, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  lang: Language;
  onToggleLang: () => void;
  onOpenCvModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onToggleLang,
  onOpenCvModal,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-950 text-slate-600 dark:text-slate-400 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base text-slate-900 dark:text-slate-100">
                {PERSONAL_INFO.name[lang]}
              </span>
              <span className="text-xs text-amber-600 dark:text-amber-400 font-mono">
                · MBA
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md">
              {lang === 'fa'
                ? '۱۰ سال سابقه مدیریت جامع سازمانی و ۲ سال هدایت تخصصی فناوری اطلاعات (IT).'
                : '10 years of executive management and 2 years of dedicated IT leadership.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <a href="#about" className="hover:text-amber-500 transition-colors">
              {lang === 'fa' ? 'درباره' : 'About'}
            </a>
            <a href="#competencies" className="hover:text-amber-500 transition-colors">
              {lang === 'fa' ? 'شایستگی‌ها' : 'Competencies'}
            </a>
            <a href="#experience" className="hover:text-amber-500 transition-colors">
              {lang === 'fa' ? 'سوابق' : 'Experience'}
            </a>
            <a href="#credentials" className="hover:text-amber-500 transition-colors">
              {lang === 'fa' ? 'مدارک و IT' : 'Credentials'}
            </a>
            <button
              onClick={onOpenCvModal}
              className="text-amber-600 dark:text-amber-400 hover:underline"
            >
              {lang === 'fa' ? 'رزومه رسمی' : 'Executive CV'}
            </button>
            <a
              href={PERSONAL_INFO.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[#0077b5] dark:text-[#38a0dc] font-semibold hover:underline"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="flex items-center gap-1 font-mono text-slate-700 dark:text-slate-300 hover:text-amber-500 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{PERSONAL_INFO.email}</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-500">
          <div className="flex items-center gap-3">
            <span>© {new Date().getFullYear()} {PERSONAL_INFO.name[lang]}. {lang === 'fa' ? 'تمامی حقوق محفوظ است.' : 'All rights reserved.'}</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onToggleLang}
              className="flex items-center gap-1 hover:text-amber-500 transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'fa' ? 'Switch to English' : 'تغییر به زبان دری / فارسی'}</span>
            </button>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-200 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-800 transition-colors"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
