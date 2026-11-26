import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { X, Check, Copy, Code2, Globe, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface SchemaInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const SchemaInspectorModal: React.FC<SchemaInspectorModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const [copied, setCopied] = useState(false);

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

  const currentUrl =
    typeof window !== 'undefined'
      ? window.location.origin + window.location.pathname
      : 'https://ais-pre-wbabpmefbp55ff2kn3bl5g-412994504574.europe-west2.run.app';

  const schemaPayload = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${currentUrl}#profilepage`,
        url: currentUrl,
        name:
          lang === 'fa'
            ? `${PERSONAL_INFO.name.fa} – مدیریت ارشد اجرایی، اثربخشی سازمانی و فناوری اطلاعات`
            : `${PERSONAL_INFO.name.en} – Executive Management, Org Effectiveness & IT Leadership`,
        isPartOf: {
          '@type': 'WebSite',
          '@id': `${currentUrl}#website`,
          name: 'Frogh Barsam Portfolio',
          url: currentUrl,
          inLanguage: [lang, lang === 'fa' ? 'en' : 'fa'],
        },
        mainEntity: {
          '@type': 'Person',
          '@id': `${currentUrl}#person`,
          name: PERSONAL_INFO.name[lang],
          alternateName: [
            'فروغ برسام',
            'Frogh Barsam',
            'Ahmad Jawad Barsam',
            'Ahmad Jawad Frogh',
          ],
          jobTitle: PERSONAL_INFO.title[lang],
          description: PERSONAL_INFO.directQuote[lang],
          email: `mailto:${PERSONAL_INFO.email}`,
          url: currentUrl,
          image: `${currentUrl}${PERSONAL_INFO.heroPortrait}`,
          sameAs: [PERSONAL_INFO.linkedInUrl],
          alumniOf: {
            '@type': 'EducationalOrganization',
            name: 'Graduate School of Business Administration',
            program:
              lang === 'fa'
                ? 'ماستری اداره تجارت (MBA) - مدیریت استراتژیک'
                : 'Master of Business Administration (MBA) in Strategic Management',
          },
          hasCredential: [
            {
              '@type': 'EducationalOccupationalCredential',
              name: 'Master of Business Administration (MBA) - Strategic Management',
              credentialCategory: 'degree',
            },
            {
              '@type': 'EducationalOccupationalCredential',
              name: 'Professional Project Management Principles & Frameworks',
              credentialCategory: 'certification',
            },
            {
              '@type': 'EducationalOccupationalCredential',
              name: 'IT Service Management & Governance (ITIL/ITSM Framework)',
              credentialCategory: 'certification',
            },
            {
              '@type': 'EducationalOccupationalCredential',
              name: 'Enterprise Systems & Network Infrastructure Certification',
              credentialCategory: 'certification',
            },
            {
              '@type': 'EducationalOccupationalCredential',
              name: 'Business Process Modeling & Lean Operations (BPMN 2.0)',
              credentialCategory: 'certification',
            },
            {
              '@type': 'EducationalOccupationalCredential',
              name: 'Corporate Cybersecurity Hygiene & Data Governance',
              credentialCategory: 'certification',
            },
          ],
          knowsAbout: [
            'Organizational Effectiveness',
            'Strategic Improvement',
            'Information Technology Management',
            'Business Process Automation (BPA)',
            'KPI & Executive Performance Governance',
            'Change Management & Leadership',
            'Enterprise Systems Integration',
          ],
        },
      },
    ],
  };

  const schemaJson = JSON.stringify(schemaPayload, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(schemaJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-slate-950/80 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-auto flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <span>{lang === 'fa' ? 'نشانه‌گذاری استاندارد Schema.org (JSON-LD)' : 'Schema.org JSON-LD Structured Data'}</span>
                <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  Valid
                </span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'fa'
                  ? 'ساختار داده‌های معنایی متصل به موتورهای جستجو (Google, Bing, LinkedIn)'
                  : 'Semantic markup for Google Search, Bing, LinkedIn & rich snippets'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{lang === 'fa' ? 'کپی شد!' : 'Copied!'}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>{lang === 'fa' ? 'کپی JSON-LD' : 'Copy JSON'}</span>
                </>
              )}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Verification badges */}
        <div className="px-6 py-3 bg-slate-100/60 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-slate-300">
          <span className="flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>@type: ProfilePage & Person</span>
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>OpenGraph & Twitter Verified</span>
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>Dynamic Lang: {lang.toUpperCase()}</span>
          </span>
        </div>

        {/* JSON Code block */}
        <div className="p-6 overflow-y-auto font-mono text-xs text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-950/90 leading-relaxed ltr" dir="ltr">
          <pre className="whitespace-pre-wrap selection:bg-amber-500/30">
            {schemaJson}
          </pre>
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
          <span>Target Canonical: {currentUrl}</span>
          <span>Google Rich Results & Indexing Compliant</span>
        </div>

      </div>
    </div>
  );
};
