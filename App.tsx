/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Language, Theme } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Competencies } from './components/Competencies';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { CertificationsEducation } from './components/CertificationsEducation';
import { CaseStudies } from './components/CaseStudies';
import { LeadershipPhilosophy } from './components/LeadershipPhilosophy';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ExecutiveCvModal } from './components/ExecutiveCvModal';
import { DynamicSeoManager } from './components/DynamicSeoManager';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { BackToTopButton } from './components/BackToTopButton';

export default function App() {
  const [lang, setLang] = useState<Language>('fa');
  const [theme, setTheme] = useState<Theme>('dark');
  const [cvModalOpen, setCvModalOpen] = useState(false);

  // Sync lang & dir attributes on <html> tag
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  }, [lang]);

  // Sync theme class on <html> tag
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'fa' ? 'en' : 'fa'));
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
      
      {/* Viewport Top Scroll Reading Progress Indicator */}
      <ScrollProgressBar lang={lang} />

      {/* Dynamic SEO Meta & Schema.org JSON-LD Manager */}
      <DynamicSeoManager lang={lang} />

      {/* Top Bar Navigation */}
      <Header
        lang={lang}
        onToggleLang={toggleLanguage}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content */}
      <main>
        {/* Split Hero with Portrait, LinkedIn Connect & Metric Bar */}
        <Hero
          lang={lang}
          onOpenCvModal={() => setCvModalOpen(true)}
        />

        {/* 4 Core Executive Competencies & Leadership Capabilities */}
        <Competencies lang={lang} />

        {/* 10-Year Career Milestones & Dedicated 2-Year IT Leadership */}
        <ExperienceTimeline lang={lang} />

        {/* MBA Spotlight & Verified IT / Governance Certifications */}
        <CertificationsEducation lang={lang} />

        {/* Major Career Achievements & Organizational Transformations */}
        <CaseStudies lang={lang} />

        {/* Executive Leadership Philosophy & Management Principles */}
        <LeadershipPhilosophy lang={lang} />

        {/* Direct Contact, LinkedIn Profile & Message Form */}
        <ContactSection lang={lang} />
      </main>

      {/* Quiet Executive Footer */}
      <Footer
        lang={lang}
        onToggleLang={toggleLanguage}
        onOpenCvModal={() => setCvModalOpen(true)}
      />

      {/* Printable Executive Curriculum Vitae Modal */}
      <ExecutiveCvModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        lang={lang}
      />

      {/* Floating Animated Back To Top Button */}
      <BackToTopButton lang={lang} />

    </div>
  );
}
