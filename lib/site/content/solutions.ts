// Solution pages (/solutions/[slug]), IA v2 §4.16–4.18. Arabic is written natively; English is its own edition.
// Proof or silence (PRODUCT.md): no clients, figures, results or certifications. ZATCA / PDPL / NCA: "built with the
// requirements in mind", never "certified" or "fully compliant".

import type { Lang, SolutionId, SolutionPage } from '@/lib/site/types';


/* ------------------------------------------------------------------ scale-ups */

const scaleUpsAr: SolutionPage = {
  id: 'scale-ups',
  slug: 'scale-ups',
  meta: {
    title: 'نظام ERP وأتمتة للشركات النامية | لُبّ المتكاملة',
    description:
      'فريقك يلاحق الطلبات في واتساب وينسخ الأرقام بين ملفات Excel؟ نبني لشركتك نظام ERP والأتمتة والموقع والهوية بفريق واحد في الرياض، ونشغّلها معك بعد الإطلاق.',
  },
  name: 'الشركات الناهضة',
  who: 'شركات من ١٠–٥٠ موظفاً تدير عملياتها بين Excel وواتساب.',
  hero: {
    h1: { text: 'نظام واحد يكبر مع شركتك', acc: 'يكبر مع شركتك' },
    lead: 'الطلبات في محادثات واتساب، والأرقام في ملفات Excel، وكل فاتورة تأخذ من وقت فريقك. لُبّ فريق واحد في الرياض يبني نظامك وأتمتتك وموقعك وهويتك، ويربطها ببعض، ويشغّلها معك بعد الإطلاق.',
    secondary: { label: 'التحديات التي نحلها', href: '#challenges' },
  },
  challenges: {
    h2: { text: 'أين يتعطّل النمو في شركتك', acc: 'يتعطّل النمو' },
    items: [
      { title: 'الطلب ضاع في محادثة واتساب', text: 'عميل يسأل عن طلبه، وفريقك يقلّب المحادثات والملفات ليعرف أين وصل. الأرقام متفرقة، ولا أحد يرى الصورة كاملة.' },
      { title: 'كل فاتورة تُكتب يدوياً', text: 'إصدار الفاتورة يأخذ وقتاً كل مرة، والفوترة الإلكترونية من زاتكا تحتاج نظاماً مبنياً لها، لا قالب Excel.' },
      { title: 'تصرف على التسويق ولا تعرف ما الذي نجح', text: 'منشورات متقطعة وحملات لا تعرف أيها جلب عميلاً فعلاً.' },
      { title: 'هوية أصغر من الشركة', text: 'شعار وموقع من أيام البداية، لا يقنعان عميلاً أكبر منك حين يبحث عنك.' },
      { title: 'كل طلب جديد يعني عملاً يدوياً أكثر', text: 'العمل اليدوي يكبر مع المبيعات، فتزيد التكلفة قبل أن يزيد الربح.' },
    ],
  },
  answer: {
    h2: { text: 'منظومة واحدة بدل حلول متفرقة', acc: 'منظومة واحدة' },
    text: 'نبدأ من طريقة عملك لا من الشاشات. نرسم معك كيف تتحرك الطلبات والفواتير والمخزون اليوم، ثم نبني نظاماً أساسياً يجمعها، ونربطه بموقعك وواتساب، ونعطي الشركة هوية وتسويقاً بحجم طموحها. بدل مبرمج ومصمم ووكالة لا يعرف أحدهم ما يفعله الآخر، فريق واحد يبني الأجزاء ويربطها ويتحمّل مسؤوليتها.',
  },
  services: {
    h2: { text: 'الخدمات التي تحتاجها هذه المرحلة', acc: 'الخدمات' },
    items: [
      { id: 'erp', why: 'نظام ERP أساسي يجمع المبيعات والمخزون والفواتير في مكان واحد، مع مراعاة متطلبات الفوترة الإلكترونية.' },
      { id: 'automation', why: 'نربط واتساب والنماذج والنظام ببعض، فتتحرك الطلبات والموافقات دون نسخ ولصق.' },
      { id: 'web', why: 'موقع يشرح ما تقدمه بوضوح، ويحوّل الزائر إلى محادثة على واتساب أو طلب عرض سعر.' },
      { id: 'brand', why: 'هوية بصرية متماسكة تُظهر الشركة بحجمها الحقيقي أمام العملاء الكبار.' },
      { id: 'marketing', why: 'خطة محتوى وحملات قابلة للقياس، تعرف منها أي قناة تجلب عملاء فعلاً.' },
    ],
  },
  path: {
    h2: { text: 'من أول محادثة إلى نظام يعمل', acc: 'نظام يعمل' },
    steps: [
      { title: 'تشخيص العمليات', text: 'تكتب لنا على واتساب ما الذي يعطّلك، ثم نعقد جلسة تخطيط نفهم فيها كيف تعمل الشركة اليوم وأين يضيع الوقت والبيانات. بعدها تستلم عرضاً مكتوباً خلال ٥ أيام عمل.' },
      { title: 'الأساس التشغيلي', text: 'نظام واحد للمبيعات والمخزون والفواتير يحل محل ملفات Excel، وننقل إليه بياناتك بعد ترتيبها ومراجعتها معك.' },
      { title: 'الربط والأتمتة', text: 'نربط النظام بالموقع وواتساب، ونؤتمت المهام التي تتكرر كل يوم.' },
      { title: 'الهوية والحضور الرقمي', text: 'هوية وموقع يعكسان حجم الشركة الحقيقي ويقنعان عملاء أكبر.' },
      { title: 'التشغيل والنمو', text: 'يبقى الفريق نفسه معك بعد الإطلاق، يشغّل المنظومة ويطوّرها، ونضيف التسويق حين يكون الأساس جاهزاً.' },
    ],
  },
  faq: {
    h2: { text: 'أسئلة الشركات الناهضة', acc: 'الشركات الناهضة' },
    items: [
      {
        q: 'هل شركتنا صغيرة على نظام ERP؟',
        a: 'ليس بالضرورة. إذا كان فريقك يدخل البيانات نفسها في أكثر من ملف، أو يبحث عن الطلبات في محادثات واتساب، فأنت تحتاج نظاماً أساسياً. نبدأ بما تحتاجه الآن ونترك المجال للتوسع.',
      },
      {
        q: 'هل يجب أن ننفذ كل الخدمات معاً؟',
        a: 'لا. نقترح ترتيباً يبدأ بما يؤثر أكثر على تشغيلك، وغالباً يكون النظام والأتمتة. بقية الأجزاء تأتي على مراحل، والفريق نفسه يبنيها كلها.',
      },
      {
        q: 'كم تستغرق المرحلة الأولى؟',
        a: 'يتحدد ذلك بعد جلسة التخطيط. تستلم خلال ٥ أيام عمل عرضاً مكتوباً فيه المراحل والجدول الزمني لكل مرحلة.',
      },
      {
        q: 'ماذا عن الفوترة الإلكترونية وزاتكا؟',
        a: 'نبني نظام الفواتير مع مراعاة متطلبات الفوترة الإلكترونية من هيئة الزكاة والضريبة والجمارك، ونراجع معك ما ينطبق على منشأتك.',
      },
      {
        q: 'ماذا يحدث لبياناتنا الحالية في Excel؟',
        a: 'ننقلها إلى النظام الجديد بعد تنظيفها وترتيبها، ونراجعها معك قبل أن يبدأ فريقك العمل عليه.',
      },
      {
        q: 'من نتواصل معه بعد الإطلاق؟',
        a: 'الفريق نفسه الذي بنى المنظومة. جهة واحدة مسؤولة عن الموقع والنظام والأتمتة، فلا تحتاج أن تبحث عن المورد المسؤول عن كل مشكلة.',
      },
      {
        q: 'كيف نبدأ؟ وهل تسألون عن الميزانية أولاً؟',
        a: 'اكتب لنا على واتساب ما الذي يعطّل عملك، ونرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط خلال ٤٨ ساعة. لا نسأل عن الميزانية قبل الجلسة، وتستلم بعدها عرضاً مكتوباً بالمراحل والتكلفة خلال ٥ أيام عمل.',
      },
    ],
  },
  close: {
    h2: { text: 'أخبرنا على واتساب ما الذي يبطئ شركتك', acc: 'واتساب' },
    text: 'اكتب لنا ما الذي يأخذ وقت فريقك اليوم. نرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط نفهم فيها عملياتك، ونرسم معك المنظومة التي تحتاجها المرحلة القادمة.',
  },
};

const scaleUpsEn: SolutionPage = {
  id: 'scale-ups',
  slug: 'scale-ups',
  meta: {
    title: 'ERP and automation for growing companies | LUBB Integrated',
    description:
      'Chasing orders in WhatsApp and copying figures between Excel files? One team in Riyadh builds your ERP, automation, website and brand, and runs them with you.',
  },
  name: 'Scale-ups',
  who: 'Companies of 10–50 staff that run operations on Excel and WhatsApp.',
  hero: {
    h1: { text: 'One system that grows with your company', acc: 'grows with your company' },
    lead: 'Orders sit in WhatsApp chats, figures sit in Excel files, and every invoice eats into your team’s day. LUBB is one team in Riyadh that builds your system, automation, website and brand, connects them, and runs them with you after launch.',
    secondary: { label: 'The problems we solve', href: '#challenges' },
  },
  challenges: {
    h2: { text: 'Where growth gets stuck', acc: 'stuck' },
    items: [
      { title: 'The order got lost in a WhatsApp chat', text: 'A customer asks where their order is, and your team scrolls through chats and files to find out. The figures are scattered and nobody sees the whole picture.' },
      { title: 'Every invoice is typed by hand', text: 'Each invoice takes time, and ZATCA e-invoicing needs a system built for it, not an Excel template.' },
      { title: 'Spending on marketing without knowing what works', text: 'Posts come and go, and no one can say which campaign actually brought in a customer.' },
      { title: 'A brand smaller than the company', text: 'A logo and website from the early days do not convince a larger client who looks you up.' },
      { title: 'More orders, more manual work', text: 'Manual work grows with sales, so costs rise before profit does.' },
    ],
  },
  answer: {
    h2: { text: 'One system instead of scattered fixes', acc: 'One system' },
    text: 'We start with how you operate, not with screens. We map how orders, invoices and stock move today, build a core system that holds them, connect it to your website and WhatsApp, and give the company a brand and marketing that match its ambition. Instead of a developer, a designer and an agency who never talk to each other, one team builds the parts, connects them and answers for them.',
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
    h2: { text: 'From first chat to a running system', acc: 'running system' },
    steps: [
      { title: 'Diagnose operations', text: 'You tell us on WhatsApp what is slowing you down, then we hold a planning session to understand how the company works today and where time and data get lost. You receive a written proposal within 5 working days.' },
      { title: 'Core system', text: 'One system for sales, stock and invoices that replaces the spreadsheets, with your data cleaned up, moved across and checked with you.' },
      { title: 'Connect and automate', text: 'We connect the system to your website and WhatsApp and automate the tasks that repeat every day.' },
      { title: 'Brand and presence', text: 'A brand and website that reflect the company’s real size and convince larger clients.' },
      { title: 'Run and grow', text: 'The same team stays with you after launch to run and develop the system, and we add marketing once the foundation is ready.' },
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
        a: 'That is set after the planning session. Within 5 working days you receive a written proposal with the phases and a timeline for each.',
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
      {
        q: 'How do we start? Do you need a budget first?',
        a: 'Message us on WhatsApp with what is slowing your business down. We reply within 4 business hours to set a planning session within 48 hours. We do not ask for a budget before the session, and within 5 working days you receive a written proposal with the phases and cost.',
      },
    ],
  },
  close: {
    h2: { text: 'Tell us on WhatsApp what is slowing your company down', acc: 'WhatsApp' },
    text: 'Tell us what takes up your team’s time today. We reply within 4 business hours to set a planning session, where we look at how you operate and map the system your next stage needs.',
  },
};

/* ------------------------------------------------------------------ ecommerce */

const ecommerceAr: SolutionPage = {
  id: 'ecommerce',
  slug: 'ecommerce',
  meta: {
    title: 'ربط متجر سلة وزد بالمخزون والمحاسبة | لُبّ المتكاملة',
    description:
      'متجرك على سلة أو زد وفريقك ينقل الطلبات يدوياً إلى المحاسبة والشحن؟ نربط المتجر بالمخزون والمحاسبة والدفع والشحن والفوترة الإلكترونية بفريق واحد في الرياض.',
  },
  name: 'التجارة الإلكترونية',
  who: 'متاجر على سلة وزد وصلت إلى سقف لا تتجاوزه المنصة وحدها.',
  hero: {
    h1: { text: 'متجر مربوط بالمخزون والمحاسبة والشحن', acc: 'مربوط' },
    lead: 'الطلب يصل من المتجر، ثم ينسخه فريقك إلى ملف المخزون والمحاسبة وبوابة الشحن، طلباً بعد طلب. نربط المتجر بكل ما خلفه في منظومة واحدة، فيبيع أكثر دون أن يكبر العمل اليدوي معه.',
    secondary: { label: 'التحديات التي نحلها', href: '#challenges' },
  },
  challenges: {
    h2: { text: 'أين يتوقف نمو المتجر', acc: 'نمو المتجر' },
    items: [
      { title: 'متجر بطيء', text: 'دفعت ثمن وصول الزائر من الإعلان، ثم غادر قبل أن تُحمَّل صفحة المنتج.' },
      { title: 'أنظمة لا تتحدث مع بعضها', text: 'المتجر في منصة، والمحاسبة في برنامج، والشحن في بوابة ثالثة، وفريقك ينقل كل طلب بينها يدوياً.' },
      { title: 'فواتير وزاتكا', text: 'الفاتورة الإلكترونية يجب أن تخرج مع كل طلب، لا أن يجهّزها أحد في آخر الشهر.' },
      { title: 'إعلانات لا تتحول إلى طلبات', text: 'تدفع على النقرات، ولا تعرف أي حملة جلبت طلباً فعلياً في المتجر.' },
      { title: 'فوضى المخزون والطلبات', text: 'منتج يُباع وهو نافد، وعميل يسأل على واتساب عن طلب لم يعرف أحد أنه وصل.' },
    ],
  },
  answer: {
    h2: { text: 'المتجر والمخزون والمحاسبة في نظام واحد', acc: 'نظام واحد' },
    text: 'نطوّر متجرك الحالي على سلة أو زد، أو نبني متجراً مخصصاً حين تحتاجه فعلاً. نربطه بنظام للمخزون والمحاسبة، ونصل الدفع والشحن والفوترة الإلكترونية ببعض. ثم ندير الإعلانات والمحتوى على بيانات المتجر نفسه، لا على التخمين. فريق واحد يبني المتجر ويربطه ويسوّق له، فلا يرمي أحد المشكلة على غيره.',
  },
  services: {
    h2: { text: 'الخدمات التي يحتاجها متجرك', acc: 'متجرك' },
    items: [
      { id: 'web', why: 'متجر سريع على سلة أو زد أو Shopify، أو متجر مخصص على Next.js حين تتجاوز احتياجاتك قوالب المنصة.' },
      { id: 'erp', why: 'نظام يربط المخزون والطلبات بالمحاسبة، فيعرف فريقك المتوفر والمباع دون جرد يدوي.' },
      { id: 'automation', why: 'الطلب ينتقل من المتجر إلى شركة الشحن والفاتورة ورسالة العميل على واتساب تلقائياً.' },
      { id: 'marketing', why: 'حملات أداء مدفوعة تُقاس بالطلبات الفعلية في المتجر، لا بعدد النقرات.' },
      { id: 'photo', why: 'تصوير منتجات في استوديو داخلي، بصور متسقة تخدم المتجر والإعلانات معاً.' },
    ],
  },
  path: {
    h2: { text: 'من أول محادثة إلى متجر مربوط بالكامل', acc: 'مربوط بالكامل' },
    steps: [
      { title: 'مراجعة المتجر', text: 'تبدأ برسالة على واتساب، ثم جلسة تخطيط نراجع فيها السرعة ومسار الشراء والأنظمة المرتبطة، ونحدد أين يتوقف النمو.' },
      { title: 'قرار المنصة', text: 'نبقى على سلة أو زد ونطوّر المتجر، أو ننتقل إلى متجر مخصص. نشرح السبب في الحالتين في العرض المكتوب.' },
      { title: 'الربط', text: 'نصل المتجر بالمخزون والمحاسبة والدفع والشحن والفوترة الإلكترونية.' },
      { title: 'المحتوى والإعلانات', text: 'صور منتجات وحملات أداء مبنية على بيانات المتجر الفعلية.' },
      { title: 'التشغيل والتحسين', text: 'يتابع الفريق نفسه الأرقام معك بعد الإطلاق، ويحسّن ما يبطئ البيع.' },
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
        a: 'برسالة على واتساب تخبرنا فيها عن متجرك وما يعطّله. نرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط نراجع فيها المتجر وأنظمته، وبعدها تستلم خلال ٥ أيام عمل عرضاً مكتوباً بالخطوات والأولويات.',
      },
      {
        q: 'من نتواصل معه بعد الإطلاق؟',
        a: 'الفريق نفسه الذي بنى المتجر وربطه. جهة واحدة مسؤولة عن المتجر والربط والإعلانات، فلا تتنقل بين مطوّر المتجر ومزوّد النظام ووكالة الإعلانات لتعرف أين المشكلة.',
      },
    ],
  },
  close: {
    h2: { text: 'أخبرنا على واتساب أين يتعثر متجرك', acc: 'واتساب' },
    text: 'اكتب لنا ما الذي يبطئ متجرك أو يأخذ وقت فريقك. نرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط نراجع فيها متجرك وطلباتك وأنظمتك، ونحدد أين يتوقف النمو.',
  },
};

const ecommerceEn: SolutionPage = {
  id: 'ecommerce',
  slug: 'ecommerce',
  meta: {
    title: 'Salla and Zid store integration | LUBB Integrated',
    description:
      'Copying Salla or Zid orders into accounting and shipping by hand? One team in Riyadh connects your store to stock, accounting, payments, shipping and e-invoicing.',
  },
  name: 'E-commerce',
  who: 'Stores on Salla and Zid that have hit a ceiling the platform alone cannot lift.',
  hero: {
    h1: { text: 'A store connected to stock, accounting and shipping', acc: 'connected' },
    lead: 'An order comes in, and your team copies it into the stock file, the accounting software and the courier portal, one order at a time. We connect the store to everything behind it as one system, so it sells more without the manual work growing with it.',
    secondary: { label: 'The problems we solve', href: '#challenges' },
  },
  challenges: {
    h2: { text: 'Where store growth stalls', acc: 'store growth' },
    items: [
      { title: 'A slow store', text: 'You paid to bring the visitor in from an ad, and they left before the product page loaded.' },
      { title: 'Systems that do not talk', text: 'The store sits on one platform, accounting in another tool and shipping in a third portal, and your team moves every order between them by hand.' },
      { title: 'Invoices and ZATCA', text: 'An e-invoice should go out with every order, not be put together by someone at the end of the month.' },
      { title: 'Ads that do not turn into orders', text: 'You pay for clicks, and cannot tell which campaign brought a real order into the store.' },
      { title: 'Stock and order chaos', text: 'A product sold while out of stock, and a customer asking on WhatsApp about an order nobody knew had arrived.' },
    ],
  },
  answer: {
    h2: { text: 'Store, stock and accounting in one system', acc: 'one system' },
    text: 'We improve your current Salla or Zid store, or build a custom store when you truly need one. We connect it to a system for stock and accounting, and link payments, shipping and e-invoicing. Then we run ads and content on the store’s own data, not on guesswork. One team builds, connects and markets the store, so no one can pass the problem to someone else.',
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
    h2: { text: 'From first chat to a fully connected store', acc: 'fully connected store' },
    steps: [
      { title: 'Store review', text: 'It starts with a WhatsApp message, then a planning session where we review speed, the checkout path and the connected systems, and find where growth stops.' },
      { title: 'Platform decision', text: 'Stay on Salla or Zid and improve the store, or move to a custom build. We explain the reason either way in the written proposal.' },
      { title: 'Integration', text: 'We connect the store to stock, accounting, payments, shipping and e-invoicing.' },
      { title: 'Content and ads', text: 'Product photography and performance campaigns built on the store’s real data.' },
      { title: 'Run and improve', text: 'The same team follows the numbers with you after launch and fixes what slows down sales.' },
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
        a: 'With a WhatsApp message about your store and what is holding it back. We reply within 4 business hours to set a planning session where we review the store and its systems, and within 5 working days you receive a written proposal with the steps and priorities.',
      },
      {
        q: 'Who do we call after launch?',
        a: 'The same team that built and connected the store. One party is responsible for the store, the integrations and the ads, so you do not have to chase a store developer, a system vendor and an ad agency to find the problem.',
      },
    ],
  },
  close: {
    h2: { text: 'Tell us on WhatsApp where your store gets stuck', acc: 'WhatsApp' },
    text: 'Tell us what is slowing your store down or taking up your team’s time. We reply within 4 business hours to set a planning session where we review your store, orders and systems, and find where growth stops.',
  },
};

/* ------------------------------------------------------------------ enterprise */

const enterpriseAr: SolutionPage = {
  id: 'enterprise',
  slug: 'enterprise',
  meta: {
    title: 'تحديث الأنظمة وERP للمنشآت الكبيرة | لُبّ المتكاملة',
    description:
      'أنظمة قديمة لا تتكامل وتقارير تُجمع يدوياً؟ نحدّث أنظمة منشأتك وبنيتها التحتية على مراحل دون إيقاف العمل، مع مراعاة متطلبات زاتكا وPDPL، بفريق واحد في الرياض.',
  },
  name: 'الشركات والمنشآت',
  who: 'منشآت من ٥٠ موظفاً فأكثر، بأنظمة قديمة وقرارات تمر عبر لجنة.',
  hero: {
    h1: { text: 'تحديث أنظمة منشأتك دون إيقاف أعمالها', acc: 'دون إيقاف' },
    lead: 'المالية في نظام والمبيعات في آخر، والتقرير الشهري يُجمع يدوياً من ملفات متفرقة، ولكل نظام مورد مختلف. نحدّث ذلك على مراحل دون إيقاف العمل، بفريق واحد وخطة مكتوبة تفهمها الإدارة التقنية والمالية والمشتريات معاً.',
    secondary: { label: 'تحديات المنشآت', href: '#challenges' },
  },
  challenges: {
    h2: { text: 'تحديات المنشآت القائمة', acc: 'المنشآت' },
    items: [
      { title: 'أنظمة قديمة يعرفها شخص واحد', text: 'أنظمة بُنيت لمرحلة سابقة، يصعب تطويرها، ويتعطّل تشغيلها إذا غاب من يعرفها.' },
      { title: 'بنية تحتية مبعثرة', text: 'خوادم وشبكات وتراخيص أُضيفت على مر السنين، لكل منها مورد، ولا خطة واحدة تجمعها.' },
      { title: 'أقسام لا تتكامل', text: 'المالية والمبيعات والمخزون والموارد البشرية في أنظمة منفصلة، وفريقك يطابق الأرقام بينها يدوياً.' },
      { title: 'متطلبات تنظيمية متزايدة', text: 'زاتكا ونظام حماية البيانات الشخصية وضوابط الهيئة الوطنية للأمن السيبراني، وكلها تمس الأنظمة نفسها.' },
      { title: 'تقارير تنفيذية متأخرة', text: 'الإدارة تنتظر أياماً لتقرير يُجمع من عدة ملفات، فيصل القرار متأخراً.' },
    ],
  },
  answer: {
    h2: { text: 'تحديث على مراحل بمسؤولية واحدة', acc: 'مسؤولية واحدة' },
    text: 'لا نطلب منك استبدال كل شيء دفعة واحدة. نحلل الأنظمة القائمة، ونحدد ما يبقى وما يُستبدل وما يُربط، ثم ننفذ على مراحل تحافظ على استمرار العمل. البنية التحتية والسحابة ونظام ERP والتكامل بين الأقسام يتولاها فريق واحد، بخطة واحدة وجهة مسؤولة واحدة، بدل موردين يحيل كل منهم المشكلة إلى الآخر.',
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
    h2: { text: 'من أول محادثة إلى أنظمة تعمل', acc: 'أنظمة تعمل' },
    steps: [
      { title: 'الاكتشاف', text: 'بعد جلسة التخطيط الأولى، نجلس مع الأقسام ونوثق الأنظمة القائمة وكيف تتحرك البيانات بينها.' },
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
      {
        q: 'كيف نبدأ؟',
        a: 'تكتب لنا على واتساب أو من النموذج، ونرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط خلال ٤٨ ساعة، ويمكن عقدها عن بُعد. لا نسأل عن الميزانية قبل الجلسة، وتستلم بعدها عرضاً مكتوباً خلال ٥ أيام عمل.',
      },
    ],
  },
  close: {
    h2: { text: 'أخبرنا على واتساب ما الذي يبطئ منشأتك', acc: 'واتساب' },
    text: 'اكتب لنا أي نظام أو قسم يعطّل العمل اليوم. نرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط نراجع فيها مع فريقكم الأنظمة القائمة والأولويات، ثم نرسل عرضاً مكتوباً يصلح لعرضه على لجنة القرار.',
  },
};

const enterpriseEn: SolutionPage = {
  id: 'enterprise',
  slug: 'enterprise',
  meta: {
    title: 'Enterprise ERP and system modernisation | LUBB Integrated',
    description:
      'Legacy systems that do not connect and reports built by hand? We modernise systems and infrastructure in phases without stopping work, with ZATCA and PDPL in mind.',
  },
  name: 'Enterprise',
  who: 'Organisations of 50+ staff with legacy systems and committee decisions.',
  hero: {
    h1: { text: 'Modernise your systems without stopping the business', acc: 'without stopping' },
    lead: 'Finance sits in one system and sales in another, the monthly report is pieced together by hand from scattered files, and every system has a different vendor. We modernise in phases without stopping work, with one team and a written plan that IT, finance and procurement can all read.',
    secondary: { label: 'Enterprise challenges', href: '#challenges' },
  },
  challenges: {
    h2: { text: 'The challenges of an established organisation', acc: 'established organisation' },
    items: [
      { title: 'Legacy systems only one person understands', text: 'Systems built for an earlier stage, hard to change, and stuck whenever the person who knows them is away.' },
      { title: 'Scattered infrastructure', text: 'Servers, networks and licences added over the years, each with its own vendor, and no one plan holding them together.' },
      { title: 'Departments that do not connect', text: 'Finance, sales, stock and HR sit in separate systems, and your team reconciles the figures between them by hand.' },
      { title: 'Growing regulation', text: 'ZATCA, the Personal Data Protection Law and NCA controls all reach into the same systems.' },
      { title: 'Late executive reporting', text: 'Management waits days for a report pulled together from several files, so decisions arrive late.' },
    ],
  },
  answer: {
    h2: { text: 'Phased modernisation, one point of accountability', acc: 'one point of accountability' },
    text: 'We do not ask you to replace everything at once. We analyse the current systems, decide what stays, what is replaced and what is connected, then deliver in phases that keep the business running. Infrastructure, cloud, ERP and cross-department integration sit with one team, one plan and one accountable party, instead of vendors who each point at the other.',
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
    h2: { text: 'From first conversation to systems in operation', acc: 'systems in operation' },
    steps: [
      { title: 'Discovery', text: 'After the first planning session, we sit with each department and document the current systems and how data moves between them.' },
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
      {
        q: 'How do we start?',
        a: 'Message us on WhatsApp or through the form. We reply within 4 business hours to set a planning session within 48 hours, which can be held remotely. We do not ask for a budget before the session, and within 5 working days you receive a written proposal.',
      },
    ],
  },
  close: {
    h2: { text: 'Tell us on WhatsApp what is slowing your organisation down', acc: 'WhatsApp' },
    text: 'Tell us which system or department is holding the work back today. We reply within 4 business hours to set a planning session where we review your current systems and priorities with your team, then send a written proposal ready for the decision committee.',
  },
};

export const SOLUTIONS: Record<SolutionId, Record<Lang, SolutionPage>> = {
  'scale-ups': { ar: scaleUpsAr, en: scaleUpsEn },
  ecommerce: { ar: ecommerceAr, en: ecommerceEn },
  enterprise: { ar: enterpriseAr, en: enterpriseEn },
};
