import React, { useEffect } from 'react';
import { Language } from '../types';
import { PERSONAL_INFO, MILESTONES, CERTIFICATIONS } from '../data/portfolioData';
import { X, Printer, Mail, MapPin, GraduationCap, Award, Briefcase, CheckCircle2, ArrowUpRight } from 'lucide-react';

interface ExecutiveCvModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const ExecutiveCvModal: React.FC<ExecutiveCvModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white text-slate-900 rounded-3xl shadow-2xl flex flex-col overflow-hidden my-auto border border-slate-200">
        
        {/* Modal Top Control Bar (Hidden during print) */}
        <div className="no-print flex items-center justify-between px-6 py-4 bg-slate-900 text-white border-b border-slate-800">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm tracking-tight">
              {lang === 'fa' ? 'رزومه رسمی مدیریتی و اجرایی' : 'Official Executive Curriculum Vitae'}
            </span>
            <span className="text-xs text-amber-400 font-mono">
              [PDF Print Ready]
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === 'fa' ? 'چاپ / دانلود PDF' : 'Print / Save PDF'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable CV Content Body */}
        <div className="overflow-y-auto p-6 sm:p-10 font-sans print:p-0 print:overflow-visible text-slate-900 bg-white">
          
          {/* Header of CV */}
          <div className="border-b-2 border-slate-900 pb-6 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
              <div className="flex items-center sm:items-start gap-4">
                <img
                  src={PERSONAL_INFO.heroPortrait}
                  alt={PERSONAL_INFO.name[lang]}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover object-top border-2 border-slate-200 shadow-xs shrink-0"
                />
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                    {PERSONAL_INFO.name[lang]}
                  </h1>
                  <p className="text-sm font-bold text-amber-700 mt-1">
                    {PERSONAL_INFO.title[lang]}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    {PERSONAL_INFO.credentialsBadge[lang]}
                  </p>
                </div>
              </div>

              {/* Contact Block */}
              <div className="text-xs text-slate-600 space-y-1 sm:text-end shrink-0">
                <div className="flex items-center sm:justify-end gap-1.5">
                  <a
                    href={PERSONAL_INFO.linkedInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[#0077b5] font-semibold hover:underline"
                  >
                    linkedin.com/in/{PERSONAL_INFO.linkedInHandle}
                  </a>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#0077b5]" />
                </div>
                <div className="flex items-center sm:justify-end gap-1.5">
                  <span className="font-mono">{PERSONAL_INFO.email}</span>
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                </div>
                <div className="flex items-center sm:justify-end gap-1.5">
                  <span>{PERSONAL_INFO.location[lang]}</span>
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                </div>
              </div>
            </div>

            {/* Direct Executive Quote Statement */}
            <div className="mt-5 p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-xs sm:text-sm leading-relaxed italic">
              "{PERSONAL_INFO.directQuote[lang]}"
            </div>
          </div>

          {/* 2-Column Split in CV */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Main Column: Career Experience (8 cols) */}
            <div className="md:col-span-8 space-y-6">
              
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-950 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-amber-600" />
                  <span>{lang === 'fa' ? 'سوابق مدیریتی و اجرایی (۱۰ سال)' : 'Executive Experience (10 Years)'}</span>
                </h2>

                <div className="space-y-6">
                  {MILESTONES.map((item) => (
                    <div key={item.id} className="relative">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-sm font-bold text-slate-900">
                          {item.role[lang]}
                        </h3>
                        <span className="text-xs font-mono font-medium text-slate-500 shrink-0">
                          {item.period[lang]}
                        </span>
                      </div>
                      
                      <div className="text-xs font-semibold text-amber-700 mb-1.5">
                        {item.organization[lang]}
                      </div>

                      <p className="text-xs text-slate-600 mb-2 leading-relaxed">
                        {item.overview[lang]}
                      </p>

                      <ul className="space-y-1 ps-2">
                        {item.achievements[lang].map((ach, i) => (
                          <li key={i} className="text-[11px] text-slate-700 flex items-start gap-1.5">
                            <span className="text-amber-600 font-bold">·</span>
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Side Column: Education, IT Certifications, Core Skills (4 cols) */}
            <div className="md:col-span-4 space-y-6">
              
              {/* Education (MBA) */}
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-950 border-b border-slate-200 pb-2 mb-3 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-amber-600" />
                  <span>{lang === 'fa' ? 'تحصیلات عالی' : 'Education'}</span>
                </h2>
                <div className="text-xs">
                  <div className="font-bold text-slate-900">
                    {lang === 'fa' ? 'ماستری اداره تجارت (MBA)' : 'Master of Business Admin (MBA)'}
                  </div>
                  <div className="text-slate-600">
                    {lang === 'fa' ? 'گرایش مدیریت استراتژیک' : 'Strategic Management'}
                  </div>
                  <div className="text-[11px] text-amber-700 font-medium mt-0.5">
                    {lang === 'fa' ? 'دانشکده مدیریت بازرگانی' : 'Graduate School of Business'}
                  </div>
                </div>
              </div>

              {/* IT & Professional Certifications */}
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-950 border-b border-slate-200 pb-2 mb-3 flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-600" />
                  <span>{lang === 'fa' ? 'گواهینامه‌های تخصصی IT' : 'IT & Professional Certs'}</span>
                </h2>
                <div className="space-y-3">
                  {CERTIFICATIONS.map((cert) => (
                    <div key={cert.id} className="text-xs">
                      <div className="font-bold text-slate-900 leading-snug">
                        {cert.title[lang]}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {cert.issuer[lang]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Strategic Pillars */}
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-950 border-b border-slate-200 pb-2 mb-3 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600" />
                  <span>{lang === 'fa' ? 'حوزه‌های کلیدی تخصص' : 'Core Capabilities'}</span>
                </h2>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-600 font-bold">✔</span>
                    <span>{lang === 'fa' ? 'اثربخشی و ساختاردهی سازمانی' : 'Organizational Effectiveness'}</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-600 font-bold">✔</span>
                    <span>{lang === 'fa' ? 'مدیریت و استراتژی فناوری اطلاعات (۲ سال)' : 'IT Strategy & Operations (2 Dedicated Years)'}</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-600 font-bold">✔</span>
                    <span>{lang === 'fa' ? 'اتوماسیون و بازمهندسی فرآیندها' : 'Business Process Automation'}</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-600 font-bold">✔</span>
                    <span>{lang === 'fa' ? 'نظام‌های ارزیابی عملکرد و KPI' : 'KPI & Performance Frameworks'}</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-600 font-bold">✔</span>
                    <span>{lang === 'fa' ? 'مدیریت تغییر و تحول دیجیتال' : 'Change Management & Digital Systems'}</span>
                  </li>
                </ul>
              </div>

            </div>

          </div>

          {/* Footer of CV */}
          <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
            <span>{PERSONAL_INFO.name[lang]} — Official Executive CV</span>
            <div className="flex items-center gap-3">
              <span className="font-mono">{PERSONAL_INFO.email}</span>
              <span>·</span>
              <span className="font-mono">linkedin.com/in/{PERSONAL_INFO.linkedInHandle}</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
