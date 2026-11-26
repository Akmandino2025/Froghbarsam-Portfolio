import React, { useState } from 'react';
import { Language, Milestone } from '../types';
import { MILESTONES } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2, Award, Filter, Sparkles } from 'lucide-react';

interface ExperienceTimelineProps {
  lang: Language;
}

export const ExperienceTimeline: React.FC<ExperienceTimelineProps> = ({ lang }) => {
  const [filter, setFilter] = useState<'all' | 'executive' | 'it' | 'consulting'>('all');

  const filteredMilestones = MILESTONES.filter((m) => {
    if (filter === 'all') return true;
    return m.type === filter;
  });

  return (
    <section id="experience" className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <div className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-2">
              {lang === 'fa' ? 'سیر تکامل مدیریتی' : '10-Year Career Trajectory'}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
              {lang === 'fa' ? '۱۰ سال رهبری اجرایی و بهبود استراتژیک' : 'Ten Years of Executive Leadership & Strategic Improvement'}
            </h2>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              {lang === 'fa'
                ? 'مسیر حرفه‌ای ده ساله متمرکز بر اثربخشی سازمانی، هدایت کلان عملیات، ارتقای فرآیندها و دو سال راهبری استراتژیک پروژه‌ها و زیرساخت‌های فناوری اطلاعات.'
                : 'A demonstrated decade of progressive management focusing on organizational effectiveness, strategic process optimization, and two years directing IT initiatives.'}
            </p>
          </div>

          {/* Interactive Filter Control (allowed as functional button segment) */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 self-start md:self-auto shrink-0">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                filter === 'all'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {lang === 'fa' ? 'همه (۱۰ سال)' : 'All (10 Years)'}
            </button>
            <button
              onClick={() => setFilter('executive')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                filter === 'executive'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {lang === 'fa' ? 'مدیریت کلان' : 'Executive'}
            </button>
            <button
              onClick={() => setFilter('it')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                filter === 'it'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {lang === 'fa' ? 'فناوری اطلاعات (IT)' : 'IT Leadership'}
            </button>
          </div>
        </div>

        {/* Timeline Stack */}
        <div className="relative border-s-2 border-slate-200 dark:border-slate-800 ms-4 sm:ms-8 ps-6 sm:ps-10 space-y-10 sm:space-y-12">
          {filteredMilestones.map((milestone) => {
            const isItRole = milestone.type === 'it';

            return (
              <div key={milestone.id} className="relative group">
                
                {/* Timeline node icon */}
                <div
                  className={`absolute -start-[35px] sm:-start-[51px] top-1.5 w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center transition-transform group-hover:scale-110 ${
                    isItRole
                      ? 'bg-amber-500 border-amber-300 text-slate-950 shadow-sm'
                      : 'bg-white dark:bg-slate-900 border-slate-400 dark:border-slate-700 text-amber-500'
                  }`}
                >
                  <Briefcase className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>

                {/* Milestone Content Card */}
                <div className="p-6 sm:p-7 rounded-2xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 transition-all hover:border-amber-500/40">
                  
                  {/* Top Metadata row */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-amber-500" />
                        <span className="font-mono">{milestone.period[lang]}</span>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{milestone.location[lang]}</span>
                      </span>
                    </div>

                    {isItRole && (
                      <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                        {lang === 'fa' ? '۲ سال مدیریت اختصاصی IT' : 'Dedicated IT Leadership'}
                      </span>
                    )}
                  </div>

                  {/* Role Title & Organization */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                    {milestone.role[lang]}
                  </h3>
                  <p className="text-sm font-semibold text-amber-600 dark:text-amber-400 mt-0.5 mb-3">
                    {milestone.organization[lang]}
                  </p>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {milestone.overview[lang]}
                  </p>

                  {/* Bullet achievements */}
                  <div className="space-y-2 mb-5">
                    {milestone.achievements[lang].map((ach, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{ach}</span>
                      </div>
                    ))}
                  </div>

                  {/* Bottom Metric bar */}
                  <div className="pt-3 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-xs">
                    <span className="text-slate-500 dark:text-slate-400">
                      {lang === 'fa' ? 'دستاورد قابل سنجش:' : 'Quantified Outcome:'}
                    </span>
                    <span className="font-bold text-slate-900 dark:text-slate-200 font-mono">
                      {milestone.metrics[lang]}
                    </span>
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
