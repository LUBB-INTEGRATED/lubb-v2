// Service page: ERP and digital transformation (/services/erp-transformation). Source: IA v2 §4.4, Content V4 "ERP".
// Proof or silence: no prices, case studies or certifications. ZATCA wording: "built with the requirements in mind".
import type { Lang, ServicePage } from '@/lib/site/types';

export const erp: Record<Lang, ServicePage> = {
  ar: {
    id: 'erp',
    slug: 'erp-transformation',
    meta: {
      title: 'نظام ERP للشركات السعودية | لُبّ المتكاملة',
      description:
        'نظام ERP للشركات السعودية يجمع المبيعات والمشاريع والعقود والمالية في مكان واحد، مبني مع مراعاة متطلبات الفوترة الإلكترونية، ومعه مساعد ذكي على تيليجرام.',
    },
    name: 'أنظمة ERP',
    hero: {
      h1: { text: 'أدر منشأتك بنظام بُني لها، لا بجداول إكسيل', acc: 'بنظام بُني لها' },
      lead: 'نظام ERP واحد يربط مبيعاتك بمشاريعك وعقودك وفواتيرك، مبني مع مراعاة متطلبات الفوترة الإلكترونية من زاتكا. تتابعه من أي مكان، وتطلب منه بالعربية عبر تيليجرام.',
      primary: 'احجز جلسة معمارية لمشروعك',
      secondary: { label: 'ما يشمله النظام', href: '#offer' },
    },
    pain: {
      h2: { text: 'جداول إكسيل لا تكفي لإدارة منشأة تنمو', acc: 'جداول إكسيل' },
      text: 'عندما تنفصل المبيعات عن المالية، وتتوزع بيانات العملاء بين واتساب والملفات المتفرقة، تُبنى القرارات على التخمين. أرقام المبيعات لا تطابق المخزون، والفواتير تُصدر يدوياً، ولا أحد يرى الصورة كاملة. نظام لُبّ يجمع هذه الأطراف في شاشة واحدة.',
    },
    offer: {
      h2: { text: 'ما يشمله نظام لُبّ ERP', acc: 'لُبّ ERP' },
      items: [
        { title: 'نظام مركزي على مقاس عملك', text: 'نبني النظام حول طريقة عمل منشأتك، ولا نطلب منك تغيير عملك ليناسب النظام.' },
        { title: 'الفوترة الإلكترونية', text: 'فواتير ضريبية تصدر من داخل النظام، مبنية مع مراعاة متطلبات المرحلة الثانية من الفوترة الإلكترونية (الربط والتكامل).' },
        { title: 'مساعد ذكي على تيليجرام', text: 'اطلب منه بالعربية إصدار فاتورة أو تلخيص مبيعات اليوم، فينفّذ داخل نظامك. يمكننا عرضه عليك حياً.' },
        { title: 'الربط بالمتجر وبقية أنظمتك', text: 'نربط النظام بمتجرك على سلة أو زد، وبموقعك وواتساب، لتنتقل البيانات دون إدخال يدوي.' },
        { title: 'نقل البيانات والتدريب', text: 'ننقل بياناتك السابقة على مراحل دون إيقاف العمل، وندرّب فريقك على النظام.' },
      ],
    },
    tiers: {
      h2: { text: 'ست وحدات تعمل كنظام واحد', acc: 'ست وحدات' },
      lead: 'تبدأ بالوحدات التي تحتاجها الآن، وتضيف البقية عندما تنمو منشأتك.',
      items: [
        { code: 'M01', title: 'إدارة العملاء ومسار المبيعات', text: 'تتبع كل عميل محتمل من أول تواصل حتى إغلاق الصفقة، وتنظيم عمل فريق المبيعات.' },
        { code: 'M02', title: 'المشاريع والتسليم', text: 'تقسيم المشاريع إلى مهام واضحة، ومتابعة مواعيد التسليم وساعات العمل.' },
        { code: 'M03', title: 'العروض والمقترحات', text: 'إعداد عروض الأسعار من بيانات العميل والخدمات المسجلة في النظام.' },
        { code: 'M04', title: 'العقود والتوقيع الإلكتروني', text: 'تحويل العرض المقبول إلى عقد يدعم التوقيع الإلكتروني.' },
        { code: 'M05', title: 'المالية والفوترة', text: 'الإيرادات والمصروفات والفواتير الضريبية، مع مراعاة متطلبات المرحلة الثانية من الفوترة الإلكترونية.' },
        { code: 'M06', title: 'الإعدادات والإدارة', text: 'المستخدمون والصلاحيات وإعدادات المنشأة في مكان واحد.' },
      ],
    },
    groups: {
      h2: { text: 'التطبيق والدعم وخدمات التحول الرقمي', acc: 'التحول الرقمي' },
      items: [
        {
          title: 'مستويات التطبيق',
          text: 'نظام نبنيه لك، أو Odoo أو Microsoft Dynamics، حسب ما تحتاجه منشأتك.',
          items: ['منشأة صغيرة حتى ١٠ مستخدمين', 'منشأة متوسطة من ١٠ إلى ٥٠ مستخدماً: وحدات متعددة وربط ونقل بيانات', 'مؤسسة بأكثر من ٥٠ مستخدماً: نشر كامل ووحدات مخصصة وتدريب'],
        },
        {
          title: 'مستويات الدعم',
          text: 'دعم شهري بعد التشغيل، بالمستوى الذي يناسب حجم استخدامك.',
          items: ['أساسي: ٨ ساعات شهرياً', 'قياسي: ٢٠ ساعة شهرياً', 'أولوية: دون حد للساعات، واستجابة خلال ٤ ساعات'],
        },
        {
          title: 'خدمات التحول الإضافية',
          items: ['إعداد CRM على HubSpot أو Salesforce أو Zoho', 'إدارة CRM شهرياً', 'ربط واتساب بزنس API عبر 360dialog أو Twilio', 'أتمتة العمليات بـ Zapier وMake أو بربط مخصص', 'يوم استشارة كامل للتحول الرقمي'],
        },
      ],
    },
    faq: {
      h2: { text: 'أسئلة عن نظام ERP', acc: 'نظام ERP' },
      items: [
        { q: 'متى تحتاج منشأتي إلى نظام ERP؟', a: 'عندما يعجز فريقك عن تحديث الجداول يدوياً، وتبدأ أرقام المبيعات والمخزون بالتناقض. في الغالب يصبح النظام منطقياً من ٥ موظفين فأكثر.' },
        { q: 'هل يدعم النظام المرحلة الثانية من الفوترة الإلكترونية؟', a: 'نبني وحدة الفوترة مع مراعاة متطلبات المرحلة الثانية (الربط والتكامل) من زاتكا. الربط الفعلي مع منصة فاتورة يمر بإجراءات تسجيل خاصة بمنشأتك، ونرافقك فيها خطوة بخطوة.' },
        { q: 'هل يرتبط النظام بمتجري على سلة أو زد؟', a: 'نعم. نربط المتجر بالنظام لمزامنة المخزون وسحب الطلبات الجديدة وإصدار فواتيرها. نحدد نطاق الربط في الجلسة حسب ما تتيحه منصتك.' },
        { q: 'هل تبنون نظاماً جديداً أم تطبقون Odoo أو Dynamics؟', a: 'حسب حالتك. أحياناً يكفي تطبيق نظام قائم، وأحياناً تحتاج نظاماً مبنياً على طريقة عملك. نوصي بأحدهما بعد الجلسة ونشرح السبب.' },
        { q: 'ماذا يفعل المساعد الذكي على تيليجرام؟', a: 'مساعد يفهم العربية، تطلب منه إصدار فاتورة أو تلخيص مبيعات اليوم فينفّذ داخل نظامك. نعرضه عليك حياً في الجلسة إن أردت.' },
        { q: 'ماذا يحدث لبياناتنا الحالية؟', a: 'ننقلها إلى النظام الجديد على مراحل، ونراجعها معك قبل الانتقال الكامل، حتى لا يتوقف العمل.' },
        { q: 'كم تكلفة النظام؟', a: 'لا نعرض الأسعار على الموقع. التكلفة تعتمد على الوحدات وعدد المستخدمين ونطاق الربط ونقل البيانات، وتصلك في عرض مكتوب خلال ٥ أيام من الجلسة.' },
      ],
    },
    related: ['automation', 'web', 'cloud'],
    close: {
      h2: { text: 'نظامك القادم يبدأ بجلسة معمارية', acc: 'جلسة معمارية' },
      text: 'نراجع معك عملياتك الحالية وأين تتعطل، ونرسم النظام الذي تحتاجه. نرد على طلبك خلال ٤ ساعات عمل.',
    },
  },
  en: {
    id: 'erp',
    slug: 'erp-transformation',
    meta: {
      title: 'ERP System for Saudi Businesses | LUBB Integrated',
      description:
        'An ERP system for Saudi businesses: sales, projects, contracts and finance in one place, built with ZATCA e-invoicing in mind, with an AI assistant on Telegram.',
    },
    name: 'ERP systems',
    hero: {
      h1: { text: 'Run your company on a system built for it', acc: 'built for it' },
      lead: 'One ERP that connects sales, projects, contracts and invoices, built with ZATCA e-invoicing (Phase 2) requirements in mind. Check it from anywhere, and ask it for things in Arabic on Telegram.',
      primary: 'Book an architecture session',
      secondary: { label: 'What the system covers', href: '#offer' },
    },
    pain: {
      h2: { text: 'Spreadsheets cannot run a growing company', acc: 'Spreadsheets' },
      text: 'When sales are cut off from finance and customer data sits across WhatsApp chats and loose files, decisions are made on guesswork. Sales figures do not match stock, invoices are issued by hand, and nobody sees the whole picture. The LUBB system brings these parts onto one screen.',
    },
    offer: {
      h2: { text: 'What the LUBB ERP covers', acc: 'LUBB ERP' },
      items: [
        { title: 'A central system fitted to your work', text: 'We build the system around how your company works, instead of asking you to change your work to fit the software.' },
        { title: 'E-invoicing', text: 'Tax invoices issued from inside the system, built with ZATCA e-invoicing (Phase 2, integration) requirements in mind.' },
        { title: 'AI assistant on Telegram', text: 'Ask it in Arabic to issue an invoice or summarise today’s sales, and it does it inside your system. We can demo it live.' },
        { title: 'Connected to your store and other systems', text: 'We connect the system to your Salla or Zid store, your website and WhatsApp, so data moves without manual entry.' },
        { title: 'Data migration and training', text: 'We move your existing data in stages without stopping work, and train your team on the system.' },
      ],
    },
    tiers: {
      h2: { text: 'Six modules that work as one system', acc: 'Six modules' },
      lead: 'Start with the modules you need now and add the rest as you grow.',
      items: [
        { code: 'M01', title: 'CRM and sales pipeline', text: 'Track every lead from first contact to closed deal, and organise your sales team’s work.' },
        { code: 'M02', title: 'Projects and delivery', text: 'Break projects into clear tasks and follow deadlines and hours worked.' },
        { code: 'M03', title: 'Proposals', text: 'Build quotations from the customer and service data already in the system.' },
        { code: 'M04', title: 'Contracts and e-signature', text: 'Turn an accepted proposal into a contract that supports electronic signature.' },
        { code: 'M05', title: 'Finance and invoicing', text: 'Revenue, expenses and tax invoices, built with ZATCA e-invoicing (Phase 2) requirements in mind.' },
        { code: 'M06', title: 'Settings and administration', text: 'Users, permissions and company settings in one place.' },
      ],
    },
    groups: {
      h2: { text: 'Implementation, support and transformation services', acc: 'transformation services' },
      items: [
        {
          title: 'Implementation tiers',
          text: 'A system we build for you, or Odoo or Microsoft Dynamics, depending on what your company needs.',
          items: ['Small company, up to 10 users', 'Mid-size company, 10–50 users: multiple modules, integration and data migration', 'Enterprise, 50+ users: full rollout, custom modules and training'],
        },
        {
          title: 'Support levels',
          text: 'Monthly support after go-live, at the level that fits your use.',
          items: ['Basic: 8 hours a month', 'Standard: 20 hours a month', 'Priority: no hour cap, response within 4 hours'],
        },
        {
          title: 'Extra transformation services',
          items: ['CRM setup on HubSpot, Salesforce or Zoho', 'Monthly CRM management', 'WhatsApp Business API via 360dialog or Twilio', 'Process automation with Zapier, Make or custom integration', 'A full-day digital transformation consultation'],
        },
      ],
    },
    faq: {
      h2: { text: 'Questions about the ERP system', acc: 'ERP system' },
      items: [
        { q: 'When does my company need an ERP?', a: 'When your team can no longer keep spreadsheets up to date by hand, and sales and stock figures start to disagree. It usually starts to make sense from about 5 employees.' },
        { q: 'Does the system support ZATCA e-invoicing Phase 2?', a: 'We build the invoicing module with ZATCA Phase 2 (integration) requirements in mind. Connecting to the Fatoora platform involves registration steps specific to your company, and we take you through them.' },
        { q: 'Can it connect to my Salla or Zid store?', a: 'Yes. We connect the store to the system to sync stock, pull in new orders and issue their invoices. We set the scope in the session based on what your platform allows.' },
        { q: 'Do you build a new system or implement Odoo or Dynamics?', a: 'It depends on your case. Sometimes an existing system is enough; sometimes you need one built around how you work. We recommend one after the session and explain why.' },
        { q: 'What does the Telegram AI assistant do?', a: 'It understands Arabic. Ask it to issue an invoice or summarise today’s sales and it does it inside your system. We can show it to you live in the session.' },
        { q: 'What happens to our existing data?', a: 'We move it to the new system in stages and review it with you before the full switch, so work does not stop.' },
        { q: 'How much does the system cost?', a: 'We do not publish prices. Cost depends on modules, number of users, integrations and data migration, and you receive it in a written proposal within 5 days of the session.' },
      ],
    },
    related: ['automation', 'web', 'cloud'],
    close: {
      h2: { text: 'Your next system starts with an architecture session', acc: 'architecture session' },
      text: 'We go through your current operations and where they break, and map the system you need. We reply to your request within 4 business hours.',
    },
  },
};
