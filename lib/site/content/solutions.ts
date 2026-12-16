// Solution pages (/solutions/[slug]), IA v2 §4.16–4.18. Arabic is written natively; English is its own edition.
// Proof or silence (PRODUCT.md): no clients, figures, results or certifications. ZATCA / PDPL / NCA: "built with the
// requirements in mind", never "certified" or "fully compliant".

import type { Lang, SolutionId, SolutionPage } from '@/lib/site/types';

const PRIMARY_AR = 'احجز جلسة معمارية لمشروعك';
const PRIMARY_EN = 'Book an architecture session';

/* ------------------------------------------------------------------ scale-ups */

const scaleUpsAr: SolutionPage = {
  id: 'scale-ups',
  slug: 'scale-ups',
  meta: {
    title: 'حلول الشركات الناهضة | لُبّ المتكاملة',
    description:
      'لشركات من ١٠–٥٠ موظفاً تدير عملياتها على الإكسيل والواتساب: فريق واحد يبني نظامك الأساسي وأتمتتك وموقعك وهويتك، ويشغّلها معك بعد الإطلاق بمسؤولية واحدة.',
  },
  name: 'الشركات الناهضة',
  who: 'شركات من ١٠–٥٠ موظفاً تدير عملياتها على الإكسيل والواتساب.',
  hero: {
    h1: { text: 'شركتك تنمو. أنظمتها يجب أن تنمو معها', acc: 'أنظمتها' },
    lead: 'حين يتجاوز فريقك عشرة موظفين، لا يعود الإكسيل والواتساب كافيين. نبني لك النظام والموقع والهوية التي تحتاجها المرحلة القادمة، بفريق واحد ومسؤولية واحدة.',
    primary: PRIMARY_AR,
    secondary: { label: 'التحديات التي نحلها', href: '#challenges' },
  },
  challenges: {
    h2: { text: 'تحديات الشركة في مرحلة النمو', acc: 'مرحلة النمو' },
    items: [
      { title: 'العمليات على الإكسيل والواتساب', text: 'الطلبات في المحادثات، والأرقام في ملفات متفرقة، ولا أحد يرى الصورة كاملة.' },
      { title: 'فواتير تُصدر يدوياً', text: 'كل فاتورة تأخذ وقتاً، والفوترة الإلكترونية من زاتكا تحتاج نظاماً مبنياً لها.' },
      { title: 'تسويق بلا خطة', text: 'منشورات متقطعة وحملات لا تعرف أي منها جلب عميلاً فعلاً.' },
      { title: 'هوية أصغر من الشركة', text: 'شعار وموقع من أيام البداية لا يقنعان عميلاً أكبر منك.' },
      { title: 'كل طلب جديد يعني عملاً يدوياً أكثر', text: 'العمل اليدوي يكبر مع المبيعات، فتزيد التكلفة قبل أن يزيد الربح.' },
    ],
  },
  answer: {
    h2: { text: 'منظومة واحدة بدل حلول متفرقة', acc: 'منظومة واحدة' },
    text: 'نبدأ من عملياتك لا من الشاشات. نرسم كيف تتحرك الطلبات والفواتير والمخزون اليوم، ثم نبني نظاماً أساسياً يجمعها، ونربطه بموقعك وقنواتك، ونعطي الشركة هوية وتسويقاً بحجم طموحها. كل ذلك بفريق واحد يعرف كيف تتصل الأجزاء ببعض.',
  },
  services: {
    h2: { text: 'الخدمات التي تحتاجها هذه المرحلة', acc: 'الخدمات' },
    items: [
      { id: 'erp', why: 'نظام ERP أساسي يجمع المبيعات والمخزون والفواتير في مكان واحد، مع مراعاة متطلبات الفوترة الإلكترونية.' },
      { id: 'automation', why: 'نربط الواتساب والنماذج والنظام ببعض، فتتحرك الطلبات والموافقات دون نسخ ولصق.' },
      { id: 'web', why: 'موقع يشرح ما تقدمه بوضوح، ويحوّل الزائر إلى محادثة على الواتساب أو طلب عرض سعر.' },
      { id: 'brand', why: 'هوية بصرية متماسكة تُظهر الشركة بحجمها الحقيقي أمام العملاء الكبار.' },
      { id: 'marketing', why: 'خطة محتوى وحملات قابلة للقياس، تعرف منها أي قناة تجلب عملاء فعلاً.' },
    ],
  },
  path: {
    h2: { text: 'مسار النضج الرقمي لشركتك', acc: 'النضج الرقمي' },
    steps: [
      { title: 'تشخيص العمليات', text: 'جلسة معمارية نفهم فيها كيف تعمل الشركة اليوم، وأين يضيع الوقت والبيانات.' },
      { title: 'الأساس التشغيلي', text: 'نظام أساسي للمبيعات والمخزون والفواتير يحل محل ملفات الإكسيل.' },
      { title: 'الربط والأتمتة', text: 'نربط النظام بالموقع والواتساب، ونؤتمت المهام التي تتكرر كل يوم.' },
      { title: 'الهوية والحضور الرقمي', text: 'هوية وموقع يعكسان حجم الشركة الحقيقي ويقنعان عملاء أكبر.' },
      { title: 'التشغيل والنمو', text: 'نشغّل المنظومة معك بعد الإطلاق، ونضيف التسويق حين يكون الأساس جاهزاً.' },
    ],
  },
  faq: {
    h2: { text: 'أسئلة الشركات الناهضة', acc: 'الشركات الناهضة' },
    items: [
      {
        q: 'هل شركتنا صغيرة على نظام ERP؟',
        a: 'ليس بالضرورة. إذا كان فريقك يدخل البيانات نفسها في أكثر من ملف، أو يبحث عن الطلبات في محادثات الواتساب، فأنت تحتاج نظاماً أساسياً. نبدأ بما تحتاجه الآن ونترك المجال للتوسع.',
      },
      {
        q: 'هل يجب أن ننفذ كل الخدمات معاً؟',
        a: 'لا. نقترح ترتيباً يبدأ بما يؤثر أكثر على تشغيلك، وغالباً يكون النظام والأتمتة. بقية الأجزاء تأتي على مراحل، والفريق نفسه يبنيها كلها.',
      },
      {
        q: 'كم تستغرق المرحلة الأولى؟',
        a: 'يتحدد ذلك بعد الجلسة المعمارية. تستلم خلال ٥ أيام عمل عرضاً مكتوباً فيه المراحل والجدول الزمني لكل مرحلة.',
      },
      {
        q: 'ماذا عن الفوترة الإلكترونية وزاتكا؟',
        a: 'نبني نظام الفواتير مع مراعاة متطلبات الفوترة الإلكترونية من هيئة الزكاة والضريبة والجمارك، ونراجع معك ما ينطبق على منشأتك.',
      },
      {
        q: 'ماذا يحدث لبياناتنا الحالية في الإكسيل؟',
        a: 'ننقلها إلى النظام الجديد بعد تنظيفها وترتيبها، ونراجعها معك قبل أن يبدأ فريقك العمل عليه.',
      },
      {
        q: 'من نتواصل معه بعد الإطلاق؟',
        a: 'الفريق نفسه الذي بنى المنظومة. جهة واحدة مسؤولة عن الموقع والنظام والأتمتة، فلا تحتاج أن تبحث عن المورد المسؤول عن كل مشكلة.',
      },
    ],
  },
  close: {
    h2: { text: 'ابدأ بجلسة معمارية لشركتك', acc: 'جلسة معمارية' },
    text: 'نجلس معك لنفهم عملياتك الحالية، ونرسم المنظومة التي تحتاجها المرحلة القادمة. نرد خلال ٤ ساعات عمل.',
  },
};

const scaleUpsEn: SolutionPage = {
  id: 'scale-ups',
  slug: 'scale-ups',
  meta: {
    title: 'Solutions for scale-ups | LUBB Integrated',
    description:
      'For companies of 10–50 staff running on Excel and WhatsApp: one team builds your core system, automation, website and brand, then runs them with you.',
  },
  name: 'Scale-ups',
  who: 'Companies of 10–50 staff that run operations on Excel and WhatsApp.',
  hero: {
    h1: { text: 'Your company is growing. Its systems should grow too.', acc: 'systems' },
    lead: 'Past ten people, Excel and WhatsApp stop being enough. We build the system, website and brand your next stage needs, with one team and one point of accountability.',
    primary: PRIMARY_EN,
    secondary: { label: 'The problems we solve', href: '#challenges' },
  },
  challenges: {
    h2: { text: 'What gets in the way of growth', acc: 'growth' },
    items: [
      { title: 'Operations on Excel and WhatsApp', text: 'Orders live in chats, figures live in scattered files, and nobody sees the whole picture.' },
      { title: 'Invoices issued by hand', text: 'Every invoice takes time, and ZATCA e-invoicing needs a system built for it.' },
      { title: 'Marketing without a plan', text: 'Posts come and go, and no one can say which campaign brought in a customer.' },
      { title: 'A brand smaller than the company', text: 'A logo and website from the early days do not convince a larger client.' },
      { title: 'More orders, more manual work', text: 'Manual work grows with sales, so costs rise before profit does.' },
    ],
  },
  answer: {
    h2: { text: 'One system instead of scattered fixes', acc: 'One system' },
    text: 'We start with how you operate, not with screens. We map how orders, invoices and stock move today, build a core system that holds them, connect it to your website and channels, and give the company a brand and marketing that match its ambition. One team that knows how every part connects.',
  },
  services: {
    h2: { text: 'The services this stage needs', acc: 'services' },
    items: [
      { id: 'erp', why: 'A core ERP that brings sales, stock and invoices into one place, built with e-invoicing requirements in mind.' },
      { id: 'automation', why: 'WhatsApp, forms and your system connected, so orders and approvals move without copy and paste.' },
      { id: 'web', why: 'A website that explains what you offer and turns visitors into a WhatsApp chat or a quote request.' },
      { id: 'brand', why: 'A consistent visual identity that shows the company at its real size to larger clients.' },
      { id: 'marketing', why: 'A content plan and measurable campaigns that show which channel actually brings customers.' },
    ],
  },
  path: {
    h2: { text: 'Your path to a digital operation', acc: 'digital operation' },
    steps: [
      { title: 'Diagnose operations', text: 'An architecture session to understand how the company works today and where time and data get lost.' },
      { title: 'Core system', text: 'One system for sales, stock and invoices that replaces the spreadsheets.' },
      { title: 'Connect and automate', text: 'We connect the system to your website and WhatsApp and automate the tasks that repeat every day.' },
      { title: 'Brand and presence', text: 'A brand and website that reflect the company’s real size and convince larger clients.' },
      { title: 'Run and grow', text: 'We run the system with you after launch and add marketing once the foundation is ready.' },
    ],
  },
  faq: {
    h2: { text: 'Questions from scale-ups', acc: 'scale-ups' },
    items: [
      {
        q: 'Are we too small for an ERP?',
        a: 'Not necessarily. If your team enters the same data in several files, or searches WhatsApp chats for orders, you need a core system. We start with what you need now and leave room to grow.',
      },
      {
        q: 'Do we have to take every service at once?',
        a: 'No. We propose an order that starts with what affects your operations most, usually the system and automation. The rest follows in phases, built by the same team.',
      },
      {
        q: 'How long does the first phase take?',
        a: 'That is set after the architecture session. Within 5 working days you receive a written proposal with the phases and a timeline for each.',
      },
      {
        q: 'What about ZATCA e-invoicing?',
        a: 'We build invoicing with ZATCA e-invoicing requirements in mind and review with you which requirements apply to your business.',
      },
      {
        q: 'What happens to our data in Excel?',
        a: 'We clean it, structure it and move it into the new system, and review it with you before your team starts working in it.',
      },
      {
        q: 'Who do we call after launch?',
        a: 'The same team that built the system. One party is responsible for the website, the system and the automation, so you never have to work out which vendor owns a problem.',
      },
    ],
  },
  close: {
    h2: { text: 'Start with an architecture session for your company', acc: 'architecture session' },
    text: 'We sit with you to understand how you operate today and map the system your next stage needs. We reply within 4 business hours.',
  },
};

/* ------------------------------------------------------------------ ecommerce */

const ecommerceAr: SolutionPage = {
  id: 'ecommerce',
  slug: 'ecommerce',
  meta: {
    title: 'حلول التجارة الإلكترونية | لُبّ المتكاملة',
    description:
      'لمتاجر سلة وزد التي وصلت إلى سقف المنصة: نربط المتجر بالمخزون والمحاسبة والدفع والشحن والفوترة الإلكترونية، وندير الإعلانات على بيانات المتجر الفعلية.',
  },
  name: 'التجارة الإلكترونية',
  who: 'متاجر على سلة وزد وصلت إلى سقف لا تتجاوزه المنصة وحدها.',
  hero: {
    h1: { text: 'متجرك يحتاج منظومة كاملة، لا منصة فقط', acc: 'منظومة كاملة' },
    lead: 'المتجر واجهة، وخلفه مخزون وطلبات وشحن وفواتير وإعلانات. نربطها كلها في منظومة واحدة، فيبيع المتجر أكثر دون أن يكبر العمل اليدوي معه.',
    primary: PRIMARY_AR,
    secondary: { label: 'التحديات التي نحلها', href: '#challenges' },
  },
  challenges: {
    h2: { text: 'أين يتوقف نمو المتجر', acc: 'نمو المتجر' },
    items: [
      { title: 'متجر بطيء', text: 'كل ثانية تأخير في التحميل تعني زواراً يغادرون قبل أن يروا المنتج.' },
      { title: 'أنظمة لا تتحدث مع بعضها', text: 'المتجر في مكان، والمحاسبة في مكان، والشحن في مكان ثالث، وفريقك ينقل البيانات بينها يدوياً.' },
      { title: 'فواتير وزاتكا', text: 'الفاتورة الإلكترونية يجب أن تخرج مع كل طلب، لا أن تُجهّز في آخر الشهر.' },
      { title: 'إعلانات لا تتحول إلى طلبات', text: 'ميزانية تُصرف على النقرات، دون ربط واضح بالمبيعات الفعلية في المتجر.' },
      { title: 'فوضى المخزون والطلبات', text: 'منتجات تُباع وهي نافدة، وطلبات تتأخر لأن أحداً لم يعرف أنها وصلت.' },
    ],
  },
  answer: {
    h2: { text: 'المتجر والمخزون والمحاسبة في نظام واحد', acc: 'نظام واحد' },
    text: 'نطوّر متجرك الحالي على سلة أو زد، أو نبني متجراً مخصصاً حين تحتاجه فعلاً. نربطه بنظام للمخزون والمحاسبة، ونصل الدفع والشحن والفوترة الإلكترونية ببعض. ثم ندير الإعلانات والمحتوى على بيانات المتجر نفسه، لا على التخمين.',
  },
  services: {
    h2: { text: 'الخدمات التي يحتاجها متجرك', acc: 'متجرك' },
    items: [
      { id: 'web', why: 'متجر سريع على سلة أو زد أو Shopify، أو متجر مخصص على Next.js حين تتجاوز احتياجاتك قوالب المنصة.' },
      { id: 'erp', why: 'نظام يربط المخزون والطلبات بالمحاسبة، فيعرف فريقك المتوفر والمباع دون جرد يدوي.' },
      { id: 'automation', why: 'الطلب ينتقل من المتجر إلى شركة الشحن والفاتورة ورسالة العميل على الواتساب تلقائياً.' },
      { id: 'marketing', why: 'حملات أداء مدفوعة تُقاس بالطلبات الفعلية في المتجر، لا بعدد النقرات.' },
      { id: 'photo', why: 'تصوير منتجات في استوديو داخلي، بصور متسقة تخدم المتجر والإعلانات معاً.' },
    ],
  },
  path: {
    h2: { text: 'خطوات بناء منظومة المتجر', acc: 'منظومة المتجر' },
    steps: [
      { title: 'مراجعة المتجر', text: 'نراجع السرعة ومسار الشراء والأنظمة المرتبطة، ونحدد أين يتوقف النمو.' },
      { title: 'قرار المنصة', text: 'نبقى على سلة أو زد ونطوّر المتجر، أو ننتقل إلى متجر مخصص. نشرح السبب في الحالتين.' },
      { title: 'الربط', text: 'نصل المتجر بالمخزون والمحاسبة والدفع والشحن والفوترة الإلكترونية.' },
      { title: 'المحتوى والإعلانات', text: 'صور منتجات وحملات أداء مبنية على بيانات المتجر الفعلية.' },
      { title: 'التشغيل والتحسين', text: 'نتابع الأرقام معك بعد الإطلاق، ونحسّن ما يبطئ البيع.' },
    ],
  },
  stack: {
    h2: { text: 'المنصات والتكاملات التي نعمل عليها', acc: 'التكاملات' },
    groups: [
      { title: 'منصات المتاجر', items: ['سلة', 'زد', 'Shopify', 'WooCommerce', 'متجر مخصص على Next.js'] },
      { title: 'الدفع', items: ['مدى', 'STC Pay', 'تمارا', 'تابي', 'Apple Pay'] },
      { title: 'الشحن', items: ['سمسا', 'أرامكس', 'DHL'] },
      { title: 'الفوترة الإلكترونية', items: ['واجهة زاتكا البرمجية (ZATCA API)'] },
    ],
  },
  faq: {
    h2: { text: 'أسئلة أصحاب المتاجر', acc: 'المتاجر' },
    items: [
      {
        q: 'هل يجب أن نترك سلة أو زد؟',
        a: 'ليس دائماً. كثير من المتاجر تكفيها المنصة الحالية بعد تحسين السرعة والربط. نوصي بمتجر مخصص فقط حين تمنعك المنصة من شيء تحتاجه فعلاً، ونشرح السبب في العرض المكتوب.',
      },
      {
        q: 'هل يمكن ربط متجر سلة أو زد بنظام محاسبة؟',
        a: 'نعم، عبر الواجهات البرمجية للمنصة. نربط الطلبات والمخزون بالنظام المحاسبي، فتنتقل البيانات دون إدخال يدوي.',
      },
      {
        q: 'ماذا عن الفوترة الإلكترونية وزاتكا؟',
        a: 'نبني الفوترة مع مراعاة متطلبات الفوترة الإلكترونية من هيئة الزكاة والضريبة والجمارك، ونربطها بواجهة زاتكا البرمجية حين تنطبق على منشأتك.',
      },
      {
        q: 'ماذا يحدث لمتجرنا أثناء الانتقال؟',
        a: 'نبني المتجر الجديد بالتوازي، ويبقى الحالي يعمل حتى ننقل المنتجات والعملاء والطلبات ونختبرها. ونحافظ على روابط المنتجات أو نحوّلها حتى لا تخسر ظهورك في البحث.',
      },
      {
        q: 'هل تديرون الإعلانات أيضاً؟',
        a: 'نعم. ندير حملات الأداء المدفوعة ونقيسها بالطلبات الفعلية. ولأن الفريق نفسه بنى المتجر، نعرف أين تتعثر عملية الشراء ونصلحها.',
      },
      {
        q: 'هل تصوّرون المنتجات؟',
        a: 'نعم، في استوديو داخلي بفريق ومعدات خاصة بنا. الصور نفسها تخدم المتجر والإعلانات والمحتوى.',
      },
      {
        q: 'من أين نبدأ؟',
        a: 'من جلسة معمارية نراجع فيها متجرك وأنظمته الحالية. بعدها تستلم خلال ٥ أيام عمل عرضاً مكتوباً بالخطوات والأولويات.',
      },
    ],
  },
  close: {
    h2: { text: 'ابدأ بمراجعة متجرك', acc: 'متجرك' },
    text: 'في الجلسة المعمارية نراجع متجرك وطلباتك وأنظمتك، ونحدد أين يتوقف النمو. نرد خلال ٤ ساعات عمل.',
  },
};

const ecommerceEn: SolutionPage = {
  id: 'ecommerce',
  slug: 'ecommerce',
  meta: {
    title: 'E-commerce solutions | LUBB Integrated',
    description:
      'For Salla and Zid stores at the platform’s ceiling: we connect the store to stock, accounting, payments, shipping and e-invoicing, and run ads on store data.',
  },
  name: 'E-commerce',
  who: 'Stores on Salla and Zid that have hit a ceiling the platform alone cannot lift.',
  hero: {
    h1: { text: 'Your store needs a whole system, not just a platform', acc: 'whole system' },
    lead: 'The store is the front. Behind it sit stock, orders, shipping, invoices and ads. We connect them into one system, so the store sells more without the manual work growing with it.',
    primary: PRIMARY_EN,
    secondary: { label: 'The problems we solve', href: '#challenges' },
  },
  challenges: {
    h2: { text: 'Where store growth stalls', acc: 'store growth' },
    items: [
      { title: 'A slow store', text: 'Every second of loading time sends visitors away before they see the product.' },
      { title: 'Systems that do not talk', text: 'The store, the accounting and the shipping each sit apart, and your team moves data between them by hand.' },
      { title: 'Invoices and ZATCA', text: 'An e-invoice should go out with every order, not be prepared at the end of the month.' },
      { title: 'Ads that do not turn into orders', text: 'Budget spent on clicks, with no clear link to the sales the store actually makes.' },
      { title: 'Stock and order chaos', text: 'Products sold while out of stock, and orders delayed because nobody knew they arrived.' },
    ],
  },
  answer: {
    h2: { text: 'Store, stock and accounting in one system', acc: 'one system' },
    text: 'We improve your current Salla or Zid store, or build a custom store when you truly need one. We connect it to a system for stock and accounting, and link payments, shipping and e-invoicing. Then we run ads and content on the store’s own data, not on guesswork.',
  },
  services: {
    h2: { text: 'The services your store needs', acc: 'services' },
    items: [
      { id: 'web', why: 'A fast store on Salla, Zid or Shopify, or a custom Next.js store once your needs outgrow the platform’s templates.' },
      { id: 'erp', why: 'A system that ties stock and orders to accounting, so your team knows what is available and what sold without a manual count.' },
      { id: 'automation', why: 'Each order moves from the store to the courier, the invoice and the customer’s WhatsApp message on its own.' },
      { id: 'marketing', why: 'Paid performance campaigns measured by real orders in the store, not by clicks.' },
      { id: 'photo', why: 'Product photography in our in-house studio, with consistent images that serve the store and the ads alike.' },
    ],
  },
  path: {
    h2: { text: 'How we build your store system', acc: 'store system' },
    steps: [
      { title: 'Store review', text: 'We review speed, the checkout path and the connected systems, and find where growth stops.' },
      { title: 'Platform decision', text: 'Stay on Salla or Zid and improve the store, or move to a custom build. We explain the reason either way.' },
      { title: 'Integration', text: 'We connect the store to stock, accounting, payments, shipping and e-invoicing.' },
      { title: 'Content and ads', text: 'Product photography and performance campaigns built on the store’s real data.' },
      { title: 'Run and improve', text: 'We follow the numbers with you after launch and fix what slows down sales.' },
    ],
  },
  stack: {
    h2: { text: 'Platforms and integrations we work with', acc: 'integrations' },
    groups: [
      { title: 'Store platforms', items: ['Salla', 'Zid', 'Shopify', 'WooCommerce', 'Custom Next.js store'] },
      { title: 'Payments', items: ['mada', 'STC Pay', 'Tamara', 'Tabby', 'Apple Pay'] },
      { title: 'Shipping', items: ['SMSA', 'Aramex', 'DHL'] },
      { title: 'E-invoicing', items: ['ZATCA API'] },
    ],
  },
  faq: {
    h2: { text: 'Questions from store owners', acc: 'store owners' },
    items: [
      {
        q: 'Do we have to leave Salla or Zid?',
        a: 'Not always. Many stores are well served by their current platform once speed and integrations are fixed. We recommend a custom store only when the platform blocks something you truly need, and we explain why in the written proposal.',
      },
      {
        q: 'Can a Salla or Zid store connect to an accounting system?',
        a: 'Yes, through the platform’s APIs. We connect orders and stock to the accounting system, so data moves without manual entry.',
      },
      {
        q: 'What about ZATCA e-invoicing?',
        a: 'We build invoicing with ZATCA e-invoicing requirements in mind and connect it to the ZATCA API where it applies to your business.',
      },
      {
        q: 'What happens to our store during a move?',
        a: 'We build the new store in parallel and keep the current one running until products, customers and orders are moved and tested. We keep or redirect product URLs so you do not lose search visibility.',
      },
      {
        q: 'Do you run the ads too?',
        a: 'Yes. We run paid performance campaigns and measure them by real orders. Because the same team built the store, we know where checkout breaks down and fix it.',
      },
      {
        q: 'Do you photograph products?',
        a: 'Yes, in our in-house studio with our own team and equipment. The same images serve the store, the ads and your content.',
      },
      {
        q: 'Where do we start?',
        a: 'With an architecture session where we review your store and its current systems. Within 5 working days you receive a written proposal with the steps and priorities.',
      },
    ],
  },
  close: {
    h2: { text: 'Start with a review of your store', acc: 'review' },
    text: 'In the architecture session we review your store, orders and systems, and find where growth stops. We reply within 4 business hours.',
  },
};

/* ------------------------------------------------------------------ enterprise */

const enterpriseAr: SolutionPage = {
  id: 'enterprise',
  slug: 'enterprise',
  meta: {
    title: 'حلول الشركات والمنشآت | لُبّ المتكاملة',
    description:
      'للمنشآت من ٥٠ موظفاً فأكثر: نحدّث الأنظمة القديمة والبنية التحتية على مراحل، مع مراعاة متطلبات زاتكا وPDPL، بخطة مكتوبة تفهمها لجنة القرار كاملة.',
  },
  name: 'الشركات والمنشآت',
  who: 'منشآت من ٥٠ موظفاً فأكثر، بأنظمة قديمة وقرارات تمر عبر لجنة.',
  hero: {
    h1: { text: 'تحديث أنظمة منشأتك دون إيقاف أعمالها', acc: 'دون إيقاف' },
    lead: 'أنظمة قديمة لا تتحدث مع بعضها، وبنية تحتية تقادمت، ومتطلبات تنظيمية تزيد. نحدّث ذلك على مراحل، بخطة مكتوبة تفهمها الإدارة التقنية والمالية والمشتريات معاً.',
    primary: PRIMARY_AR,
    secondary: { label: 'تحديات المنشآت', href: '#challenges' },
  },
  challenges: {
    h2: { text: 'تحديات المنشآت القائمة', acc: 'المنشآت' },
    items: [
      { title: 'أنظمة قديمة', text: 'أنظمة بُنيت لمرحلة سابقة، يصعب تطويرها ويعتمد تشغيلها على أشخاص بعينهم.' },
      { title: 'بنية تحتية مبعثرة', text: 'خوادم وشبكات وتراخيص أُضيفت على مر السنين دون خطة واحدة تجمعها.' },
      { title: 'أقسام لا تتكامل', text: 'المالية والمبيعات والمخزون والموارد البشرية في أنظمة منفصلة، والأرقام تُطابق يدوياً.' },
      { title: 'متطلبات تنظيمية متزايدة', text: 'زاتكا ونظام حماية البيانات الشخصية وضوابط الهيئة الوطنية للأمن السيبراني، وكلها تمس الأنظمة نفسها.' },
      { title: 'تقارير تنفيذية متأخرة', text: 'الإدارة تنتظر أياماً لتقرير يُجمع من عدة ملفات، فيصل القرار متأخراً.' },
    ],
  },
  answer: {
    h2: { text: 'تحديث على مراحل بمسؤولية واحدة', acc: 'مسؤولية واحدة' },
    text: 'لا نطلب منك استبدال كل شيء دفعة واحدة. نحلل الأنظمة القائمة، ونحدد ما يبقى وما يُستبدل وما يُربط، ثم ننفذ على مراحل تحافظ على استمرار العمل. البنية التحتية والسحابة ونظام ERP والتكامل بين الأقسام يتولاها فريق واحد، بخطة واحدة وجهة مسؤولة واحدة.',
  },
  services: {
    h2: { text: 'الخدمات التي تحتاجها المنشأة', acc: 'المنشأة' },
    items: [
      { id: 'erp', why: 'تطبيق ERP مؤسسي مثل Odoo أو Microsoft Dynamics، مع ترحيل البيانات من الأنظمة القديمة ومراعاة متطلبات زاتكا.' },
      { id: 'cloud', why: 'ترحيل إلى Azure أو AWS أو Google Cloud، وشبكات وحماية للمكاتب، مع مراعاة ضوابط الهيئة الوطنية للأمن السيبراني.' },
      { id: 'automation', why: 'ربط الأقسام والأنظمة ببعض، وتقارير تنفيذية تُبنى من البيانات مباشرة لا من ملفات تُجمع يدوياً.' },
      { id: 'web', why: 'بوابات ومنصات ويب للعملاء والموظفين تُبنى على الأنظمة نفسها، لا بجانبها.' },
    ],
  },
  path: {
    h2: { text: 'منهجية التطبيق المؤسسي', acc: 'التطبيق المؤسسي' },
    steps: [
      { title: 'الاكتشاف', text: 'نجلس مع الأقسام ونوثق الأنظمة القائمة وكيف تتحرك البيانات بينها.' },
      { title: 'تحليل الفجوات', text: 'نحدد ما يبقى وما يُستبدل وما يُربط، والمخاطر في كل قرار.' },
      { title: 'خارطة الطريق', text: 'خطة مكتوبة بالمراحل والتكلفة والأولويات، تصلح لعرضها على لجنة القرار.' },
      { title: 'التطبيق المرحلي', text: 'ننفذ مرحلة بعد مرحلة، ولا ننقل قسماً قبل اختبار بياناته مع فريقه.' },
      { title: 'تدريب الفرق', text: 'كل قسم يتدرب على ما يستخدمه، مع أدلة مكتوبة تبقى لديكم.' },
      { title: 'الدعم المستمر', text: 'نبقى مسؤولين عن تشغيل ما بنيناه وتطويره، بالفريق نفسه.' },
    ],
  },
  stack: {
    h2: { text: 'التقنيات التي نبني عليها', acc: 'التقنيات' },
    groups: [
      { title: 'السحابة', items: ['Microsoft Azure', 'AWS', 'Google Cloud'] },
      { title: 'أنظمة ERP', items: ['Odoo', 'Microsoft Dynamics'] },
      { title: 'الشبكات والأمن', items: ['Cisco', 'Aruba', 'Fortinet'] },
    ],
  },
  faq: {
    h2: { text: 'أسئلة المنشآت ولجان القرار', acc: 'لجان القرار' },
    items: [
      {
        q: 'هل تعملون مع لجان القرار والمشتريات؟',
        a: 'نعم. نكتب العرض بحيث تجد فيه كل جهة ما يخصها: النطاق التقني للإدارة التقنية، والتكلفة والمراحل للإدارة المالية، والتسليمات والشروط للمشتريات. ونحضر الاجتماعات التي يحتاجها القرار.',
      },
      {
        q: 'هل يجب استبدال أنظمتنا الحالية؟',
        a: 'ليس بالضرورة. بعض الأنظمة يكفي أن تُربط، وبعضها يحتاج إلى ترحيل. نحدد ذلك في تحليل الفجوات ونشرح السبب وراء كل قرار.',
      },
      {
        q: 'كيف يستمر العمل أثناء الترحيل؟',
        a: 'ننفذ على مراحل، ونشغّل النظام الجديد بالتوازي مع القائم في المراحل الحساسة، ولا ننقل قسماً قبل اختبار بياناته مع فريقه.',
      },
      {
        q: 'ماذا عن زاتكا وحماية البيانات والأمن السيبراني؟',
        a: 'نصمم الأنظمة والبنية مع مراعاة متطلبات زاتكا ونظام حماية البيانات الشخصية وضوابط الهيئة الوطنية للأمن السيبراني، ونوثق ما بنيناه ليسهل على فريقكم مراجعته. الاعتماد الرسمي يبقى لدى الجهات المختصة.',
      },
      {
        q: 'أين تُستضاف بياناتنا؟',
        a: 'نختار مع فريقكم مزود السحابة والمنطقة حسب متطلبات بياناتكم، بما فيها الاستضافة داخل المملكة حين تتطلبها طبيعة البيانات.',
      },
      {
        q: 'هل تدرّبون فرقنا؟',
        a: 'نعم. التدريب جزء من كل مرحلة، لكل قسم على ما يستخدمه، مع أدلة مكتوبة تبقى لديكم.',
      },
      {
        q: 'ماذا بعد الإطلاق؟',
        a: 'يبقى الفريق نفسه مسؤولاً عن تشغيل ما بناه ودعمه وتطويره. لا ننتقل بكم إلى جهة دعم لا تعرف المشروع.',
      },
    ],
  },
  close: {
    h2: { text: 'ابدأ بجلسة معمارية مع فريقنا', acc: 'جلسة معمارية' },
    text: 'نراجع مع فريقكم الأنظمة القائمة والأولويات، ثم نرسل عرضاً مكتوباً يصلح لعرضه على لجنة القرار. نرد خلال ٤ ساعات عمل.',
  },
};

const enterpriseEn: SolutionPage = {
  id: 'enterprise',
  slug: 'enterprise',
  meta: {
    title: 'Enterprise solutions | LUBB Integrated',
    description:
      'For organisations of 50+ staff: we modernise legacy systems and infrastructure in phases, with ZATCA and PDPL in mind, and a written plan for the committee.',
  },
  name: 'Enterprise',
  who: 'Organisations of 50+ staff with legacy systems and committee decisions.',
  hero: {
    h1: { text: 'Modernise your systems without stopping the business', acc: 'without stopping' },
    lead: 'Legacy systems that do not talk to each other, ageing infrastructure, growing regulation. We modernise in phases, with a written plan that IT, finance and procurement can all read.',
    primary: PRIMARY_EN,
    secondary: { label: 'Enterprise challenges', href: '#challenges' },
  },
  challenges: {
    h2: { text: 'The challenges of an established organisation', acc: 'established organisation' },
    items: [
      { title: 'Legacy systems', text: 'Systems built for an earlier stage, hard to change, and dependent on a few people to keep running.' },
      { title: 'Scattered infrastructure', text: 'Servers, networks and licences added over the years without one plan holding them together.' },
      { title: 'Departments that do not connect', text: 'Finance, sales, stock and HR sit in separate systems, and the figures are reconciled by hand.' },
      { title: 'Growing regulation', text: 'ZATCA, the Personal Data Protection Law and NCA controls all reach into the same systems.' },
      { title: 'Late executive reporting', text: 'Management waits days for a report pulled together from several files, so decisions arrive late.' },
    ],
  },
  answer: {
    h2: { text: 'Phased modernisation, one point of accountability', acc: 'one point of accountability' },
    text: 'We do not ask you to replace everything at once. We analyse the current systems, decide what stays, what is replaced and what is connected, then deliver in phases that keep the business running. Infrastructure, cloud, ERP and cross-department integration sit with one team, one plan and one accountable party.',
  },
  services: {
    h2: { text: 'The services an organisation needs', acc: 'services' },
    items: [
      { id: 'erp', why: 'Enterprise ERP such as Odoo or Microsoft Dynamics, with data migrated from legacy systems and ZATCA requirements in mind.' },
      { id: 'cloud', why: 'Migration to Azure, AWS or Google Cloud, plus office networks and security, built with NCA controls in mind.' },
      { id: 'automation', why: 'Departments and systems connected, with executive reports built straight from the data instead of assembled by hand.' },
      { id: 'web', why: 'Customer and staff portals built on top of the same systems, not beside them.' },
    ],
  },
  path: {
    h2: { text: 'Our enterprise delivery method', acc: 'delivery method' },
    steps: [
      { title: 'Discovery', text: 'We sit with each department and document the current systems and how data moves between them.' },
      { title: 'Gap analysis', text: 'We decide what stays, what is replaced and what is connected, and the risks of each choice.' },
      { title: 'Roadmap', text: 'A written plan with phases, cost and priorities, ready to put in front of the decision committee.' },
      { title: 'Phased delivery', text: 'One phase at a time. No department moves before its data is tested with its own team.' },
      { title: 'Team training', text: 'Each department is trained on what it uses, with written guides that stay with you.' },
      { title: 'Ongoing support', text: 'We stay responsible for running and developing what we built, with the same team.' },
    ],
  },
  stack: {
    h2: { text: 'The technology we build on', acc: 'technology' },
    groups: [
      { title: 'Cloud', items: ['Microsoft Azure', 'AWS', 'Google Cloud'] },
      { title: 'ERP', items: ['Odoo', 'Microsoft Dynamics'] },
      { title: 'Networks and security', items: ['Cisco', 'Aruba', 'Fortinet'] },
    ],
  },
  faq: {
    h2: { text: 'Questions from organisations and committees', acc: 'committees' },
    items: [
      {
        q: 'Do you work with decision committees and procurement?',
        a: 'Yes. We write the proposal so each party finds what concerns it: technical scope for IT, cost and phasing for finance, deliverables and terms for procurement. We attend the meetings the decision needs.',
      },
      {
        q: 'Do we have to replace our current systems?',
        a: 'Not necessarily. Some systems only need to be connected; others need migrating. We settle that in the gap analysis and explain the reason behind each decision.',
      },
      {
        q: 'How does the business keep running during migration?',
        a: 'We deliver in phases, run the new system in parallel with the old one at sensitive stages, and move no department before its data is tested with its team.',
      },
      {
        q: 'What about ZATCA, data protection and cybersecurity?',
        a: 'We design systems and infrastructure with ZATCA, PDPL and NCA requirements in mind, and document what we build so your team can review it. Formal certification remains with the relevant authorities.',
      },
      {
        q: 'Where is our data hosted?',
        a: 'We choose the cloud provider and region with your team based on your data requirements, including in-Kingdom hosting where the nature of the data calls for it.',
      },
      {
        q: 'Do you train our teams?',
        a: 'Yes. Training is part of every phase, for each department on what it uses, with written guides that stay with you.',
      },
      {
        q: 'What happens after launch?',
        a: 'The same team stays responsible for running, supporting and developing what it built. You are not handed to a support desk that does not know the project.',
      },
    ],
  },
  close: {
    h2: { text: 'Start with an architecture session with our team', acc: 'architecture session' },
    text: 'We review your current systems and priorities with your team, then send a written proposal ready for the decision committee. We reply within 4 business hours.',
  },
};

export const SOLUTIONS: Record<SolutionId, Record<Lang, SolutionPage>> = {
  'scale-ups': { ar: scaleUpsAr, en: scaleUpsEn },
  ecommerce: { ar: ecommerceAr, en: ecommerceEn },
  enterprise: { ar: enterpriseAr, en: enterpriseEn },
};
