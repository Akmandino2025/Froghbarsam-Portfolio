import React from 'react';
import { Language } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowUpRight, FileText, Mail, CheckCircle2, ShieldCheck, Briefcase } from 'lucide-react';

interface HeroProps {
  lang: Language;
  onOpenCvModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  lang,
  onOpenCvModal,
}) => {
  return (
    <section id="about" className="relative pt-10 pb-16 lg:pt-16 lg:pb-24 overflow-hidden">
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/4 start-1/4 -z-10 w-96 h-96 bg-amber-500/10 dark:bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 end-10 -z-10 w-80 h-80 bg-blue-500/10 dark:bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Split-screen Hero (Left: Typographic hierarchy, Right: Executive portrait) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Clean unboxed metadata kicker */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-600 dark:text-amber-400 mb-4 tracking-wide uppercase">
              <span>MBA</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span>{lang === 'fa' ? '۱۰ سال مدیریت جامع سازمانی' : '10 Years Executive Management'}</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span>{lang === 'fa' ? 'اثربخشی و ارتقای استراتژیک' : 'Organizational Effectiveness'}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 leading-tight lg:leading-[1.15] mb-5 text-balance">
              {PERSONAL_INFO.name[lang]}
            </h1>
            
            <p className="text-lg sm:text-xl font-bold text-amber-600 dark:text-amber-400 mb-6 leading-relaxed">
              {PERSONAL_INFO.title[lang]}
            </p>

            {/* Executive Direct Quote - Distinctive Callout */}
            <div className="relative p-5 sm:p-6 mb-8 rounded-2xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 shadow-xs">
              <div className="flex items-start gap-3">
                <div className="w-1.5 self-stretch rounded-full bg-amber-500 shrink-0" />
                <div>
                  <p className="text-base sm:text-lg leading-relaxed font-medium italic">
                    "{PERSONAL_INFO.directQuote[lang]}"
                  </p>
                  <p className="mt-3 text-xs font-bold text-slate-500 dark:text-slate-400">
                    — {PERSONAL_INFO.credentialsBadge[lang]}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons: LinkedIn + CV + Email */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              
              {/* Primary: Connect on LinkedIn */}
              <a
                href={PERSONAL_INFO.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#0077b5] hover:bg-[#006097] rounded-xl transition-all shadow-md hover:shadow-[#0077b5]/25"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                <span>{lang === 'fa' ? 'مشاهده در لینکدین (LinkedIn)' : 'Connect on LinkedIn'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              {/* Secondary: View Executive CV */}
              <button
                onClick={onOpenCvModal}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
              >
                <FileText className="w-4 h-4 text-amber-500" />
                <span>{lang === 'fa' ? 'رزومه رسمی (CV)' : 'Official Executive CV'}</span>
              </button>

              {/* Tertiary: Email */}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-amber-500 transition-colors ps-1"
              >
                <Mail className="w-4 h-4 text-amber-500" />
                <span className="font-mono">{PERSONAL_INFO.email}</span>
              </a>

            </div>

            {/* Trust Highlights */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                {lang === 'fa' ? '۱۰ سال سابقه مدیریت و هدایت تیم‌ها' : '10 Years Management & Team Leadership'}
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                {lang === 'fa' ? 'بهبود اثربخشی فرآیندها و ارتقای ساختار' : 'Process Optimization & Structural Excellence'}
              </span>
            </div>

          </div>

          {/* Right Column (5 cols) - Refined Executive Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              
              {/* Outer decorative halo */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-amber-500/30 to-blue-500/20 rounded-3xl blur-md -z-10" />

              <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-900 shadow-xl aspect-square">
                <img
                  src={PERSONAL_INFO.heroPortrait}
                  alt={PERSONAL_INFO.name[lang]}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />

                {/* Scrim Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent flex flex-col justify-end p-6">
                  <div className="space-y-1">
                    <span className="inline-block text-xs font-semibold text-amber-400 tracking-wider uppercase">
                      {lang === 'fa' ? 'پروفایل مدیر ارشد' : 'Executive Profile'}
                    </span>
                    <h2 className="text-xl font-bold text-white">
                      {PERSONAL_INFO.name[lang]}
                    </h2>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {PERSONAL_INFO.title[lang]}
                    </p>
                  </div>
                </div>

              </div>

              {/* Verified Professional Badge Tag */}
              <div className="absolute -bottom-4 start-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-4 py-2 rounded-xl shadow-lg flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {lang === 'fa' ? 'آماده همکاری در نقش‌های ارشد اجرایی' : 'Available for Executive Leadership Roles'}
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* Full-width Metric Strip below the split */}
        <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800/80">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {PERSONAL_INFO.stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 transition-all hover:border-amber-500/30"
              >
                <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-amber-500 tracking-tight tabular-nums font-mono">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                  {stat.label[lang]}
                </div>
                <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {stat.detail[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
