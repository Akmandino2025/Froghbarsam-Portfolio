import heroPortrait from '../assets/images/executive_portrait_harmonized_1793972797118.jpg';

import { Milestone, Competency, Certification, CareerAchievement, LeadershipPillar } from '../types';

export const PERSONAL_INFO = {
  name: {
    fa: 'فروغ برسام',
    en: 'Frogh Barsam',
  },
  shortName: {
    fa: 'فروغ برسام',
    en: 'Frogh Barsam',
  },
  credentialsBadge: {
    fa: 'MBA · ۱۰ سال سابقه مدیریت جامع · تخصص در اثربخشی سازمانی و ارتقای استراتژیک',
    en: 'MBA · 10 Years Management Experience · Organizational Effectiveness & Strategic Improvement',
  },
  title: {
    fa: 'مدیر ارشد اجرایی، اثربخشی سازمانی و ارتقای استراتژیک',
    en: 'Executive Management, Organizational Effectiveness & Strategic Improvement',
  },
  directQuote: {
    fa: 'دارای مدرک ماستری اداره تجارت (MBA) و ده سال تجربه مدیریت جامع به شمول دو سال رهبری در بخش فناوری اطلاعات (IT). متخصص در بهبود اثربخشی سازمانی، ارتقای استراتژیک، با سابقه نقش‌های رهبری، گواهینامه‌های تخصصی IT و تجربه عملی در بهبود فرآیندهای کسب‌وکار از طریق فناوری.',
    en: 'With an MBA and ten years of management experience including two years in IT, I am an expert in organizational effectiveness and strategic improvement. My background includes leadership roles, IT certifications, and hands-on experience enhancing business processes through technology.',
  },
  detailedBio: {
    fa: 'فروغ برسام، مدیر ارشد تحول‌گرا با بیش از یک دهه تجربه هدایت ساختارهای سازمانی، ارتقای اثربخشی عملیاتی و رهبری تیم‌های چندرشته‌ای است. وی با تلفیق دیدگاه استراتژیک ناشی از دوره MBA و تجربه مدیریت فرآیندها، سازمان‌ها را به سوی انضباط پایدار، شفافیت عملکردی و بهره‌وری بالا هدایت نموده و از ابزارهای فناوری و سامانه‌های نوین به عنوان توانمندسازهای کلیدی در پیشبرد اهداف استفاده می‌کند.',
    en: 'Frogh Barsam is an executive leader with over a decade of hands-on experience directing organizational structures, enhancing operational effectiveness, and steering cross-functional teams. Combining strategic MBA insight with seasoned process leadership, he drives sustainable organizational discipline and performance, leveraging technology as an essential enabler.',
  },
  email: 'Frogh.Barsam@gmail.com',
  linkedInUrl: 'https://www.linkedin.com/in/ahmadjawadfrogh/',
  linkedInHandle: 'ahmadjawadfrogh',
  location: {
    fa: 'کابل، افغانستان / آماده پذیرش نقش‌های ارشد مدیریتی و اجرایی',
    en: 'Kabul / Open to Executive Leadership & Management Roles',
  },
  stats: [
    {
      value: '10+',
      label: { fa: 'سال تجربه مدیریت کلان', en: 'Years Executive Management' },
      detail: { fa: 'رهبری تیم‌ها و ارتقای ساختارها', en: 'Leadership & restructuring' },
    },
    {
      value: 'MBA',
      label: { fa: 'ماستری اداره تجارت', en: 'Master of Business Admin' },
      detail: { fa: 'مدیریت استراتژیک و رهبری', en: 'Strategic management & leadership' },
    },
    {
      value: '25+',
      label: { fa: 'پروژه و تحول سازمانی', en: 'Organizational Transformations' },
      detail: { fa: 'بهینه‌سازی عملیات و ساختار', en: 'Process & team alignments' },
    },
    {
      value: '40%+',
      label: { fa: 'میانگین ارتقای بهره‌وری', en: 'Operational Efficiency Gain' },
      detail: { fa: 'از طریق استانداردسازی و سامانه‌ها', en: 'Via process modernization' },
    },
  ],
  heroPortrait: heroPortrait,
  boardroomImage: '/assets/aistudio/1721048612194_47cc8fe8.jpg',
  workspaceImage: '/assets/aistudio/1721048336742_6a801dfc.jpg',
};

export const COMPETENCIES: Competency[] = [
  {
    id: 'org-effectiveness',
    iconName: 'Building2',
    title: {
      fa: 'اثربخشی و بازمهندسی سازمانی',
      en: 'Organizational Effectiveness & Structure',
    },
    tagline: {
      fa: 'همسوسازی ساختار سازمانی، منابع انسانی و اهداف کلان برای حداکثر بازدهی',
      en: 'Aligning operational architecture, human capital, and strategic objectives',
    },
    description: {
      fa: 'شناسایی گلوگاه‌های عملیاتی، بازطراحی چارت تشکیلاتی، رفع تعارض وظایف و تدوین شاخص‌های کلیدی عملکرد (KPIs) جهت افزایش چابکی و هماهنگی درون‌سازمانی.',
      en: 'Diagnosing operational bottlenecks, redesigning org charts, clarifying job boundaries, and establishing KPI frameworks to drive agility and operational synergy.',
    },
    impactMetric: {
      fa: 'کاهش ۳۵ درصدی زمان هماهنگی بین‌بخشی',
      en: '35% reduction in cross-departmental lag',
    },
    deliverables: {
      fa: [
        'طراحی مدل‌های حاکمیت سازمانی و تفویض اختیار شفاف',
        'تدوین ماتریس RACI برای وظایف حساس سازمانی',
        'بهینه‌سازی جریان کاری و حذف دوباره‌کاری‌های اداری',
        'استقرار نظام جامع پایش و ارزیابی عملکرد کارکنان',
      ],
      en: [
        'Corporate governance & delegation frameworks',
        'Enterprise RACI matrix formulation',
        'Workflow optimization and redundancy elimination',
        'Comprehensive performance management systems',
      ],
    },
  },
  {
    id: 'strategic-improvement',
    iconName: 'TrendingUp',
    title: {
      fa: 'ارتقای استراتژیک و رهبری تحول',
      en: 'Strategic Improvement & Change Leadership',
    },
    tagline: {
      fa: 'ایجاد انطباق‌پذیری پایدار و هدایت تیم‌ها در شرایط پیچیده محیطی',
      en: 'Fostering institutional resilience and guiding teams through transformation',
    },
    description: {
      fa: 'هدایت انتقال‌های سازمانی از شیوه‌های سنتی به الگوهای مدرن داده‌محور، مدیریت تعارضات ناشی از تغییر و توانمندسازی مدیران میانی برای رشد سازمان.',
      en: 'Leading enterprise transitions from manual legacy practices to modern data-driven workflows, mitigating friction, and mentoring team members.',
    },
    impactMetric: {
      fa: 'افزایش ۸۵ درصدی نرخ پذیرش فرآیندهای جدید',
      en: '85% adoption rate for standardized procedures',
    },
    deliverables: {
      fa: [
        'برنامه‌ریزی استراتژیک سازمانی و سناریونگاری کسب‌وکار',
        'روش‌شناسی‌های مدیریت تغییر بر مبنای چارچوب Kotter و ADKAR',
        'کارگاه‌های ارتقای شایستگی برای مدیران و سرپرستان',
        'سیستم‌های مدیریت بحران و پایداری عملیات روزمره',
      ],
      en: [
        'Enterprise strategic planning and operational modeling',
        'Change management execution (Kotter / ADKAR principles)',
        'Management capability workshops and coaching',
        'Crisis management and operational continuity plans',
      ],
    },
  },
  {
    id: 'it-alignment',
    iconName: 'ServerCrash',
    title: {
      fa: 'بهره‌گیری استراتژیک از فناوری و سامانه‌های سازمانی',
      en: 'Strategic Technology Enablement & Systems Alignment',
    },
    tagline: {
      fa: 'استفاده هوشمند از زیرساخت‌های دیجیتال جهت ارتقای فرآیندها و تسریع عملیات',
      en: 'Leveraging digital tools and enterprise software to accelerate operational throughput',
    },
    description: {
      fa: 'تجربه هدایت سامانه‌های یکپارچه سازمانی (MIS/ERP)، تقویت امنیت داده‌ها و تبدیل فناوری از یک مرکز هزینه به ابزاری موثر در بهبود فرآیندهای کسب‌وکار.',
      en: 'Hands-on experience directing enterprise systems (MIS/ERP), information security, and aligning technological capabilities with core business goals.',
    },
    impactMetric: {
      fa: '۹۹.۸٪ پایداری سامانه‌های عملیاتی',
      en: '99.8% enterprise systems uptime',
    },
    deliverables: {
      fa: [
        'تدوین نقشه راه استراتژیک فناوری اطلاعات متناسب با اهداف سازمان',
        'نظارت بر انتخاب و پیاده‌سازی سیستم‌های نرم‌افزاری و دیتابیس',
        'اجرای دستورالعمل‌های امنیت داده‌ها و تداوم کسب‌وکار (BCP)',
        'پل‌زدن میان نیازهای مدیران اجرایی و راهکارهای فنی',
      ],
      en: [
        'Strategic technology roadmap mapped to business priorities',
        'Enterprise software deployment and database integration',
        'Data governance & business continuity planning',
        'Bridging technical capabilities with executive decision-makers',
      ],
    },
  },
  {
    id: 'process-automation',
    iconName: 'Cpu',
    title: {
      fa: 'اتوماسیون فرآیندهای کسب‌وکار (BPA)',
      en: 'Business Process Automation & Digitization',
    },
    tagline: {
      fa: 'حذف خطاهای انسانی و تسریع چرخه‌های اداری با ابزارهای دیجیتال',
      en: 'Eliminating manual errors and accelerating cycle times through automation',
    },
    description: {
      fa: 'تجزیه و تحلیل جریان‌های کاری، استانداردسازی اسناد سازمانی و استقرار ابزارهای دیجیتال برای دستیابی به خروجی‌های سریع، شفاف و قابل پیگیری.',
      en: 'Analyzing complex process chains, standardizing documentation, and deploying digital workflow tools to achieve traceable, accelerated throughput.',
    },
    impactMetric: {
      fa: 'کاهش ۵۰ درصدی اسناد کاغذی و مغایرت‌های دستی',
      en: '50% reduction in paper dependency and discrepancies',
    },
    deliverables: {
      fa: [
        'مستندسازی و نقشه‌برداری فرآیندها با نمادهای BPMN',
        'مکانیزه‌سازی تاییدیه‌ها و فرآیندهای تدارکات و مالی',
        'داشبوردهای هوش تجاری (BI) برای گزارش‌گیری بلادرنگ',
        'کنترل کیفیت داده‌ها و تطبیق استانداردها',
      ],
      en: [
        'BPMN process mapping and standard operating procedures (SOPs)',
        'Automated approval workflows for procurement and finance',
        'Real-time executive Business Intelligence (BI) dashboards',
        'Data governance and quality assurance frameworks',
      ],
    },
  },
];

export const MILESTONES: Milestone[] = [
  {
    id: 'm-1',
    role: {
      fa: 'مدیر ارشد اجرایی و رهبری عملیات',
      en: 'Senior Executive & Operations Manager',
    },
    organization: {
      fa: 'اداره کلان اجرایی استان بدخشان و پروژه‌های راهبردی',
      en: 'Provincial Executive Administration (Badakhshan) & Strategic Programs',
    },
    period: {
      fa: 'دوره ارشد مدیریتی',
      en: 'Executive Leadership Tenure',
    },
    type: 'executive',
    location: {
      fa: 'استان بدخشان و کابل، افغانستان',
      en: 'Badakhshan Province & Kabul, Afghanistan',
    },
    overview: {
      fa: 'رهبری هماهنگی کلان عملیات در استان بدخشان، ریاست جلسات استراتژیک، بهینه‌سازی ساختار تشکیلاتی، نظارت میدانی و استقرار نظام پایش عملکرد برای دپارتمان‌ها و پرسنل زیرمجموعه.',
      en: 'Directed senior executive operations in Badakhshan Province, chairing strategic leadership reviews, optimizing organizational structure, conducting field oversight, and governing KPI performance across departments.',
    },
    achievements: {
      fa: [
        'بازطراحی ساختار عملیاتی با صرفه‌جویی ۲۲ درصدی در هزینه‌های سربار',
        'استقرار کمیته راهبری کیفیت و گزارش‌دهی مستقیم به مدیریت کلان',
        'هدایت استراتژی توسعه نیروی انسانی با تکیه بر شاخص‌های عملکردی شفاف (KPIs)',
      ],
      en: [
        'Redesigned full operating model, slashing overhead expenditure by 22%',
        'Instituted executive steering committees and senior reporting protocols',
        'Championed human capital development mapped to transparent KPI scorecards',
      ],
    },
    metrics: {
      fa: 'افزایش ۳۰ درصدی چابکی عملیاتی و انضباط مالی',
      en: '+30% operational throughput and budget discipline',
    },
  },
  {
    id: 'm-2',
    role: {
      fa: 'مدیر فناوری اطلاعات و تحول دیجیتال (IT Manager)',
      en: 'IT & Digital Transformation Lead',
    },
    organization: {
      fa: 'مدیریت فناوری و زیرساخت سامانه‌های سازمانی',
      en: 'Corporate Technology & Enterprise Systems Infrastructure',
    },
    period: {
      fa: '۲۰۱۹ - ۲۰۲۱ (۲ سال مدیریت اختصاصی IT)',
      en: '2019 - 2021 (2 Dedicated Years in IT Management)',
    },
    type: 'it',
    location: {
      fa: 'کابل',
      en: 'Kabul',
    },
    overview: {
      fa: 'مدیریت دو ساله بخش فناوری اطلاعات، راهبری ارتقای زیرساخت شبکه، امنیت اطلاعات، استقرار سیستم جامع اطلاعات مدیریت (MIS) و یکپارچه‌سازی پایگاه‌های داده.',
      en: 'Dedicated two-year tenure directing the IT department, leading enterprise MIS deployment, network hardening, information security, and technical operations.',
    },
    achievements: {
      fa: [
        'انتقال موفقیت‌آمیز پایگاه‌های داده سنتی به سرورهای یکپارچه با پایداری ۹۹.۸٪',
        'کاهش زمان پاسخگویی به درخواست‌های فنی کاربران به زیر ۳۰ دقیقه',
        'طراحی دستورالعمل‌های حفاظت از داده‌ها و امنیت سایبری سازمانی',
        'آموزش بیش از ۸۰ کارمند در استفاده موثر از سامانه‌های مکانیزه',
      ],
      en: [
        'Migrated disparate legacy records into integrated enterprise database with 99.8% uptime',
        'Reduced IT helpdesk resolution turnarounds to under 30 minutes',
        'Drafted enterprise-wide cybersecurity and data protection governance policies',
        'Conducted digital fluency training for 80+ non-technical corporate staff',
      ],
    },
    metrics: {
      fa: 'استقرار بدون وقفه سیستم در موعد مقرر و زیر سقف بودجه',
      en: 'Zero downtime cutover delivered under target budget',
    },
  },
  {
    id: 'm-3',
    role: {
      fa: 'مدیر پروژه و ارتقای فرآیندها',
      en: 'Business Process & Project Manager',
    },
    organization: {
      fa: 'موسسات تجاری و خدمات مدیریتی',
      en: 'Commercial Service & Business Management Firm',
    },
    period: {
      fa: '۲۰۱۶ - ۲۰۱۹',
      en: '2016 - 2019',
    },
    type: 'operations',
    location: {
      fa: 'کابل',
      en: 'Kabul',
    },
    overview: {
      fa: 'برنامه‌ریزی، بودجه‌ریزی و نظارت بر اجرای پروژه‌های بهینه‌سازی فرآیند، استانداردهای کنترل کیفیت و مدیریت هماهنگی بین‌بخشی.',
      en: 'Planned, budgeted, and monitored delivery of process optimization projects, quality control benchmarks, and cross-functional coordination.',
    },
    achievements: {
      fa: [
        'پیاده‌سازی موفق ۸ پروژه کلان مدیریت فرآیند در بازه زمانی ۳ ساله',
        'استانداردسازی فرم‌ها، مکاتبات و مراحل تایید اداری',
        'کاهش زمان پردازش سفارشات و مکاتبات اداری از ۵ روز کاری به کمتر از ۴۸ ساعت',
      ],
      en: [
        'Successfully delivered 8 multi-stage process re-engineering projects over 3 years',
        'Standardized all corporate documentation, review cycles, and approval gates',
        'Accelerated operational request turnaround from 5 business days to <48 hours',
      ],
    },
    metrics: {
      fa: 'صرفه‌جویی قابل توجه در زمان کاری کارکنان',
      en: 'Substantial annualized productivity and staff-hour savings',
    },
  },
  {
    id: 'm-4',
    role: {
      fa: 'کارشناس ارشد اداری و هماهنگی عملیات',
      en: 'Operations & Administration Specialist',
    },
    organization: {
      fa: 'بخش خصوصی و بازرگانی',
      en: 'Corporate Trade & Operations Sector',
    },
    period: {
      fa: '۲۰۱۴ - ۲۰۱۶',
      en: '2014 - 2016',
    },
    type: 'operations',
    location: {
      fa: 'کابل',
      en: 'Kabul',
    },
    overview: {
      fa: 'آغاز مسیر ۱۰ ساله مدیریت با تمرکز بر هماهنگی تدارکات، نظارت بر قراردادهای اداری و ارزیابی بهره‌وری کارکنان.',
      en: 'Initiated 10-year management career focusing on supply coordination, administrative contract governance, and operational integrity.',
    },
    achievements: {
      fa: [
        'ساماندهی سیستم بایگانی و طبقه‌بندی اسناد محرمانه',
        'کسب رتبه برتر انضباط اداری و مدیریت دقیق بودجه تنخواه‌گردان',
      ],
      en: [
        'Structured archival system and confidential record classifications',
        'Recognized for administrative precision and operational integrity',
      ],
    },
    metrics: {
      fa: 'پایه‌گذاری استانداردهای اولیه مدیریت ۱۰ ساله',
      en: 'Established foundational standards for 10-year leadership progression',
    },
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-mba',
    title: {
      fa: 'ماستری اداره تجارت (MBA) - مدیریت استراتژیک',
      en: 'Master of Business Administration (MBA) - Strategic Management',
    },
    issuer: {
      fa: 'دانشکده تحصیلات تکمیلی مدیریت بازرگانی',
      en: 'Graduate School of Business Administration',
    },
    year: 'MBA Graduate',
    category: 'management',
    credentialId: 'MBA-STRAT-MGMT',
    skills: {
      fa: ['برنامه‌ریزی استراتژیک', 'مدیریت مالی سازمانی', 'رهبری تحول', 'تصمیم‌گیری داده‌محور'],
      en: ['Strategic Planning', 'Corporate Finance', 'Transformational Leadership', 'Data-Driven Decision Making'],
    },
  },
  {
    id: 'cert-pmp',
    title: {
      fa: 'اصول و شایستگی مدیریت حرفه‌ای پروژه (Project Management)',
      en: 'Professional Project Management Principles & Frameworks',
    },
    issuer: {
      fa: 'استاندارد بین‌المللی مدیریت پروژه',
      en: 'Project Management Governance Standards',
    },
    year: 'Certified',
    category: 'management',
    credentialId: 'PM-EXC-GOV',
    skills: {
      fa: ['مدیریت محدوده و زمان‌بندی', 'کنترل بودجه و ریسک', 'متدولوژی Agile & Waterfall'],
      en: ['Scope & Timeline Governance', 'Risk & Budget Control', 'Agile & Waterfall Methods'],
    },
  },
  {
    id: 'cert-itil',
    title: {
      fa: 'چارچوب مدیریت خدمات فناوری اطلاعات (ITIL / ITSM)',
      en: 'IT Service Management & Governance (ITIL/ITSM Framework)',
    },
    issuer: {
      fa: 'استاندارد تعالی خدمات IT سازمانی',
      en: 'Enterprise IT Service Management Standards',
    },
    year: 'Certified',
    category: 'it',
    credentialId: 'ITSM-FOUND-CORE',
    skills: {
      fa: ['مدیریت سوانح و مشکلات IT', 'انتقال خدمات', 'طراحی توافق‌نامه سطح خدمات (SLA)'],
      en: ['Incident & Problem Management', 'Service Transition', 'SLA Formulation'],
    },
  },
  {
    id: 'cert-network',
    title: {
      fa: 'گواهینامه زیرساخت شبکه و سیستم‌های فناوری اطلاعات',
      en: 'Enterprise Systems & Network Infrastructure Certification',
    },
    issuer: {
      fa: 'انستیتوت تخصصی فناوری و شبکه‌های رایانه‌ای',
      en: 'Specialized Institute of Information Technology & Networking',
    },
    year: 'Certified',
    category: 'it',
    credentialId: 'NET-SYS-SEC',
    skills: {
      fa: ['طراحی شبکه محلی (LAN/WAN)', 'امنیت داده‌ها و فایروال', 'مجازی‌سازی سرورها'],
      en: ['LAN/WAN Network Design', 'Data Security & Firewalls', 'Server Virtualization'],
    },
  },
  {
    id: 'cert-bpmn',
    title: {
      fa: 'مدلسازی و بهبود فرآیندهای کسب‌وکار (BPMN 2.0 & Lean)',
      en: 'Business Process Modeling & Lean Operations (BPMN 2.0)',
    },
    issuer: {
      fa: 'مرکز توسعه تعالی عملیاتی سازمانی',
      en: 'Center for Operational Excellence & Quality Management',
    },
    year: 'Certified',
    category: 'governance',
    credentialId: 'BPM-LEAN-20',
    skills: {
      fa: ['نقشه‌برداری جریان ارزش', 'شناسایی و حذف اتلاف‌ها (Muda)', 'تحلیل سناریو'],
      en: ['Value Stream Mapping', 'Waste Reduction (Lean)', 'Scenario Analysis'],
    },
  },
  {
    id: 'cert-cyber',
    title: {
      fa: 'مبانی امنیت سایبری و حاکمیت داده در سازمان‌ها',
      en: 'Corporate Cybersecurity Hygiene & Data Governance',
    },
    issuer: {
      fa: 'آکادمی امنیت سایبری و تداوم کسب‌وکار',
      en: 'Cybersecurity & Business Continuity Academy',
    },
    year: 'Certified',
    category: 'it',
    credentialId: 'CYBER-SEC-GOV',
    skills: {
      fa: ['ارزیابی آسیب‌پذیری', 'انطباق با استانداردها', 'طرح بازیابی پس از سانحه (DRP)'],
      en: ['Vulnerability Assessment', 'Policy Compliance', 'Disaster Recovery Planning (DRP)'],
    },
  },
];

export const CAREER_ACHIEVEMENTS: CareerAchievement[] = [
  {
    id: 'ach-1',
    title: {
      fa: 'هدایت میدانی عملیات، نظارت اجرایی و هماهنگی بخش‌های خدمات عمومی',
      en: 'Field Operations Oversight & Multi-Departmental Execution',
    },
    scope: {
      fa: 'مدیریت ارشد اجرایی — استان بدخشان، افغانستان',
      en: 'Senior Executive Management — Badakhshan Province, Afghanistan',
    },
    timeframe: {
      fa: 'رهبری اجرایی میدانی',
      en: 'Executive Field Tenure',
    },
    challenge: {
      fa: 'ناهمگونی در اجرای پروژه‌های میدانی، کندی گزارش‌دهی واحدهای عملیاتی و نیاز به نظارت مستقیم بر کیفیت خدمات و هماهنگی میان نهادهای زیرمجموعه در سطح استان.',
      en: 'Fragmented field execution across regional units, delayed operational reporting, and the need for direct executive oversight of service quality and inter-departmental coordination.',
    },
    strategicAction: {
      fa: 'اجرای برنامه‌های نظارت میدانی مستمر، اصلاح ساختار هماهنگی بین‌بخشی، تدوین رویه‌های استاندارد عملیاتی (SOPs) و ایجاد سازوکار گزارش‌گیری شفاف برای پاسخگویی فوری.',
      en: 'Conducted direct on-site operational inspections, restructured cross-departmental coordination protocols, established standardized operating procedures (SOPs), and enforced real-time executive accountability.',
    },
    measurableOutcome: {
      fa: 'تسریع چشمگیر در اجرای برنامه‌های میدانی، ارتقای انضباط کاری و بهبود اثربخشی خدمات در سطح استان بدخشان.',
      en: 'Substantially accelerated field program delivery, elevated operational discipline, and measurably improved provincial service effectiveness in Badakhshan.',
    },
    image: '/assets/aistudio/1721048336742_6a801dfc.jpg',
    tags: {
      fa: ['مدیریت ارشد اجرایی', 'استان بدخشان', 'نظارت میدانی و عملیاتی'],
      en: ['Senior Executive Management', 'Badakhshan Province', 'Field & Operational Oversight'],
    },
  },
  {
    id: 'ach-2',
    title: {
      fa: 'رهبری جلسات کلان مدیریتی، حاکمیت اجرایی و استقرار نظام شاخص‌های عملکردی (KPI)',
      en: 'Executive Boardroom Governance, Strategic Alignment & KPI Oversight',
    },
    scope: {
      fa: 'دفتر مقام ولایت — مدیر ارشد اجرایی، استان بدخشان، افغانستان',
      en: 'Provincial Executive Office — Senior Executive Manager, Badakhshan, Afghanistan',
    },
    timeframe: {
      fa: 'مدیریت کلان استراتژیک',
      en: 'Executive Governance Tenure',
    },
    challenge: {
      fa: 'تداخل وظایف مدیریتی میان واحدهای اداری و اجرایی، ابهام در اولویت‌های استراتژیک و ناتوانی در ارزیابی واقعی پیشرفت برنامه‌های کلان در سطح رهبری.',
      en: 'Overlapping managerial mandates across administrative units, ambiguity in strategic priorities, and difficulty tracking objective execution progress at the leadership level.',
    },
    strategicAction: {
      fa: 'ریاست و راهبری جلسات کلان همسوسازی با حضور مسئولان بخش‌ها، بازمهندسی ساختار مسئولیت‌ها بر پایه اصول مدیریت استراتژیک MBA و استقرار نظام ارزیابی عملکرد (KPI) برای پیگیری دقیق مصوبات.',
      en: 'Chaired high-level executive alignment sessions with department heads, restructured organizational accountability applying MBA strategic governance frameworks, and instituted structured KPI tracking for directive execution.',
    },
    measurableOutcome: {
      fa: 'افزایش ۴۰ درصدی وضوح تصمیم‌گیری اجرایی، هماهنگی یکپارچه میان دپارتمان‌ها و بهبود ۲۸ درصدی خروجی و تحقق مصوبات.',
      en: '40% boost in executive decision clarity, unified inter-departmental alignment, and a verified 28% increase in directive execution throughput.',
    },
    image: '/assets/aistudio/1721048612194_47cc8fe8.jpg',
    tags: {
      fa: ['مدیریت استراتژیک', 'حاکمیت اجرایی', 'استان بدخشان'],
      en: ['Strategic Management', 'Executive Governance', 'Badakhshan Province'],
    },
  },
];

export const LEADERSHIP_PILLARS: LeadershipPillar[] = [
  {
    id: 'p-1',
    title: {
      fa: 'پل‌زدن میان دیدگاه کلان کسب‌وکار و ابزارهای فناوری',
      en: 'Bridging Executive Business Vision with IT Capabilities',
    },
    principle: {
      fa: 'فناوری اطلاعات باید پیشران بهره‌وری باشد، نه مرکز هزینه منفعل',
      en: 'IT must act as an engine of operational velocity, not a passive cost center',
    },
    description: {
      fa: 'با داشتن تجربه دو ساله در مدیریت فناوری اطلاعات و مدرک MBA، هدف همواره ترجمه اهداف عالی سازمان به فرآیندهای فناورانه، ساده‌سازی گردش کار و توانمندسازی پرسنل است.',
      en: 'Having directed IT operations alongside executive MBA credentials, the focus is always on translating boardroom objectives into seamless technology workflows that empower employees.',
    },
    quote: {
      fa: '«اثربخشی سازمانی زمانی حاصل می‌شود که نیروی انسانی متعهد به ابزارهای فناورانه مناسب مجهز شوند و فرآیندها شفاف باشند.»',
      en: '"Organizational effectiveness thrives when disciplined human capital is paired with transparent, well-architected technology processes."',
    },
  },
  {
    id: 'p-2',
    title: {
      fa: 'انضباط فرآیندی و تصمیم‌گیری مبتنی بر داده',
      en: 'Process Discipline & Data-Driven Governance',
    },
    principle: {
      fa: 'آنچه قابل اندازه‌گیری نباشد، قابل مدیریت و ارتقا نیست',
      en: 'What cannot be measured cannot be managed or improved',
    },
    description: {
      fa: 'در طول ۱۰ سال تجربه مدیریتی، تکیه بر شاخص‌های عملکردی عینی (KPI)، تعریف شفاف ماتریس مسئولیت‌ها (RACI) و کاهش دوباره‌کاری‌ها همواره ضامن موفقیت سازمان‌ها بوده است.',
      en: 'Throughout a decade of management, anchoring decisions in objective KPIs, clear RACI accountabilities, and the systematic elimination of redundancies has proven essential.',
    },
    quote: {
      fa: '«شفافیت در نقش‌ها و اندازه‌گیری منظم نتایج، انگیزه درونی تیم‌ها را مضاعف می‌سازد.»',
      en: '"Role clarity and consistent measurement build accountability and elevate team morale."',
    },
  },
];
