import React from 'react';
import { Language } from '../types';
import { LEADERSHIP_PILLARS, PERSONAL_INFO } from '../data/portfolioData';
import { Compass, Quote, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface LeadershipPhilosophyProps {
  lang: Language;
}

export const LeadershipPhilosophy: React.FC<LeadershipPhilosophyProps> = ({ lang }) => {
  return (
    <section id="philosophy" className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-2">
            {lang === 'fa' ? 'رویکرد و جهان‌بینی مدیریتی' : 'Leadership Philosophy'}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {lang === 'fa' ? 'اصول هدایت سازمان‌ها و تحول پایدار' : 'Guiding Principles for Institutional Excellence'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {lang === 'fa'
              ? 'باورهای بنیادی در اداره سازمان‌های مدرن: ایجاد شفافیت، مجهزبودن به فناوری و تکیه بر تصمیم‌گیری مبتنی بر شواهد.'
              : 'Core foundational convictions developed over ten years of organizational management and direct technology governance.'}
          </p>
        </div>

        {/* 2-Column Leadership Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {LEADERSHIP_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between hover:border-amber-500/40 transition-all shadow-xs"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400 mb-3 uppercase tracking-wider">
                  <Compass className="w-4 h-4" />
                  <span>{lang === 'fa' ? 'اصل رهبری' : 'Pillar of Leadership'}</span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2 leading-snug">
                  {pillar.title[lang]}
                </h3>

                <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                  {pillar.principle[lang]}
                </p>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {pillar.description[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <Quote className="w-5 h-5 text-amber-500/40 mb-2" />
                <p className="text-xs sm:text-sm italic text-slate-700 dark:text-slate-300 font-medium">
                  {pillar.quote[lang]}
                </p>
                <div className="mt-3 text-[11px] font-bold text-slate-400 dark:text-slate-500">
                  — {PERSONAL_INFO.name[lang]}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
