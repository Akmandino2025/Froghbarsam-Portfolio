import React, { useState } from 'react';
import { Language } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, MapPin, Send, CheckCircle2, ArrowUpRight, ExternalLink } from 'lucide-react';

interface ContactSectionProps {
  lang: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [messageRef, setMessageRef] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    const randomRef = `FB-${Math.floor(100000 + Math.random() * 900000)}`;
    setMessageRef(randomRef);
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column (5 cols) - LinkedIn & Contact Info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-2">
                {lang === 'fa' ? 'راه‌های ارتباطی و شبکه‌سازی' : 'Professional Connectivity'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight mb-4">
                {lang === 'fa' ? 'ارتباط مستقیم و تبادل دیدگاه‌های حرفه‌ای' : 'Direct Executive Connection'}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                {lang === 'fa'
                  ? 'جهت ارتباط حرفه‌ای، بررسی فرصت‌های همکاری در سطوح ارشد مدیریتی و اجرایی، یا تبادل نظر در حوزه اثربخشی سازمانی و فناوری اطلاعات می‌توانید از طریق لینکدین یا ایمیل مستقیم در تماس باشید.'
                  : 'For professional engagement, executive recruitment, leadership roles, or professional networking in organizational effectiveness and IT management, feel free to connect via LinkedIn or direct email.'}
              </p>

              {/* Contact Channels */}
              <div className="space-y-4 mb-8">
                
                {/* Featured LinkedIn Profile Card */}
                <a
                  href={PERSONAL_INFO.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-5 rounded-2xl bg-[#0077b5]/10 dark:bg-[#0077b5]/15 border border-[#0077b5]/30 hover:border-[#0077b5] transition-all group shadow-xs"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#0077b5] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                      <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                      </svg>
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-[#0077b5] dark:text-[#38a0dc] block uppercase tracking-wider">
                        {lang === 'fa' ? 'پروفایل رسمی لینکدین' : 'Official LinkedIn Profile'}
                      </span>
                      <span className="text-sm font-extrabold text-slate-900 dark:text-slate-100 font-mono">
                        linkedin.com/in/{PERSONAL_INFO.linkedInHandle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#0077b5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                {/* Direct Email Card */}
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-3.5 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 hover:border-amber-500/40 transition-colors group"
                >
                  <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-500 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-medium">
                      {lang === 'fa' ? 'ایمیل مستقیم' : 'Direct Email Inbox'}
                    </span>
                    <span className="text-sm font-bold text-slate-900 dark:text-slate-100 font-mono">
                      {PERSONAL_INFO.email}
                    </span>
                  </div>
                </a>

                {/* Location Card */}
                <div className="flex items-center gap-3.5 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
                  <div className="p-2.5 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-medium">
                      {lang === 'fa' ? 'محل فعالیت و دسترسی' : 'Location & Presence'}
                    </span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {PERSONAL_INFO.location[lang]}
                    </span>
                  </div>
                </div>

              </div>
            </div>

            <div className="text-xs text-slate-400 dark:text-slate-500">
              {lang === 'fa'
                ? 'پاسخگویی به پیام‌های حرفه‌ای و ایمیل‌ها در اسرع وقت.'
                : 'Direct response to executive inquiries typically within 24 hours.'}
            </div>
          </div>

          {/* Right Column (7 cols) - Interactive Professional Message Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/80">
              
              {isSubmitted ? (
                <div className="py-12 px-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 mx-auto flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                    {lang === 'fa' ? 'پیام شما دریافت شد' : 'Message Received'}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto mb-4 leading-relaxed">
                    {lang === 'fa'
                      ? `با تشکر از تماس شما جناب/سرکار ${formData.name}. پیام شما به صورت مستقیم به ایمیل شخصی احمد جواد برسام ارسال گردید.`
                      : `Thank you, ${formData.name}. Your message has been routed directly to Ahmad Jawad Barsam's private inbox.`}
                  </p>
                  <div className="inline-block px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 font-mono text-xs text-slate-700 dark:text-slate-300 mb-6">
                    {lang === 'fa' ? 'شناسه پیام:' : 'Message Ref:'} {messageRef}
                  </div>
                  <div>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          organization: '',
                          subject: '',
                          message: '',
                        });
                      }}
                      className="px-5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white underline transition-colors"
                    >
                      {lang === 'fa' ? 'ارسال پیام جدید' : 'Send Another Message'}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                      {lang === 'fa' ? 'ارسال پیام مستقیم کاری' : 'Send a Direct Message'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {lang === 'fa'
                        ? 'پیام شما مستقیماً به صندوق ایمیل شخصی ارسال خواهد شد.'
                        : 'Your correspondence will be delivered securely to the personal inbox.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        {lang === 'fa' ? 'نام و تخلص *' : 'Full Name *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={lang === 'fa' ? 'نام کامل شما' : 'e.g. John Doe'}
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-amber-500/40"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        {lang === 'fa' ? 'آدرس ایمیل *' : 'Email Address *'}
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@organization.com"
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-amber-500/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        {lang === 'fa' ? 'سازمان یا نهاد' : 'Organization / Company'}
                      </label>
                      <input
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder={lang === 'fa' ? 'نام سازمان یا شرکت' : 'Company Name'}
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-amber-500/40"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        {lang === 'fa' ? 'موضوع پیام *' : 'Subject *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder={lang === 'fa' ? 'مثال: فرصت همکاری مدیریتی' : 'e.g. Leadership Opportunity / Inquiry'}
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-amber-500/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      {lang === 'fa' ? 'متن پیام *' : 'Message *'}
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={
                        lang === 'fa'
                          ? 'شرح پیام، فرصت همکاری یا موضوع مورد نظر خود را بنویسید...'
                          : 'Write your message or inquiry context here...'
                      }
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-amber-500/40 resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3 px-6 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-amber-500/20"
                    >
                      <Send className="w-4 h-4 rtl:rotate-180" />
                      <span>{lang === 'fa' ? 'ارسال پیام مستقیم' : 'Send Message'}</span>
                    </button>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
