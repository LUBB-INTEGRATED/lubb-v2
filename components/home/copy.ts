import { waHref } from '@/lib/site/contact';

// Homepage copy, Arabic first (written natively, from LUBB-Website-Content-V4.md) and English.
// Proof or silence: no figures, clients or people that are not real and approved (PRODUCT.md).

export type Lang = 'ar' | 'en';

export type ServiceId =
  | 'web'
  | 'erp'
  | 'automation'
  | 'cloud'
  | 'brand'
  | 'marketing'
  | 'video'
  | 'photo';

export const SERVICE_IDS: ServiceId[] = ['web', 'erp', 'automation', 'cloud', 'brand', 'marketing', 'video', 'photo'];

type Service = { id: ServiceId; short: string; title: string; text: string };
type Step = { title: string; text: string };

export type HomeCopy = {
  lang: Lang;
  dir: 'rtl' | 'ltr';
  meta: { title: string; description: string };
  skip: string;
  nav: { services: string; work: string; process: string; assistant: string; switchLabel: string; switchHref: string; switchLang: Lang; menu: string; close: string; home: string };
  city: string;
  book: string;
  bookShort: string;
  replyNote: string;
  hero: { h1a: string; h1b: string; lead: string; rowLabel: string; secondary: string };
  whatsapp: { href: string; label: string; short: string };
  /** the form, offered as the backup to WhatsApp */
  form: { link: string; head: string; lead: string };
  clients: { h2: string; lead: string; next: string };
  work: { h2: string; lead: string };
  bridge: string;
  manifesto: { before: string; strong: string; after: string };
  services: { h2: string; lead: string; items: Service[]; rowAction: string };
  process: { h2: string; steps: Step[]; v1: { title: string; msg: string; time: string; status: string }; v2: { title: string; days: string[]; slots: string[]; picked: string }; v3: { title: string; parts: string[] } };
  assistant: { h2: string; lead: string; cta: string; window: string; windowSub: string; u1: string; a1: string; invoice: string; u2: string; a2: string };
  booking: {
    h2: string;
    lead: string;
    fields: { name: string; company: string; email: string; whatsapp: string; stage: string; service: string; description: string; optional: string };
    stages: string[];
    serviceUnsure: string;
    choose: string;
    submit: string;
    sending: string;
    sent: string;
    sentNext: string;
    failed: string;
    errors: { name: string; company: string; email: string; whatsapp: string; stage: string; service: string };
  };
  /** the word in each heading set in the accent face and gradient (must occur in that heading) */
  acc: { clients: string; services: string; assistant: string; work: string; process: string; booking: string; tag: string };
  footer: { line: string; privacy: string; terms: string; rights: string; tag: string; company: string; contact: string; follow: string };
};

const ar: HomeCopy = {
  lang: 'ar',
  dir: 'rtl',
  meta: {
    title: 'لُبّ المتكاملة | مواقع وأنظمة ERP وأتمتة وهوية بفريق واحد في الرياض',
    description:
      'تدير منشأتك بين Excel وواتساب وخمس جهات مختلفة؟ لُبّ المتكاملة تبني موقعك ونظام ERP والأتمتة والهوية بفريق واحد في الرياض، وتشغّلها معك. تواصل على واتساب والرد خلال ٤ ساعات عمل.',
  },
  skip: 'تخطَّ إلى المحتوى',
  nav: {
    services: 'الخدمات',
    work: 'أعمالنا',
    process: 'كيف نعمل',
    assistant: 'المساعد الذكي',
    switchLabel: 'English',
    switchHref: '/en',
    switchLang: 'en',
    menu: 'القائمة',
    close: 'إغلاق القائمة',
    home: 'لُبّ المتكاملة، الصفحة الرئيسية',
  },
  city: 'الرياض',
  book: 'احجز جلسة عبر النموذج',
  bookShort: 'النموذج',
  replyNote: 'الرد خلال ٤ ساعات عمل',
  hero: {
    h1a: 'شغّل منشأتك',
    h1b: 'بنظام واحد.',
    lead: 'متجر على منصة، وطلبات في واتساب، وحسابات في Excel، وكل جهة تلوم الأخرى. لُبّ فريق واحد في الرياض يبني موقعك وأنظمتك وأتمتتك وهويتك، ويربطها ببعض، ويشغّلها معك بعد الإطلاق.',
    rowLabel: 'الخدمات الثماني',
    secondary: 'تصفّح الخدمات',
  },
  whatsapp: { href: waHref('ar'), label: 'تحدّث معنا على واتساب', short: 'واتساب' },
  form: { link: 'أو احجز جلسة عبر النموذج', head: 'تفضّل النموذج؟', lead: 'اترك بياناتك ونتواصل معك على واتساب أو البريد خلال ٤ ساعات عمل.' },
  clients: {
    h2: 'منشآت تعمل مع لُبّ',
    lead: 'من الرياض إلى هولندا: مواقع وأنظمة وهويات وحملات بنيناها لعملائنا.',
    next: 'ابدأ مشروعك معنا',
  },
  work: {
    h2: 'أعمال مختارة',
    lead: 'شاشات حقيقية من مشاريع سلّمناها.',
  },
  bridge: 'خمس جهات مختلفة تدير أعمالك؟',
  manifesto: {
    before:
      'فريق للموقع، ووكالة للتسويق، وشركة ثالثة لنظام المحاسبة: كل فجوة بينهم تدفع أنت ثمنها. في لُبّ نجمع الموقع والأنظمة والأتمتة والمحتوى في منظومة واحدة، بعقد واحد',
    strong: 'ومسؤولية واحدة',
    after: '.',
  },
  services: {
    h2: 'خدماتنا',
    lead: 'ابدأ من المشكلة التي تعطّلك اليوم. كل خدمة تحل جزءاً منها، وتعمل مع البقية كمنظومة واحدة.',
    rowAction: 'اقرأ عن هذه الخدمة',
    items: [
      { id: 'web', short: 'المنصات الرقمية', title: 'تطوير المواقع والمنصات الرقمية', text: 'موقعك لا يجلب عملاء ولا يتصل بأي نظام؟ نبني مواقع ومنصات ومتاجر تشرح ما تقدمه، وترسل الطلبات إلى أنظمتك مباشرة.' },
      { id: 'erp', short: 'أنظمة ERP', title: 'أنظمة ERP والتحول الرقمي', text: 'مبيعات في ملف ومخزون في ملف آخر؟ نجمع مبيعاتك ومخزونك ومحاسبتك في نظام واحد، مبني مع متطلبات الفوترة الإلكترونية في الاعتبار.' },
      { id: 'automation', short: 'الأتمتة', title: 'الأنظمة التشغيلية والأتمتة', text: 'فريقك ينسخ البيانات بين المتجر والحسابات وواتساب؟ نربط أنظمتك لتنتقل البيانات وحدها، ويبقى القرار لفريقك.' },
      { id: 'cloud', short: 'البنية السحابية', title: 'البنية التحتية والحلول السحابية', text: 'تعطّل الخادم أو الشبكة يوقف العمل؟ نبني بنية سحابية وشبكات وحماية تُبقي أنظمتك مستقرة.' },
      { id: 'brand', short: 'الهوية والتصميم', title: 'الهوية التجارية والتصميم الإبداعي', text: 'هويتك تبدو مختلفة في كل مكان؟ نصمم شعاراً وهوية بصرية ودليل استخدام، لتبدو كل نقطة تواصل كمنشأة واحدة.' },
      { id: 'marketing', short: 'التسويق والمحتوى', title: 'التسويق الرقمي وإدارة المحتوى', text: 'تصرف على الإعلانات ولا تعرف ما الذي يجلب العملاء؟ نبني حملات ومحتوى نقيس نتائجه، ويحوّل الزوار إلى عملاء محتملين.' },
      { id: 'video', short: 'الإنتاج المرئي', title: 'الإنتاج المرئي وصناعة المحتوى', text: 'محتواك لا يوقف أحداً عن التمرير؟ ننتج فيديو وموشن جرافيك لمنصاتك وحملاتك.' },
      { id: 'photo', short: 'استوديو التصوير', title: 'التصوير الاحترافي والإنتاج الإعلامي', text: 'صور جاهزة لا تشبه منتجك؟ استوديو داخلي بفريقه ومعداته، لصور حقيقية لمنتجاتك وفريقك ومكانك.' },
    ],
  },
  process: {
    h2: 'من أول رسالة إلى عرض مكتوب',
    steps: [
      { title: 'رد خلال ٤ ساعات عمل', text: 'تكتب لنا على واتساب أو من النموذج ما الذي يعطّل عملك، ونرد خلال ٤ ساعات عمل لنحدد موعد الجلسة.' },
      { title: 'جلسة معمارية خلال ٤٨ ساعة', text: 'نجلس معك لنفهم أنظمتك الحالية وما يربط بينها، ونرسم معك المنظومة التي تحتاجها.' },
      { title: 'عرض مكتوب خلال ٥ أيام', text: 'تستلم خطة المنظومة بأجزائها ومراحلها وتكلفتها، ثم تقرر.' },
    ],
    v1: { title: 'طلب جلسة جديد', msg: 'وصلنا طلبك. سنرد عليك خلال ٤ ساعات عمل لنحدد موعد الجلسة.', time: '١٠:١٢ ص', status: 'تم الاستلام' },
    v2: { title: 'الجلسة المعمارية', days: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'], slots: ['١٠:٠٠ ص', '١١:٣٠ ص', '٢:٠٠ م'], picked: 'موعدك' },
    v3: { title: 'خطة المنظومة', parts: ['الموقع والمنصات', 'نظام ERP', 'الأتمتة والربط', 'المراحل والجدول الزمني', 'التكلفة'] },
  },
  assistant: {
    h2: 'لا تفتح النظام. دع مساعدك الذكي ينجز العمل.',
    lead: 'نبني في الأنظمة التي نسلّمها مساعداً ذكياً على تيليجرام يفهم العربية: اطلب منه إصدار فاتورة أو تلخيص مبيعات اليوم، فينفّذ داخل نظامك.',
    cta: 'اطلب عرضاً حياً للمساعد',
    window: 'مساعد لُبّ',
    windowSub: 'تيليجرام · محادثة توضيحية',
    u1: 'أصدر فاتورة للطلب الأخير',
    a1: 'تم إنشاء الفاتورة وإرسالها للعميل.',
    invoice: 'فاتورة ضريبية',
    u2: 'لخّص مبيعات اليوم',
    a2: 'هذا ملخص مبيعات اليوم حسب الساعة.',
  },
  booking: {
    h2: 'ابدأ بمحادثة على واتساب',
    lead: 'أخبرنا ما الذي يعطّل عملك اليوم. نرد خلال ٤ ساعات عمل لنحدد جلسة نفهم فيها أنظمتك ونرسم معك الحل، ولا نسأل عن الميزانية قبل الجلسة.',
    fields: {
      name: 'الاسم الكامل',
      company: 'اسم المنشأة',
      email: 'البريد الإلكتروني',
      whatsapp: 'رقم واتساب',
      stage: 'مرحلة المنشأة',
      service: 'الخدمة الأساسية',
      description: 'صف التحدي الذي تواجهه',
      optional: 'اختياري',
    },
    stages: ['في مرحلة التأسيس', 'تعمل ومستقرة', 'تتوسع محلياً', 'منظمة كبيرة'],
    serviceUnsure: 'لست متأكداً بعد',
    choose: 'اختر',
    submit: 'أرسل طلب الجلسة',
    sending: 'جارٍ الإرسال',
    sent: 'وصلنا طلب جلستك.',
    sentNext: 'نرد عليك خلال ٤ ساعات عمل لنحدد موعد الجلسة.',
    failed: 'تعذّر إرسال الطلب الآن. حاول مرة أخرى بعد دقائق.',
    errors: {
      name: 'اكتب اسمك الكامل',
      company: 'اكتب اسم منشأتك',
      email: 'اكتب بريداً إلكترونياً صحيحاً، مثل name@company.com',
      whatsapp: 'اكتب رقم واتساب مع رمز الدولة',
      stage: 'اختر مرحلة منشأتك',
      service: 'اختر الخدمة الأقرب لما تحتاجه',
    },
  },
  acc: { clients: 'لُبّ', services: 'خدماتنا', assistant: 'مساعدك الذكي', work: 'مختارة', process: 'عرض مكتوب', booking: 'واتساب', tag: 'نظامٌ واحد.' },
  footer: { line: 'لُبّ المتكاملة · الرياض، المملكة العربية السعودية', privacy: 'سياسة الخصوصية', terms: 'الشروط والأحكام', rights: 'جميع الحقوق محفوظة', tag: 'شريكٌ واحد. نظامٌ واحد.', company: 'لُبّ', contact: 'تواصل', follow: 'تابعنا' },
};

const en: HomeCopy = {
  lang: 'en',
  dir: 'ltr',
  meta: {
    title: 'LUBB Integrated | Websites, ERP, automation and brand, one team in Riyadh',
    description:
      'Running your business across Excel, WhatsApp and five vendors? LUBB Integrated builds your website, ERP, automation and brand with one team in Riyadh, and runs them with you. Message us on WhatsApp for a reply within 4 business hours.',
  },
  skip: 'Skip to content',
  nav: {
    services: 'Services',
    work: 'Work',
    process: 'How we work',
    assistant: 'AI assistant',
    switchLabel: 'العربية',
    switchHref: '/',
    switchLang: 'ar',
    menu: 'Menu',
    close: 'Close menu',
    home: 'LUBB Integrated, home',
  },
  city: 'Riyadh',
  book: 'Book a session by form',
  bookShort: 'Form',
  replyNote: 'Reply within 4 business hours',
  hero: {
    h1a: 'Run your business',
    h1b: 'on one system.',
    lead: 'A store on one platform, orders in WhatsApp, accounts in Excel, and every vendor blaming the next. LUBB is one team in Riyadh that builds your website, systems, automation and brand, connects them, and runs them with you after launch.',
    rowLabel: 'The eight services',
    secondary: 'Browse the services',
  },
  whatsapp: { href: waHref('en'), label: 'Chat with us on WhatsApp', short: 'WhatsApp' },
  form: { link: 'Or book a session by form', head: 'Prefer a form?', lead: 'Leave your details and we contact you on WhatsApp or email within 4 business hours.' },
  clients: {
    h2: 'Businesses that work with LUBB',
    lead: 'From Riyadh to the Netherlands: websites, systems, brands and campaigns we built for our clients.',
    next: 'Start your project with us',
  },
  work: {
    h2: 'Selected work',
    lead: 'Real screens from projects we delivered.',
  },
  bridge: 'Five different vendors running your business?',
  manifesto: {
    before:
      'One team for the website, an agency for marketing, a third company for the accounting system: you pay for every gap between them. At LUBB the website, systems, automation and content live in one system, with one contract and',
    strong: 'one point of accountability',
    after: '.',
  },
  services: {
    h2: 'Services',
    lead: 'Start with the problem that slows you down today. Each service fixes one part of it and works with the rest as one system.',
    rowAction: 'Read about this service',
    items: [
      { id: 'web', short: 'Web platforms', title: 'Websites and digital platforms', text: 'A website that brings no leads and connects to nothing? We build sites, platforms and stores that explain what you offer and send orders straight into your systems.' },
      { id: 'erp', short: 'ERP systems', title: 'ERP and digital transformation', text: 'Sales in one file, stock in another? We bring sales, stock and accounting into one system, built with e-invoicing requirements in mind.' },
      { id: 'automation', short: 'Automation', title: 'Operations systems and automation', text: 'Your team copying data between the store, the accounts and WhatsApp? We connect your systems so data moves on its own, and your team keeps the decisions.' },
      { id: 'cloud', short: 'Cloud and IT', title: 'Infrastructure and cloud', text: 'When the server or network fails, work stops? We build cloud, networks and security that keep your systems up.' },
      { id: 'brand', short: 'Brand and design', title: 'Brand identity and creative design', text: 'Your brand looks different everywhere? We design a logo, visual identity and usage guide so every touchpoint looks like one company.' },
      { id: 'marketing', short: 'Marketing and content', title: 'Digital marketing and content', text: 'Spending on ads without knowing what brings customers? We run campaigns and content we measure, turning visitors into leads.' },
      { id: 'video', short: 'Visual production', title: 'Visual production', text: 'Content nobody stops scrolling for? We produce video and motion graphics for your platforms and campaigns.' },
      { id: 'photo', short: 'Photo studio', title: 'Photography and media production', text: 'Stock photos that look nothing like your product? An in-house studio with its own team and equipment shoots your real products, team and space.' },
    ],
  },
  process: {
    h2: 'From first message to a written proposal',
    steps: [
      { title: 'A reply within 4 business hours', text: 'Tell us on WhatsApp or through the form what is slowing your business down, and we reply within 4 business hours to set the session.' },
      { title: 'An architecture session within 48 hours', text: 'We sit with you to understand your current systems and what connects them, and map the system you need.' },
      { title: 'A written proposal within 5 days', text: 'You receive the plan for your system, its parts, phases and cost, and then you decide.' },
    ],
    v1: { title: 'New session request', msg: 'We have your request. We will reply within 4 business hours to set the session.', time: '10:12 AM', status: 'Received' },
    v2: { title: 'Architecture session', days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu'], slots: ['10:00 AM', '11:30 AM', '2:00 PM'], picked: 'Your slot' },
    v3: { title: 'System plan', parts: ['Website and platforms', 'ERP system', 'Automation and integration', 'Phases and timeline', 'Cost'] },
  },
  assistant: {
    h2: 'Skip the screens. Let your AI assistant do the work.',
    lead: 'We build an Arabic-speaking AI assistant on Telegram into the systems we deliver: ask it to issue an invoice or summarise today’s sales, and it does it inside your system.',
    cta: 'Request a live assistant demo',
    window: 'LUBB assistant',
    windowSub: 'Telegram · sample conversation',
    u1: 'Issue an invoice for the last order',
    a1: 'The invoice is created and sent to the customer.',
    invoice: 'Tax invoice',
    u2: 'Summarise today’s sales',
    a2: 'Here is today’s sales summary by hour.',
  },
  booking: {
    h2: 'Start with a WhatsApp chat',
    lead: 'Tell us what is slowing your business down. We reply within 4 business hours to set a session where we map your systems and the fix with you, and we do not ask about budget before it.',
    fields: {
      name: 'Full name',
      company: 'Company',
      email: 'Email',
      whatsapp: 'WhatsApp number',
      stage: 'Company stage',
      service: 'Main service',
      description: 'Describe the challenge you face',
      optional: 'optional',
    },
    stages: ['Founding', 'Operating and stable', 'Expanding locally', 'Large organisation'],
    serviceUnsure: 'Not sure yet',
    choose: 'Choose',
    submit: 'Send session request',
    sending: 'Sending',
    sent: 'We have your session request.',
    sentNext: 'We reply within 4 business hours to set the session.',
    failed: 'The request could not be sent right now. Please try again in a few minutes.',
    errors: {
      name: 'Write your full name',
      company: 'Write your company name',
      email: 'Write a valid email, like name@company.com',
      whatsapp: 'Write a WhatsApp number with the country code',
      stage: 'Choose your company stage',
      service: 'Choose the service closest to what you need',
    },
  },
  acc: { clients: 'LUBB', services: 'Services', assistant: 'AI assistant', work: 'work', process: 'written proposal', booking: 'WhatsApp', tag: 'One system.' },
  footer: { line: 'LUBB Integrated · Riyadh, Saudi Arabia', privacy: 'Privacy policy', terms: 'Terms and conditions', rights: 'All rights reserved', tag: 'One partner. One system.', company: 'LUBB', contact: 'Contact', follow: 'Follow us' },
};

export const HOME_COPY: Record<Lang, HomeCopy> = { ar, en };
