// Hub pages: /services (IA v2 §4.2), /solutions (§4.15) and /case-studies (§4.9 header and close).
// Proof or silence (PRODUCT.md): no clients, figures or claims that are not real and approved.

import type { Lang, HubPage, CaseHub } from '@/lib/site/types';

/* ------------------------------------------------------------------ services hub */

export const SERVICES_HUB: Record<Lang, HubPage> = {
  ar: {
    meta: {
      title: 'الخدمات الثماني في منظومة واحدة | لُبّ المتكاملة',
      description:
        'المواقع وأنظمة ERP والأتمتة والسحابة والهوية والتسويق والإنتاج المرئي والتصوير: ثماني خدمات يبنيها فريق واحد في الرياض ويربطها ببعض ويشغّلها معك.',
    },
    hero: {
      h1: { text: 'ثماني خدمات تعمل كمنظومة واحدة', acc: 'منظومة واحدة' },
      lead: 'من الموقع إلى نظام ERP إلى استوديو التصوير، فريق واحد يبني كل جزء ويربطه بالبقية ويشغّله معك. ابدأ بما تحتاجه الآن، وما بعده يتصل به حين تحتاجه.',
      primary: 'احجز جلسة معمارية لمشروعك',
      secondary: { label: 'تصفّح الخدمات', href: '#list' },
    },
    method: {
      h2: { text: 'منهجية واحدة لكل الخدمات', acc: 'منهجية واحدة' },
      steps: [
        { title: 'نشخّص قبل أن نبني', text: 'جلسة معمارية نفهم فيها عملياتك وأنظمتك الحالية وما يربط بينها، قبل أي اقتراح.' },
        { title: 'نرسم المنظومة', text: 'خطة مكتوبة تبيّن الأجزاء التي تحتاجها، وكيف يتصل كل جزء بالآخر، وبأي ترتيب نبنيها.' },
        { title: 'نبني على مراحل', text: 'كل مرحلة لها نطاق وتسليم واضحان، فترى النتيجة قبل أن ننتقل إلى ما بعدها.' },
        { title: 'نربط ونختبر', text: 'الربط بين الموقع والنظام والأتمتة جزء من البناء، لا خطوة تُترك للنهاية.' },
        { title: 'نشغّل معك بعد الإطلاق', text: 'الفريق الذي بنى المنظومة يبقى مسؤولاً عن تشغيلها وتطويرها.' },
      ],
    },
    compare: {
      h2: { text: 'لُبّ مقابل تعدد الموردين', acc: 'تعدد الموردين' },
      cols: ['لُبّ', 'عدة موردين'],
      rows: [
        ['العقود', 'عقد واحد بنطاق واضح', 'عقد لكل مورد، وفجوات بين النطاقات'],
        ['المسؤولية', 'جهة واحدة مسؤولة عن النتيجة كاملة', 'كل مورد مسؤول عن جزئه فقط'],
        ['ربط الأنظمة', 'يُصمم من البداية ويبنيه الفريق نفسه', 'يُترك للنهاية أو يحتاج مورداً إضافياً'],
        ['الهوية والمحتوى', 'نظام بصري واحد في الموقع والنظام والإعلانات', 'كل جهة تفسّر الهوية بطريقتها'],
        ['التنسيق', 'يتم داخل فريقنا', 'يقع على فريقك بين الموردين'],
        ['التخصص', 'فريق واحد يغطي الخدمات الثماني ويعرف كيف تتصل', 'قد تجد مورداً أعمق في تخصص واحد بعينه'],
      ],
    },
    close: {
      h2: { text: 'ابدأ بالخدمة التي تحتاجها الآن', acc: 'الخدمة' },
      text: 'لست مضطراً لأخذ الخدمات كلها. في الجلسة المعمارية نحدد معك من أين تبدأ، وكيف يتصل ما تبنيه اليوم بما تحتاجه لاحقاً. نرد خلال ٤ ساعات عمل.',
    },
  },
  en: {
    meta: {
      title: 'Eight services, one system | LUBB Integrated',
      description:
        'Websites, ERP, automation, cloud, brand, marketing, video and photography: eight services built by one team in Riyadh, connected to each other and run with you.',
    },
    hero: {
      h1: { text: 'Eight services that work as one system', acc: 'one system' },
      lead: 'From the website to the ERP to the photo studio, one team builds each part, connects it to the rest and runs it with you. Start with what you need now; the rest connects when you need it.',
      primary: 'Book an architecture session',
      secondary: { label: 'Browse the services', href: '#list' },
    },
    method: {
      h2: { text: 'One method for every service', acc: 'One method' },
      steps: [
        { title: 'Diagnose before we build', text: 'An architecture session to understand your operations, your current systems and what connects them, before any proposal.' },
        { title: 'Map the system', text: 'A written plan showing the parts you need, how each connects to the others, and the order we build them in.' },
        { title: 'Build in phases', text: 'Each phase has a clear scope and deliverable, so you see the result before we move on.' },
        { title: 'Connect and test', text: 'Integration between website, system and automation is part of the build, not a step left for the end.' },
        { title: 'Run it with you after launch', text: 'The team that built the system stays responsible for running and developing it.' },
      ],
    },
    compare: {
      h2: { text: 'LUBB versus juggling several vendors', acc: 'several vendors' },
      cols: ['LUBB', 'Several vendors'],
      rows: [
        ['Contracts', 'One contract with a clear scope', 'One contract per vendor, with gaps between scopes'],
        ['Accountability', 'One party answers for the whole result', 'Each vendor answers for its own part only'],
        ['System integration', 'Designed from the start and built by the same team', 'Left to the end, or handed to yet another vendor'],
        ['Brand and content', 'One visual system across website, software and ads', 'Each vendor interprets the brand its own way'],
        ['Coordination', 'Handled inside our team', 'Falls on your team, between vendors'],
        ['Specialisation', 'One team covering all eight services and how they connect', 'You may find a vendor that goes deeper in one single field'],
      ],
    },
    close: {
      h2: { text: 'Start with the service you need now', acc: 'service' },
      text: 'You do not have to take every service. In the architecture session we decide with you where to start, and how what you build today connects to what you will need later. We reply within 4 business hours.',
    },
  },
};

/* ------------------------------------------------------------------ solutions hub */

export const SOLUTIONS_HUB: Record<Lang, HubPage> = {
  ar: {
    meta: {
      title: 'الحلول حسب نوع نشاطك | لُبّ المتكاملة',
      description:
        'حلول رقمية للشركات الناهضة ومتاجر التجارة الإلكترونية والمنشآت الكبيرة: نبدأ من حجم شركتك وطريقة بيعها وأنظمتها الحالية، ثم نختار الخدمات التي تحتاجها.',
    },
    hero: {
      h1: { text: 'حلول مصممة لنوع نشاطك ومرحلة شركتك', acc: 'مرحلة شركتك' },
      lead: 'الخدمات تشرح ماذا نبني. الحلول تبدأ منك: حجم شركتك، وطريقة بيعها، والأنظمة التي تعمل عليها اليوم. اختر الأقرب إليك.',
      primary: 'احجز جلسة معمارية لمشروعك',
      secondary: { label: 'اختر شريحتك', href: '#list' },
    },
    method: {
      h2: { text: 'منهجيتنا في اختيار الحل المناسب', acc: 'الحل المناسب' },
      steps: [
        { title: 'نبدأ بالعمليات لا بالأدوات', text: 'نفهم كيف تبيع وتورّد وتصدر فواتيرك اليوم، قبل أن نتحدث عن أي نظام.' },
        { title: 'نقرأ المرحلة والحجم', text: 'ما تحتاجه شركة من ٢٠ موظفاً يختلف عما تحتاجه منشأة بعدة أقسام. نقترح بحجمك، لا أكبر منه.' },
        { title: 'نرتّب الأولويات', text: 'نبدأ بما يؤثر أكثر على تشغيلك، ونؤجل ما يمكن أن ينتظر.' },
        { title: 'نختار التقنية دون انحياز', text: 'المنصة والنظام والسحابة تُختار لأنها تناسبك، ونشرح البدائل وسبب اختيارنا.' },
      ],
    },
    close: {
      h2: { text: 'ابدأ بجلسة إن لم تجد شريحتك', acc: 'جلسة' },
      text: 'إذا كانت منشأتك لا تشبه أياً من هذه الحالات، فالجلسة المعمارية هي المكان المناسب لنفهمها. نرد خلال ٤ ساعات عمل.',
    },
  },
  en: {
    meta: {
      title: 'Solutions by type of business | LUBB Integrated',
      description:
        'Digital solutions for scale-ups, e-commerce stores and established organisations: we start from your size, how you sell and the systems you run today.',
    },
    hero: {
      h1: { text: 'Solutions shaped by your business and its stage', acc: 'its stage' },
      lead: 'Services describe what we build. Solutions start with you: the size of your company, how it sells, and the systems it runs on today. Pick the one closest to you.',
      primary: 'Book an architecture session',
      secondary: { label: 'Find your segment', href: '#list' },
    },
    method: {
      h2: { text: 'How we choose the right solution', acc: 'right solution' },
      steps: [
        { title: 'Operations before tools', text: 'We learn how you sell, source and invoice today before we talk about any system.' },
        { title: 'Read the stage and size', text: 'A 20-person company needs something different from an organisation with several departments. We propose at your size, not beyond it.' },
        { title: 'Set the priorities', text: 'We start with what affects your operations most and hold back what can wait.' },
        { title: 'Choose technology without bias', text: 'Platform, system and cloud are chosen because they fit you. We explain the alternatives and why we chose.' },
      ],
    },
    close: {
      h2: { text: 'Start with a session if none of these fit', acc: 'session' },
      text: 'If your business looks like none of these, the architecture session is the place for us to understand it. We reply within 4 business hours.',
    },
  },
};

/* ------------------------------------------------------------------ case studies hub */

export const CASE_HUB: Record<Lang, CaseHub> = {
  ar: {
    meta: {
      title: 'أعمالنا | لُبّ المتكاملة',
      description:
        'مواقع وأنظمة وهويات ومحتوى بنيناها لعملاء في الرياض وهولندا. نعرض ما سلّمناه فعلاً، وننشر تفاصيل كل مشروع بعد موافقة صاحبه، دون أرقام لم نتحقق منها.',
    },
    hero: {
      h1: { text: 'أعمال بنيناها لعملاء حقيقيين', acc: 'أعمال' },
      lead: 'مواقع وأنظمة وهويات ومحتوى سلّمناها في الرياض وهولندا. نعرض ما بنيناه فعلاً، وننشر تفاصيل كل مشروع بعد موافقة صاحبه.',
      primary: 'احجز جلسة معمارية لمشروعك',
      secondary: { label: 'تصفّح الأعمال', href: '#list' },
    },
    close: {
      h2: { text: 'مشروعك التالي يبدأ بجلسة معمارية', acc: 'جلسة معمارية' },
      text: 'أخبرنا بما تبنيه منشأتك، ونرسم معك المنظومة التي تحتاجها. نرد خلال ٤ ساعات عمل.',
    },
  },
  en: {
    meta: {
      title: 'Our work | LUBB Integrated',
      description:
        'Websites, systems, brands and content we built for clients in Riyadh and the Netherlands. We show what we delivered and publish details once clients approve.',
    },
    hero: {
      h1: { text: 'Work we built for real clients', acc: 'Work' },
      lead: 'Websites, systems, brands and content delivered in Riyadh and the Netherlands. We show what we actually built, and publish project details once the client approves.',
      primary: 'Book an architecture session',
      secondary: { label: 'Browse the work', href: '#list' },
    },
    close: {
      h2: { text: 'Your next project starts with an architecture session', acc: 'architecture session' },
      text: 'Tell us what your business is building and we will map the system it needs with you. We reply within 4 business hours.',
    },
  },
};
