import { useEffect } from 'react';
import { Language } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';

interface DynamicSeoManagerProps {
  lang: Language;
}

export const DynamicSeoManager: React.FC<DynamicSeoManagerProps> = ({ lang }) => {
  useEffect(() => {
    // 1. Dynamic Page Titles
    const title =
      lang === 'fa'
        ? `${PERSONAL_INFO.name.fa} – مدیریت ارشد اجرایی، اثربخشی سازمانی و فناوری اطلاعات`
        : `${PERSONAL_INFO.name.en} – Executive Management, Org Effectiveness & IT Leadership`;
    document.title = title;

    // Helper to safely set or create a meta tag
    const setMetaTag = (attribute: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attribute}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attribute, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // 2. Dynamic Description & Keywords
    const description =
      lang === 'fa'
        ? 'پورتفولیو و رزومه رسمی فروغ برسام دارای مدرک MBA و ۱۰ سال تجربه مدیریت شامل ۲ سال هدایت تخصصی IT؛ متخصص در بهبود اثربخشی سازمانی و بازمهندسی فرآیندها.'
        : 'Official executive portfolio of Frogh Barsam, MBA with 10 years of management experience including 2 dedicated years in IT leadership; expert in organizational effectiveness and process re-engineering.';

    setMetaTag('name', 'description', description);
    setMetaTag('name', 'author', PERSONAL_INFO.name[lang]);

    // 3. Dynamic OpenGraph Tags
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:locale', lang === 'fa' ? 'fa_AF' : 'en_US');
    setMetaTag('property', 'og:locale:alternate', lang === 'fa' ? 'en_US' : 'fa_AF');

    const canonicalUrl =
      typeof window !== 'undefined'
        ? window.location.origin + window.location.pathname
        : 'https://ais-pre-wbabpmefbp55ff2kn3bl5g-412994504574.europe-west2.run.app';

    setMetaTag('property', 'og:url', canonicalUrl);

    // 4. Dynamic Twitter / X Tags
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);

    // 5. Dynamic Canonical Link Tag
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // 6. Dynamic JSON-LD Schema.org Structured Data
    const schemaData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfilePage',
          '@id': `${canonicalUrl}#profilepage`,
          url: canonicalUrl,
          name: title,
          description: description,
          isPartOf: {
            '@type': 'WebSite',
            '@id': `${canonicalUrl}#website`,
            name: 'Frogh Barsam Portfolio',
            url: canonicalUrl,
            inLanguage: [lang, lang === 'fa' ? 'en' : 'fa'],
          },
          mainEntity: {
            '@type': 'Person',
            '@id': `${canonicalUrl}#person`,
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
            url: canonicalUrl,
            image: `${canonicalUrl}${PERSONAL_INFO.heroPortrait}`,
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
                name:
                  lang === 'fa'
                    ? 'ماستری اداره تجارت (MBA) - مدیریت استراتژیک'
                    : 'Master of Business Administration (MBA) - Strategic Management',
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

    let scriptTag = document.getElementById('schema-structured-data') as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'schema-structured-data';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.text = JSON.stringify(schemaData, null, 2);
  }, [lang]);

  return null;
};
