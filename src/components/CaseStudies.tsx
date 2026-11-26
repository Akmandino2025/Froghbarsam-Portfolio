import React from 'react';
import { Language } from '../types';
import { CAREER_ACHIEVEMENTS, PERSONAL_INFO } from '../data/portfolioData';
import { TrendingUp, ArrowUpRight } from 'lucide-react';

interface CaseStudiesProps {
  lang: Language;
}

export const CaseStudies: React.FC<CaseStudiesProps> = ({ lang }) => {
  return (
    <section id="achievements" className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-3xl">
            <div className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-2">
              {lang === 'fa' ? 'اثربخشی در میدان عمل' : 'Demonstrated Impact'}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
              {lang === 'fa' ? 'دستاوردهای کلیدی و تحولات موفق سازمانی' : 'Key Transformations & Executive Milestones'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              {lang === 'fa'
                ? 'نمونه‌هایی واقعی از رهبری ارشد اجرایی در استان بدخشان و ساختارهای مدیریتی که از طریق حاکمیت شفاف، نظارت میدانی و بازمهندسی فرآیندها به نتایج ملموس تبدیل شدند.'
                : 'Real-world examples from Senior Executive Management in Badakhshan Province and enterprise leadership—turning complex operational challenges into measurable organizational effectiveness.'}
            </p>
          </div>

          <a
            href={PERSONAL_INFO.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors self-start md:self-auto shrink-0 text-slate-800 dark:text-slate-200"
          >
            <span>{lang === 'fa' ? 'مشاهده تجربیات کامل در LinkedIn' : 'Explore Detailed Background on LinkedIn'}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 2 Featured High-Detail Career Transformation Cards */}
        <div className="space-y-12">
          {CAREER_ACHIEVEMENTS.map((cs, idx) => {
            const isReversed = idx % 2 === 1;

            return (
              <div
                key={cs.id}
                className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 overflow-hidden shadow-xs hover:border-amber-500/30 transition-all"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
                  
                  {/* Visual Column (5 cols) */}
                  <div className={`lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] lg:min-h-full bg-slate-900 overflow-hidden ${isReversed ? 'lg:order-2' : ''}`}>
                    <img
                      src={cs.image}
                      alt={cs.title[lang]}
                      className="w-full h-full object-cover object-[center_22%] brightness-95 contrast-[1.03] transition-transform duration-500 hover:scale-[1.02]"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent lg:bg-gradient-to-t lg:from-slate-950/40 lg:via-transparent lg:to-transparent pointer-events-none" />
                    <div className="absolute bottom-4 start-4 text-xs font-bold text-white lg:hidden">
                      {cs.timeframe[lang]}
                    </div>
                  </div>

                  {/* Narrative Column (7 cols) */}
                  <div className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between ${isReversed ? 'lg:order-1' : ''}`}>
                    <div>
                      {/* Unboxed Metadata Header */}
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
                        <span className="font-semibold text-amber-600 dark:text-amber-400">
                          {cs.scope[lang]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{cs.timeframe[lang]}</span>
                      </div>

                      {/* Title */}
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-6 leading-snug">
                        {cs.title[lang]}
                      </h3>

                      {/* 3-Part Structured Problem / Intervention / Outcome */}
                      <div className="space-y-4 mb-6">
                        
                        {/* Challenge */}
                        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                          <span className="text-xs font-bold text-rose-600 dark:text-rose-400 block mb-1">
                            {lang === 'fa' ? 'چالش و وضعیت اولیه:' : 'Initial Bottleneck:'}
                          </span>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {cs.challenge[lang]}
                          </p>
                        </div>

                        {/* Strategic Action */}
                        <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                          <span className="text-xs font-bold text-amber-600 dark:text-amber-400 block mb-1">
                            {lang === 'fa' ? 'اقدام استراتژیک و رهبری فرآیند:' : 'Strategic Intervention & Execution:'}
                          </span>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {cs.strategicAction[lang]}
                          </p>
                        </div>

                      </div>
                    </div>

                    {/* Measurable Outcome Callout Bar */}
                    <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 flex items-start gap-3">
                      <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-bold text-emerald-900 dark:text-emerald-200 block mb-0.5">
                          {lang === 'fa' ? 'دستاورد ملموس و ارتقای پایدار:' : 'Measurable Sustainable Impact:'}
                        </span>
                        <p className="text-xs sm:text-sm text-emerald-800 dark:text-emerald-300 font-medium">
                          {cs.measurableOutcome[lang]}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Tags */}
                    <div className="mt-4 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      {cs.tags[lang].map((tag, tIdx) => (
                        <React.Fragment key={tIdx}>
                          <span>{tag}</span>
                          {tIdx < cs.tags[lang].length - 1 && <span aria-hidden="true">/</span>}
                        </React.Fragment>
                      ))}
                    </div>

                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
