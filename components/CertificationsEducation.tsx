import React, { useState } from 'react';
import { Language, Certification } from '../types';
import { CERTIFICATIONS } from '../data/portfolioData';
import { Award, GraduationCap, CheckCircle2, ShieldCheck, ExternalLink } from 'lucide-react';

interface CertificationsEducationProps {
  lang: Language;
}

export const CertificationsEducation: React.FC<CertificationsEducationProps> = ({ lang }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'it' | 'management' | 'governance'>('all');

  const filteredCerts = CERTIFICATIONS.filter((c) => {
    if (selectedCategory === 'all') return true;
    return c.category === selectedCategory;
  });

  return (
    <section id="credentials" className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-2">
            {lang === 'fa' ? 'مدارک و شایستگی‌های آکادمیک و حرفه‌ای' : 'Academic & Professional Credentials'}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {lang === 'fa' ? 'ماستری اداره تجارت (MBA) و گواهینامه‌های تخصصی بین‌المللی' : 'MBA & Professional Certifications'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            {lang === 'fa'
              ? 'پشتوانه آکادمیک استوار در کنار مدارک حرفه‌ای و تاییدشده بین‌المللی در حوزه مدیریت پروژه، بهبود ساختارها، سامانه‌های سازمان و بهینه‌سازی فرآیندها.'
              : 'Rigorous academic foundations combined with verified professional certifications spanning project frameworks, organizational systems, and operational governance.'}
          </p>
        </div>

        {/* Featured MBA Master Degree Spotlight Card */}
        <div className="mb-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white border border-amber-500/30 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 end-0 p-8 opacity-10 pointer-events-none">
            <GraduationCap className="w-64 h-64 text-amber-400" />
          </div>

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider mb-3">
              <GraduationCap className="w-4 h-4" />
              <span>{lang === 'fa' ? 'مدرک ارشد مدیریتی' : 'Premier Master Degree'}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
              {lang === 'fa'
                ? 'ماستری اداره تجارت (MBA) - گرایش مدیریت استراتژیک'
                : 'Master of Business Administration (MBA) - Strategic Management'}
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
              {lang === 'fa'
                ? 'برنامه تخصصی MBA با تمرکز بر تجزیه و تحلیل ساختار سازمان‌ها، رهبری تحول، مدیریت تصمیم‌گیری در شرایط عدم قطعیت و یکپارچه‌سازی فناوری با مدل‌های کسب‌وکار.'
                : 'Advanced executive degree focusing on corporate strategic analysis, transformational leadership, decision science under uncertainty, and the synthesis of technology with enterprise business models.'}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800 text-xs">
              <div>
                <span className="block text-slate-400 text-[11px]">{lang === 'fa' ? 'شایستگی محوری' : 'Core Focus'}</span>
                <span className="font-bold text-amber-300">{lang === 'fa' ? 'اثربخشی سازمانی' : 'Org Effectiveness'}</span>
              </div>
              <div>
                <span className="block text-slate-400 text-[11px]">{lang === 'fa' ? 'رویکرد رهبری' : 'Leadership Model'}</span>
                <span className="font-bold text-slate-200">{lang === 'fa' ? 'تفکر استراتژیک' : 'Strategic Mindset'}</span>
              </div>
              <div>
                <span className="block text-slate-400 text-[11px]">{lang === 'fa' ? 'حوزه تخصصی' : 'Domain Specialization'}</span>
                <span className="font-bold text-slate-200">{lang === 'fa' ? 'بهبود فرآیندها' : 'Process Enhancement'}</span>
              </div>
              <div>
                <span className="block text-slate-400 text-[11px]">{lang === 'fa' ? 'وضعیت' : 'Status'}</span>
                <span className="font-bold text-emerald-400">{lang === 'fa' ? 'تاییدشده و رسمی' : 'Verified MBA'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications Filter Segment */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {lang === 'fa' ? 'همه مدارک' : 'All Credentials'}
            </button>
            <button
              onClick={() => setSelectedCategory('it')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                selectedCategory === 'it'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {lang === 'fa' ? 'فناوری و سامانه‌ها' : 'Systems & Technology'}
            </button>
            <button
              onClick={() => setSelectedCategory('management')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                selectedCategory === 'management'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              {lang === 'fa' ? 'مدیریت و پروژه' : 'Management & Projects'}
            </button>
          </div>

          <div className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'fa' ? 'گواهینامه‌های تطبیق‌یافته با استانداردهای جهانی' : 'Aligned with Global Industry Standards'}
          </div>
        </div>

        {/* Certifications Grid (3 columns on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-amber-500">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                    {cert.credentialId}
                  </span>
                </div>

                <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1.5 leading-snug">
                  {cert.title[lang]}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                  {cert.issuer[lang]}
                </p>

                {/* Skills as quiet unboxed text (zero-pill discipline) */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80">
                  <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 block mb-1.5">
                    {lang === 'fa' ? 'مهارت‌های کلیدی مورد تایید:' : 'Key Competencies:'}
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {cert.skills[lang].map((sk, idx) => (
                      <React.Fragment key={idx}>
                        <span>{sk}</span>
                        {idx < cert.skills[lang].length - 1 && (
                          <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                <span>{cert.year}</span>
                <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {lang === 'fa' ? 'معتبر' : 'Verified'}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
