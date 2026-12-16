// Service page: Web platforms (/services/web-platforms). Source: IA v2 §4.3, Content V4 "Web Platforms".
// Proof or silence: no prices, clients, figures or certifications. Delivery windows are the ones stated in IA v2.
import type { Lang, ServicePage } from '@/lib/site/types';

export const web: Record<Lang, ServicePage> = {
  ar: {
    id: 'web',
    slug: 'web-platforms',
    meta: {
      title: 'تصميم وتطوير المواقع والمتاجر الإلكترونية | لُبّ المتكاملة',
      description:
        'موقعك لا يجلب طلبات، أو متجرك على سلة وزد منفصل عن المخزون والحسابات؟ نبني في الرياض مواقع ومتاجر عربية أولاً، مربوطة بالمبيعات والمخزون والفوترة لديك.',
    },
    name: 'المنصات الرقمية',
    hero: {
      h1: { text: 'مواقع ومتاجر تعمل مع أنظمتك', acc: 'أنظمتك' },
      lead: 'الطلب يصل من الموقع فيُنسخ يدوياً إلى جدول، والمتجر لا يعرف ما في المخزون، وبيانات العملاء موزعة بين البريد وواتساب. نبني موقعك أو متجرك بالعربية أولاً، ونربطه بالمبيعات والمخزون والفوترة، ونبقى معك بعد الإطلاق.',
      secondary: { label: 'ماذا نبني', href: '#offer' },
    },
    pain: {
      h2: { text: 'موقع جميل، لكنه معزول عن عملك', acc: 'معزول' },
      text: 'قالب جاهز يشبه مواقع منافسيك، يبطئ كلما زادت الزيارات، ولا يقبل الربط بأنظمتك. فيصل الطلب من الموقع ليُنسخ يدوياً إلى جدول، ويُسأل العميل على واتساب عن بيانات أرسلها من قبل، ولا أحد يعرف كم طلباً ضاع في الطريق. نبني واجهة مخصصة تعبّر عن منشأتك، ونربطها بما يجري خلفها.',
    },
    offer: {
      h2: { text: 'منصات تُبنى على تفاصيل عملك', acc: 'منصات' },
      items: [
        { title: 'مواقع الشركات ومنصات B2B', text: 'مواقع مؤسسية تعرض خدماتك بوضوح، مع نماذج تأهيل توصل العميل المحتمل إلى فريق المبيعات مباشرة.' },
        { title: 'متاجر إلكترونية مستقلة', text: 'متاجر سريعة تتحمل ضغط مواسم التخفيضات، وبيانات عملائك فيها تبقى لك.' },
        { title: 'متاجر سلة وزد', text: 'إن كنت باقياً على سلة أو زد، نصمم واجهة متجرك ونربطه بالمخزون والمحاسبة.' },
        { title: 'مواقع القطاعات', text: 'عيادات بنظام حجز مواعيد، وعقارات بقوائم وطلبات تواصل عبر واتساب، ومطاعم ومطابخ سحابية بقائمة وطلب مسبق.' },
        { title: 'الربط بأنظمتك', text: 'كل موقع نبنيه قابل للربط بنظام ERP وCRM وبوابات الدفع المحلية، لتنتقل الطلبات والبيانات دون إدخال يدوي.' },
        { title: 'عربي أصيل من البداية', text: 'اتجاه من اليمين إلى اليسار مبني من الأساس، وسياسة خصوصية وإدارة لموافقات ملفات الارتباط مع مراعاة متطلبات نظام حماية البيانات الشخصية.' },
      ],
    },
    tiers: {
      h2: { text: 'أربع باقات بناء بمدد تسليم واضحة', acc: 'أربع باقات' },
      lead: 'كل باقة مشروع يُبنى مرة واحدة ويُسلَّم لك. نحدد الباقة المناسبة معك في الجلسة.',
      note: 'لا نعرض الأسعار على الموقع. تصلك التكلفة في عرض مكتوب بعد جلسة التخطيط.',
      items: [
        { code: 'WAJIHA', title: 'واجهة', text: 'صفحة هبوط احترافية لإطلاق حملة أو اختبار منتج. التسليم خلال ٥–٧ أيام.' },
        { code: 'HAWIYYA', title: 'هويّة', text: 'موقع تعريفي حتى ٥ صفحات. التسليم خلال ١٠–١٤ يوماً.' },
        { code: 'MANASSA', title: 'منصّة', text: 'موقع أعمال كامل حتى ١٥ صفحة، بالخدمات ومسارات التواصل وتأهيل العملاء. التسليم خلال ٢١–٣٠ يوماً.' },
        { code: 'SOUQ', title: 'سوق', text: 'متجر إلكتروني بعدد منتجات مفتوح، مربوط ببوابات الدفع والشحن. التسليم خلال ٣٥–٥٠ يوماً.' },
      ],
    },
    groups: {
      h2: { text: 'اشتراكات شهرية وخدمات سلة وزد والإضافات', acc: 'اشتراكات شهرية' },
      items: [
        { title: 'STARTER', text: 'لموقع صغير يحتاج متابعة خفيفة.', items: ['حتى ٥ صفحات', 'تعديل واحد شهرياً', 'الاستضافة والنطاق مشمولان'] },
        { title: 'BUSINESS', text: 'لموقع يتحدث محتواه باستمرار.', items: ['حتى ١٠ صفحات', '٣ تعديلات شهرياً', 'تحسين محركات البحث شهرياً', 'تحديثان للمحتوى'] },
        { title: 'PRO', text: 'لموقع هو قناة المبيعات الأساسية.', items: ['حتى ١٨ صفحة', 'تعديلات دون حد', 'تحسين محركات البحث أسبوعياً', 'صفحة هبوط كل ربع سنة', 'تجديد للتصميم كل ربع سنة'] },
        { title: 'E-COMMERCE', text: 'لمتجر يحتاج تشغيلاً شهرياً.', items: ['متجر كامل', 'حتى ٢٠ تحديثاً للمنتجات شهرياً', 'ربط الفوترة الإلكترونية مع مراعاة متطلبات زاتكا', 'تحسين التحويل شهرياً'] },
        { title: 'خدمات سلة وزد', items: ['إعداد متجر جديد على سلة', 'إعادة تصميم ثيم سلة', 'إعداد متجر على زد', 'تدقيق معدل التحويل', 'تحسين صفحات المنتجات', 'إدارة شهرية للمتجر'] },
        { title: 'الإضافات', items: ['بوت واتساب بالذكاء الاصطناعي', 'نظام حجز مواعيد', 'لوحة تحكم إدارية مخصصة', 'ربط الفوترة الإلكترونية مع مراعاة متطلبات زاتكا', 'تدقيق شامل لتحسين محركات البحث بالعربية', 'تحسين السرعة وCore Web Vitals', 'مراجعة الموقع وفق متطلبات نظام حماية البيانات الشخصية', 'تجديد النطاق سنوياً', 'استضافة مستقلة'] },
      ],
    },
    stack: {
      h2: { text: 'التقنيات التي نبني بها', acc: 'التقنيات' },
      items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Salla API', 'Zid API', 'ZATCA API', 'Stripe', 'مدى', 'STC Pay', 'Tamara', 'Tabby'],
    },
    faq: {
      h2: { text: 'أسئلة عن تطوير المواقع', acc: 'تطوير المواقع' },
      items: [
        { q: 'من أين أبدأ؟', a: 'اكتب لنا على واتساب ما الذي لا يعمل في موقعك أو متجرك الحالي. نرد خلال ٤ ساعات عمل، ونعقد معك جلسة تخطيط خلال ٤٨ ساعة، وتصلك خطة مكتوبة بالنطاق والمدة والتكلفة خلال ٥ أيام.' },
        { q: 'هل تعرضون أسعار الباقات؟', a: 'لا. كل مشروع يختلف في نطاقه وعدد صفحاته وما يرتبط به من أنظمة. نحدد التكلفة بعد جلسة التخطيط، وتصلك في عرض مكتوب خلال ٥ أيام.' },
        { q: 'هل أبقى على سلة أم أبني متجراً مستقلاً؟', a: 'سلة وزد مناسبتان للبداية السريعة، ونعمل عليهما. عندما تحتاج تحكماً كاملاً في تجربة الشراء أو ربطاً أعمق بأنظمتك، يصبح المتجر المستقل خياراً يستحق النقاش. نعرض لك الخيارين في الجلسة.' },
        { q: 'كم يستغرق بناء الموقع؟', a: 'حسب الباقة: من ٥–٧ أيام لصفحة الهبوط إلى ٣٥–٥٠ يوماً للمتجر الإلكتروني. نثبّت الجدول الزمني في العرض المكتوب.' },
        { q: 'هل تراعي المواقع نظام حماية البيانات الشخصية؟', a: 'نبني سياسة الخصوصية وإدارة موافقات ملفات الارتباط وتشفير الاتصال من البداية، مع مراعاة متطلبات النظام. الالتزام يشمل أيضاً إجراءات داخل منشأتك، ونوضح لك ما يخصها.' },
        { q: 'هل يرتبط الموقع بنظام ERP أو CRM لدينا؟', a: 'نعم، وهذا أساس عملنا. نربط النماذج والطلبات والمخزون بأنظمتك عبر API، سواء بنيناها نحن أو كانت قائمة لديك، بعد مراجعة ما يتيحه نظامك من ربط.' },
        { q: 'من يدير الموقع بعد الإطلاق؟', a: 'يمكنك إدارته من لوحة التحكم بنفسك، أو الاشتراك في إحدى الباقات الشهرية لنتولى التعديلات والمحتوى وتحسين محركات البحث.' },
      ],
    },
    related: ['erp', 'automation', 'brand'],
    close: {
      h2: { text: 'ما الذي يعطّل موقعك اليوم؟', acc: 'موقعك' },
      text: 'اكتب لنا على واتساب ما الذي لا يعمل في موقعك أو متجرك الحالي، وما تريده منه. نرد خلال ٤ ساعات عمل لنحدد موعد جلسة التخطيط.',
    },
  },
  en: {
    id: 'web',
    slug: 'web-platforms',
    meta: {
      title: 'Website and E-commerce Development | LUBB Integrated',
      description:
        'Website not bringing in orders, or a Salla or Zid store cut off from stock and accounts? We build Arabic-first sites and stores in Riyadh that connect to both.',
    },
    name: 'Web platforms',
    hero: {
      h1: { text: 'Websites and stores that work with your systems', acc: 'your systems' },
      lead: 'An order comes in through the website and someone copies it into a spreadsheet; the store has no idea what is in stock; customer details are scattered across email and WhatsApp. We build your website or store Arabic-first, connect it to sales, stock and invoicing, and stay with you after launch.',
      secondary: { label: 'What we build', href: '#offer' },
    },
    pain: {
      h2: { text: 'A good-looking site, cut off from your business', acc: 'cut off' },
      text: 'A template that looks like your competitors’ sites, slows down as traffic grows and will not connect to your systems. So an order arrives on the site and gets copied into a spreadsheet by hand, customers are asked on WhatsApp for details they already sent, and nobody knows how many orders were lost along the way. We build a custom front end that fits your business and connect it to what runs behind it.',
    },
    offer: {
      h2: { text: 'Platforms built around how you work', acc: 'Platforms' },
      items: [
        { title: 'Company websites and B2B platforms', text: 'Corporate sites that explain your services clearly, with qualifying forms that route leads straight to your sales team.' },
        { title: 'Custom online stores', text: 'Fast stores that hold up during sale seasons, with customer data that stays yours.' },
        { title: 'Salla and Zid stores', text: 'If you stay on Salla or Zid, we design your storefront and connect the store to stock and accounting.' },
        { title: 'Sector websites', text: 'Clinics with appointment booking, real estate with listings and WhatsApp enquiries, restaurants and cloud kitchens with menus and pre-orders.' },
        { title: 'Connected to your systems', text: 'Every site we build can connect to ERP, CRM and local payment gateways, so orders and data move without manual entry.' },
        { title: 'Arabic done properly', text: 'Right-to-left built in from the start, with a privacy policy and cookie consent built with PDPL requirements in mind.' },
      ],
    },
    tiers: {
      h2: { text: 'Four build packages with clear delivery windows', acc: 'Four build packages' },
      lead: 'Each package is a one-time project, built and handed over. We pick the right one with you in the session.',
      note: 'We do not publish prices. You receive the cost in a written proposal after the planning session.',
      items: [
        { code: 'WAJIHA', title: 'Wajiha (front)', text: 'A professional landing page to launch a campaign or test a product. Delivered in 5–7 days.' },
        { code: 'HAWIYYA', title: 'Hawiyya (identity)', text: 'A company website of up to 5 pages. Delivered in 10–14 days.' },
        { code: 'MANASSA', title: 'Manassa (platform)', text: 'A full business website of up to 15 pages, with services, contact paths and lead qualification. Delivered in 21–30 days.' },
        { code: 'SOUQ', title: 'Souq (market)', text: 'An online store with no product limit, connected to payment gateways and shipping. Delivered in 35–50 days.' },
      ],
    },
    groups: {
      h2: { text: 'Monthly plans, Salla and Zid services and add-ons', acc: 'Monthly plans' },
      items: [
        { title: 'STARTER', text: 'For a small site that needs light upkeep.', items: ['Up to 5 pages', 'One change a month', 'Hosting and domain included'] },
        { title: 'BUSINESS', text: 'For a site whose content changes often.', items: ['Up to 10 pages', '3 changes a month', 'Monthly SEO', 'Two content updates'] },
        { title: 'PRO', text: 'For a site that is your main sales channel.', items: ['Up to 18 pages', 'Unlimited changes', 'Weekly SEO', 'A landing page every quarter', 'A design refresh every quarter'] },
        { title: 'E-COMMERCE', text: 'For a store that needs monthly operation.', items: ['Full store', 'Up to 20 product updates a month', 'E-invoicing link built with ZATCA requirements in mind', 'Monthly conversion work'] },
        { title: 'Salla and Zid services', items: ['New Salla store setup', 'Salla theme redesign', 'Zid store setup', 'Conversion rate audit', 'Product page improvements', 'Monthly store management'] },
        { title: 'Add-ons', items: ['AI WhatsApp bot', 'Appointment booking system', 'Custom admin dashboard', 'E-invoicing link built with ZATCA requirements in mind', 'Full Arabic SEO audit', 'Speed and Core Web Vitals work', 'Site review against PDPL requirements', 'Annual domain renewal', 'Dedicated hosting'] },
      ],
    },
    stack: {
      h2: { text: 'The technology we build with', acc: 'technology' },
      items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Salla API', 'Zid API', 'ZATCA API', 'Stripe', 'Mada', 'STC Pay', 'Tamara', 'Tabby'],
    },
    faq: {
      h2: { text: 'Questions about website development', acc: 'website development' },
      items: [
        { q: 'Where do I start?', a: 'Send us a WhatsApp message about what is not working on your current site or store. We reply within 4 business hours, hold a planning session with you within 48 hours, and send a written plan with scope, timeline and cost within 5 days.' },
        { q: 'Do you publish package prices?', a: 'No. Every project differs in scope, page count and the systems it connects to. We price after the planning session and send the cost in a written proposal within 5 days.' },
        { q: 'Should I stay on Salla or build a custom store?', a: 'Salla and Zid are good for a fast start, and we work on both. When you need full control of the buying experience or a deeper link to your systems, a custom store is worth discussing. We lay out both options in the session.' },
        { q: 'How long does a website take?', a: 'It depends on the package: from 5–7 days for a landing page to 35–50 days for an online store. The timeline is fixed in the written proposal.' },
        { q: 'Are your sites built with PDPL in mind?', a: 'We build the privacy policy, cookie consent and encrypted connections in from the start, with PDPL requirements in mind. Compliance also depends on processes inside your company, and we tell you which ones.' },
        { q: 'Can the site connect to our ERP or CRM?', a: 'Yes, that is the core of our work. We connect forms, orders and stock to your systems over APIs, whether we built them or they already exist, after checking what your system allows.' },
        { q: 'Who runs the site after launch?', a: 'You can run it yourself from the dashboard, or take a monthly plan and we handle changes, content and SEO.' },
      ],
    },
    related: ['erp', 'automation', 'brand'],
    close: {
      h2: { text: 'What is holding your website back?', acc: 'your website' },
      text: 'Tell us on WhatsApp what is not working on your current site or store, and what you need from it. We reply within 4 business hours to set up a planning session.',
    },
  },
};
