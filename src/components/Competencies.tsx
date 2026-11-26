import React, { useState } from 'react';
import { Language } from '../types';
import { COMPETENCIES } from '../data/portfolioData';
import { Building2, ServerCrash, TrendingUp, Cpu, CheckCircle2, Sparkles } from 'lucide-react';

interface CompetenciesProps {
  lang: Language;
}

export const Competencies: React.FC<CompetenciesProps> = ({ lang }) => {
  const [expandedId, setExpandedId] = useState<string | null>(COMPETENCIES[0].id);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2':
        return <Building2 className="w-6 h-6 text-amber-500" />;
      case 'ServerCrash':
        return <ServerCrash className="w-6 h-6 text-amber-500" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6 text-amber-500" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6 text-amber-500" />;
      default:
        return <Sparkles className="w-6 h-6 text-amber-500" />;
    }
  };

  return (
    <section id="competencies" className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-2">
            {lang === 'fa' ? 'شایستگی‌های کلیدی و تخصصی' : 'Core Executive Competencies'}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight text-balance">
            {lang === 'fa'
              ? 'تخصص‌های مدیریتی در اثربخشی سازمانی و فناوری اطلاعات'
              : 'Management Expertise in Organizational Effectiveness & IT'}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {lang === 'fa'
              ? 'تلفیق دانش پیشرفته مدیریت در سطح MBA با دو سال تجربه میدانی هدایت سامانه‌های فناوری اطلاعات، بستری مستحکم برای ارتقای ساختارها و رشد پایدار سازمان‌ها پدید آورده است.'
              : 'Synthesizing executive MBA-level managerial theory with two years of hands-on IT infrastructure governance to drive operational velocity, accountability, and measurable results.'}
          </p>
        </div>

        {/* 2x2 Grid of Competency Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {COMPETENCIES.map((comp) => {
            const isExpanded = expandedId === comp.id;

            return (
              <div
                key={comp.id}
                className="flex flex-col justify-between p-6 sm:p-8 rounded-2xl border transition-all duration-200 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-amber-500/40 shadow-xs"
              >
                <div>
                  {/* Top Bar with Icon & Impact Metric */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="p-3 rounded-xl bg-amber-500/10 dark:bg-amber-500/10 border border-amber-500/20 shrink-0">
                      {getIcon(comp.iconName)}
                    </div>
                    <div className="text-end">
                      <span className="text-xs font-bold text-amber-600 dark:text-amber-400 font-mono tracking-tight block">
                        {comp.impactMetric[lang]}
                      </span>
                      <span className="text-[11px] text-slate-400 dark:text-slate-500">
                        {lang === 'fa' ? 'شاخص اثربخشی در کارنامه' : 'Demonstrated Impact'}
                      </span>
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                    {comp.title[lang]}
                  </h3>
                  <p className="text-xs font-semibold text-amber-600 dark:text-amber-400 mb-3">
                    {comp.tagline[lang]}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {comp.description[lang]}
                  </p>

                  {/* Key Deliverables list */}
                  <div className="space-y-2.5 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                    <span className="text-xs font-bold text-slate-900 dark:text-slate-200 block mb-2">
                      {lang === 'fa' ? 'حوزه‌های کلیدی اجرا و دستاوردها:' : 'Core Operational Focus Areas:'}
                    </span>
                    {comp.deliverables[lang].map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-snug">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Tag */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-400 dark:text-slate-500">
                  <span>
                    {comp.id === 'it-alignment'
                      ? (lang === 'fa' ? 'سابقه ۲ سال مدیریت مستقیم IT' : '2 Dedicated Years IT Lead')
                      : (lang === 'fa' ? 'مبتنی بر استانداردهای MBA' : 'MBA Executive Standard')}
                  </span>
                  <span className="font-semibold text-amber-600 dark:text-amber-400">
                    {lang === 'fa' ? 'شایستگی اثبات‌شده' : 'Verified Competency'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
