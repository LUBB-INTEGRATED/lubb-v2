// Service page: ERP and digital transformation (/services/erp-transformation). Source: IA v2 §4.4, Content V4 "ERP".
// Proof or silence: no prices, case studies or certifications. ZATCA wording: "built with the requirements in mind".
import type { Lang, ServicePage } from '@/lib/site/types';

export const erp: Record<Lang, ServicePage> = {
  ar: {
    id: 'erp',
    slug: 'erp-transformation',
    meta: {
      title: 'نظام ERP للشركات في السعودية | لُبّ المتكاملة',
      description:
        'المبيعات في ملف والمخزون في ملف آخر والفواتير تُكتب يدوياً؟ نبني في الرياض نظام ERP يجمع المبيعات والمشاريع والعقود والمالية، مع مراعاة متطلبات الفوترة الإلكترونية.',
    },
    name: 'أنظمة ERP',
    hero: {
      h1: { text: 'نظام ERP يجمع منشأتك في مكان واحد', acc: 'مكان واحد' },
      lead: 'المبيعات في ملف، والمخزون في ملف آخر، والفواتير تُكتب يدوياً، وأرقام آخر الشهر لا تتطابق. نبني لك نظام ERP واحداً يربط مبيعاتك بمشاريعك وعقودك وفواتيرك، مع مراعاة متطلبات الفوترة الإلكترونية من زاتكا، وتطلب منه ما تريد بالعربية عبر تيليجرام.',
      secondary: { label: 'ما يشمله النظام', href: '#offer' },
    },
    pain: {
      h2: { text: 'جداول إكسيل لا تكفي لإدارة منشأة تنمو', acc: 'جداول إكسيل' },
      text: 'تسأل عن مبيعات الأسبوع فتنتظر حتى يجمعها أحد من ثلاثة ملفات. عرض السعر في واتساب، والعقد في البريد، والفاتورة تُكتب يدوياً، وأرقام المبيعات لا تطابق المخزون. عندما تنفصل المبيعات عن المالية تُبنى القرارات على التخمين، ولا أحد يرى الصورة كاملة. نظام لُبّ يجمع هذه الأطراف في شاشة واحدة.',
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
        { id: 'm01', code: 'M01', title: 'إدارة العملاء ومسار المبيعات', text: 'تتبع كل عميل محتمل من أول تواصل حتى إغلاق الصفقة، وتنظيم عمل فريق المبيعات.' },
        { id: 'm02', code: 'M02', title: 'المشاريع والتسليم', text: 'تقسيم المشاريع إلى مهام واضحة، ومتابعة مواعيد التسليم وساعات العمل.' },
        { id: 'm03', code: 'M03', title: 'العروض والمقترحات', text: 'إعداد عروض الأسعار من بيانات العميل والخدمات المسجلة في النظام.' },
        { id: 'm04', code: 'M04', title: 'العقود والتوقيع الإلكتروني', text: 'تحويل العرض المقبول إلى عقد يدعم التوقيع الإلكتروني.' },
        { id: 'm05', code: 'M05', title: 'المالية والفوترة', text: 'الإيرادات والمصروفات والفواتير الضريبية، مع مراعاة متطلبات المرحلة الثانية من الفوترة الإلكترونية.' },
        { id: 'm06', code: 'M06', title: 'الإعدادات والإدارة', text: 'المستخدمون والصلاحيات وإعدادات المنشأة في مكان واحد.' },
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
    guide: {
      h2: { text: 'ما تحتاج معرفته قبل اختيار نظام ERP', acc: 'اختيار نظام ERP' },
      lead: 'إجابات مفصلة عن الأسئلة التي تطرحها المنشآت قبل أن تنتقل من الجداول إلى نظام واحد.',
      items: [
        {
          title: 'ما العلامات التي تقول إن منشأتك تحتاج نظام ERP؟',
          text: [
            'أوضح علامة أن الأسئلة البسيطة تأخذ وقتاً طويلاً: كم بعنا هذا الشهر؟ ما الفواتير التي لم تُحصّل؟ كم بقي من هذا الصنف في المخزون؟ إن كانت الإجابة تتطلب أن يجمع أحد الأرقام من عدة ملفات، فالمنشأة تجاوزت ما تستطيعه جداول إكسيل. ومن العلامات أيضاً أن تختلف أرقام المبيعات عن أرقام المحاسبة في نهاية كل شهر، وأن يعتمد العمل على موظف واحد يعرف أين تُحفظ الملفات.',
            'علامات أخرى: عروض الأسعار تُكتب كل مرة من الصفر، والعقود في البريد لا يُعرف أيها ساري، والفواتير الضريبية تُصدر يدوياً مع اقتراب موعد الفوترة الإلكترونية لمنشأتك. نظام ERP لا يحل هذه المشكلات بمجرد تركيبه، لكنه يضع المبيعات والمشاريع والعقود والمالية في قاعدة بيانات واحدة، فيرى كل فريق الرقم نفسه.',
          ],
        },
        {
          title: 'نظام مبني لك أم Odoo أم Microsoft Dynamics: كيف تختار؟',
          text: [
            'الأنظمة الجاهزة مثل Odoo وMicrosoft Dynamics تغطي وحدات كثيرة، ولها منظومة واسعة من الإضافات، وتناسب منشأة عملياتها قريبة من الطريقة المعتادة في المحاسبة والمخزون والمبيعات. لكن التخصيص العميق لهذه الأنظمة يرفع التكلفة، وقد يجعل التحديثات اللاحقة أصعب، ويحتاج النظام وقتاً حتى يتعود عليه فريق لا يحتاج إلا جزءاً من وحداته.',
            'النظام المبني على طريقة عملك يناسب منشأة لها مسار خاص لا يشبه القوالب الجاهزة، مثل مكتب يربط عرض السعر بالعقد ثم بالمشروع ثم بالفاتورة. يأخذ بناؤه وقتاً أطول في البداية، لكنه يحتوي ما تحتاجه فقط، وبالعربية من الأساس. لُبّ تقدم المسارين: نبني نظام لُبّ ERP، أو نطبّق Odoo أو Dynamics، ونوصي بأحدهما بعد جلسة التخطيط ونشرح السبب.',
          ],
        },
        {
          title: 'ما معنى المرحلة الثانية من الفوترة الإلكترونية ببساطة؟',
          text: [
            'المرحلة الأولى من الفوترة الإلكترونية في السعودية (مرحلة الإصدار) طلبت إصدار الفواتير الضريبية من نظام إلكتروني بدل الكتابة اليدوية. المرحلة الثانية (مرحلة الربط والتكامل) تطلب أن يرتبط نظام الفوترة لدى المنشأة بمنصة فاتورة التابعة لهيئة الزكاة والضريبة والجمارك، فتُرسل الفواتير إلكترونياً بصيغة محددة، وتُعتمد من المنصة أو تُبلَّغ بها حسب نوع الفاتورة.',
            'تُطبَّق المرحلة الثانية على المنشآت على شكل موجات، في المواعيد التي تعلنها الهيئة لكل مجموعة من المكلفين، وتُبلَّغ المنشآت المشمولة مسبقاً. التجهيز يشمل نظاماً يصدر الفاتورة بالصيغة المطلوبة مع رمز الاستجابة السريعة والختم التشفيري، وتسجيل وحدات الفوترة لدى المنصة. نبني وحدة الفوترة في نظام لُبّ مع مراعاة هذه المتطلبات، ونرافقك في خطوات التسجيل الخاصة بمنشأتك.',
          ],
        },
        {
          title: 'كيف ننتقل من إكسيل إلى النظام دون أن يتوقف العمل؟',
          text: [
            'الانتقال الآمن من إكسيل يبدأ بتنظيف البيانات قبل نقلها: توحيد أسماء العملاء والأصناف، وحذف المكرر، وتحديد الأرصدة الافتتاحية في تاريخ واحد متفق عليه. نقل بيانات غير مرتبة إلى نظام جديد ينقل المشكلة معها. لذلك نراجع ملفاتك الحالية معك أولاً، ونحدد ما يُنقل كاملاً، وما يُنقل كأرصدة فقط، وما يبقى أرشيفاً للرجوع إليه.',
            'بعد ذلك ننقل البيانات على مراحل، ويمكن تشغيل النظام على وحدة واحدة أو فريق واحد قبل التعميم، وقد يعمل النظام الجديد والملفات القديمة جنباً إلى جنب لفترة قصيرة حتى تتطابق الأرقام. ندرّب فريقك على المهام التي يؤديها كل يوم، لا على كل شاشات النظام، ويكون الانتقال الكامل بعد أن تراجع الأرقام معنا وتوافق عليها.',
          ],
        },
        {
          title: 'ما الذي يحدد تكلفة نظام ERP؟',
          text: [
            'تكلفة نظام ERP تتحدد بأربعة عوامل رئيسية: عدد الوحدات التي تحتاجها، وعدد المستخدمين، وعدد الأنظمة التي يرتبط بها مثل المتجر وواتساب ومنصة الفوترة، وحجم البيانات التي تُنقل من الملفات أو النظام السابق وحالتها. ويضاف إليها التدريب ومستوى الدعم الشهري بعد التشغيل. لهذا قد يختلف نظامان لمنشأتين بالحجم نفسه في التكلفة اختلافاً كبيراً.',
            'أكثر ما يرفع تكلفة المشروع دون أن يظهر في البداية هو التخصيص غير المحدد، والربط الذي يُكتشف متأخراً. لذلك نحدد في جلسة التخطيط الوحدات والربط ونقل البيانات بدقة، ويصلك العرض المكتوب خلال ٥ أيام بنطاق وجدول وتكلفة واضحة. ويمكن تقليل تكلفة البداية بتشغيل الوحدات الأهم أولاً.',
          ],
        },
        {
          title: 'هل يمكن أن نبدأ بوحدات قليلة ثم نضيف؟',
          text: [
            'نعم، والبدء بوحدات قليلة طريق مناسب لكثير من المنشآت. وحدات نظام لُبّ الست (العملاء والمبيعات، والمشاريع، والعروض، والعقود، والمالية والفوترة، والإعدادات) تعمل كنظام واحد، لكن يمكن تشغيلها على مراحل. قد تبدأ منشأة بالمالية والفوترة لارتباطها بموعد الفوترة الإلكترونية، ثم تضيف إدارة العملاء والعروض عندما يستقر الفريق على النظام.',
            'البدء بوحدات قليلة يقلل التكلفة الأولى، ويعطي فريقك وقتاً للتعود، ويكشف مبكراً ما يحتاج تعديلاً قبل التوسع. والمهم أن يُصمم النظام من البداية على أن الوحدات القادمة ستُضاف إليه، حتى لا يحتاج إعادة بناء لاحقاً. ويمكن ربطه بمتجرك وواتساب عبر خدمة الأتمتة لدينا في أي مرحلة.',
          ],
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
        { q: 'من يدعمنا بعد تشغيل النظام؟', a: 'نحن. بعد التشغيل نقدم دعماً شهرياً بثلاثة مستويات: أساسي بـ٨ ساعات شهرياً، وقياسي بـ٢٠ ساعة شهرياً، وأولوية دون حد للساعات مع استجابة خلال ٤ ساعات. تختار المستوى الذي يناسب حجم استخدامك.' },
        { q: 'كم تكلفة النظام؟', a: 'لا نعرض الأسعار على الموقع. التكلفة تعتمد على الوحدات وعدد المستخدمين ونطاق الربط ونقل البيانات، وتصلك في عرض مكتوب خلال ٥ أيام من جلسة التخطيط.' },
        { q: 'هل النظام بالعربية؟', a: 'نعم. نبني نظام لُبّ بالعربية أولاً، بواجهة من اليمين إلى اليسار، وتطلب من المساعد الذكي ما تريد بالعربية عبر تيليجرام.' },
        { q: 'هل يمكن أن نبدأ بوحدة واحدة؟', a: 'نعم. تبدأ بالوحدات التي تحتاجها الآن، مثل المالية والفوترة، وتضيف البقية عندما تنمو منشأتك. نصمم النظام من البداية ليستقبل الوحدات القادمة دون إعادة بناء.' },
        { q: 'هل تعملون مع منشآت خارج الرياض؟', a: 'نعم. مقرنا في الرياض ونخدم المنشآت في كل مناطق المملكة، وجلسة التخطيط تُعقد عن بُعد.' },
      ],
    },
    related: ['automation', 'web', 'cloud'],
    close: {
      h2: { text: 'أين تتعطل عملياتك اليوم؟', acc: 'عملياتك' },
      text: 'اكتب لنا على واتساب أين يتعطل العمل عندك: في المبيعات، أو المخزون، أو الفواتير. نرد خلال ٤ ساعات عمل لنحدد موعد جلسة التخطيط، ونرسم معك فيها النظام الذي تحتاجه.',
    },
  },
  en: {
    id: 'erp',
    slug: 'erp-transformation',
    meta: {
      title: 'ERP System for Saudi Businesses | LUBB Integrated',
      description:
        'Sales in one file, stock in another, invoices typed by hand? We build ERP systems in Riyadh for sales, projects, contracts and finance, with ZATCA in mind.',
    },
    name: 'ERP systems',
    hero: {
      h1: { text: 'An ERP that puts your whole company in one place', acc: 'one place' },
      lead: 'Sales in one file, stock in another, invoices typed up by hand, and the month-end figures never quite match. We build one ERP that connects sales, projects, contracts and invoices, built with ZATCA e-invoicing (Phase 2) requirements in mind, and you can ask it for things in Arabic on Telegram.',
      secondary: { label: 'What the system covers', href: '#offer' },
    },
    pain: {
      h2: { text: 'Spreadsheets cannot run a growing company', acc: 'Spreadsheets' },
      text: 'You ask for this week’s sales and wait while someone pulls them together from three files. The quotation is in WhatsApp, the contract in email, the invoice typed up by hand, and sales figures do not match stock. When sales are cut off from finance, decisions are made on guesswork and nobody sees the whole picture. The LUBB system brings these parts onto one screen.',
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
        { id: 'm01', code: 'M01', title: 'CRM and sales pipeline', text: 'Track every lead from first contact to closed deal, and organise your sales team’s work.' },
        { id: 'm02', code: 'M02', title: 'Projects and delivery', text: 'Break projects into clear tasks and follow deadlines and hours worked.' },
        { id: 'm03', code: 'M03', title: 'Proposals', text: 'Build quotations from the customer and service data already in the system.' },
        { id: 'm04', code: 'M04', title: 'Contracts and e-signature', text: 'Turn an accepted proposal into a contract that supports electronic signature.' },
        { id: 'm05', code: 'M05', title: 'Finance and invoicing', text: 'Revenue, expenses and tax invoices, built with ZATCA e-invoicing (Phase 2) requirements in mind.' },
        { id: 'm06', code: 'M06', title: 'Settings and administration', text: 'Users, permissions and company settings in one place.' },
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
    guide: {
      h2: { text: 'What to know before you choose an ERP', acc: 'choose an ERP' },
      lead: 'Detailed answers to the questions companies ask before they move from spreadsheets to one system.',
      items: [
        {
          title: 'What are the signs your company needs an ERP?',
          text: [
            'The clearest sign is that simple questions take a long time to answer: how much did we sell this month? Which invoices are unpaid? How much of this item is left in stock? If the answer means someone pulling figures together from several files, the company has outgrown what spreadsheets can do. Other signs are sales figures that differ from the accounts at every month-end, and work that depends on one employee who knows where the files are kept.',
            'More signs: quotations written from scratch every time, contracts in email with nobody sure which one is current, and tax invoices still issued by hand as your company’s e-invoicing date approaches. An ERP does not fix these problems just by being installed, but it puts sales, projects, contracts and finance in one database, so every team sees the same figure.',
          ],
        },
        {
          title: 'A system built for you, Odoo or Microsoft Dynamics: how do you choose?',
          text: [
            'Ready-made systems such as Odoo and Microsoft Dynamics cover many modules, have a wide range of add-ons, and suit a company whose operations follow the usual pattern for accounting, stock and sales. Deep customisation of these systems raises the cost and can make later updates harder, and a team that only needs part of the modules may take time to get used to the rest.',
            'A system built around how you work suits a company with its own flow that does not match the templates, such as an office that links quotation to contract to project to invoice. It takes longer to build at first, but it holds only what you need, and it is Arabic from the ground up. LUBB offers both routes: we build the LUBB ERP, or implement Odoo or Dynamics, and recommend one after the planning session with our reasons.',
          ],
        },
        {
          title: 'What does ZATCA e-invoicing Phase 2 mean, in plain words?',
          text: [
            'Phase 1 of e-invoicing in Saudi Arabia (generation) required tax invoices to be issued from an electronic system instead of by hand. Phase 2 (integration) requires a company’s invoicing system to connect to Fatoora, the platform run by the Zakat, Tax and Customs Authority (ZATCA), so invoices are sent electronically in a set format and are either cleared by the platform or reported to it, depending on the invoice type.',
            'Phase 2 is rolled out to companies in waves, on the dates ZATCA announces for each group of taxpayers, and the companies in each group are notified in advance. Getting ready means a system that issues invoices in the required format with a QR code and a cryptographic stamp, and registering the invoicing units with the platform. We build the invoicing module in the LUBB ERP with these requirements in mind and take you through the registration steps for your company.',
          ],
        },
        {
          title: 'How do you move from Excel to an ERP without stopping work?',
          text: [
            'A safe move from Excel starts with cleaning the data before it is moved: one spelling for each customer and item, duplicates removed, and opening balances fixed at one agreed date. Moving messy data into a new system moves the mess with it. So we review your current files with you first and decide what moves in full, what moves as balances only, and what stays as an archive for reference.',
            'Then we move the data in stages. The system can go live for one module or one team before the rest, and the new system and the old files may run side by side for a short time until the figures match. We train your team on the tasks they do every day rather than every screen, and the full switch happens once you have reviewed the figures with us and approved them.',
          ],
        },
        {
          title: 'What drives the cost of an ERP?',
          text: [
            'ERP cost comes down to four main factors: the number of modules you need, the number of users, the number of systems it connects to such as your store, WhatsApp and the invoicing platform, and the size and state of the data moved from files or an old system. Training and the level of monthly support after go-live come on top. That is why two systems for companies of the same size can differ a great deal in cost.',
            'What raises project cost most, without showing at the start, is customisation nobody defined and integrations discovered late. So in the planning session we pin down the modules, integrations and data migration, and the written proposal reaches you within 5 days with a clear scope, timeline and cost. Starting with the most important modules first can lower the initial cost.',
          ],
        },
        {
          title: 'Can we start with a few modules and add more later?',
          text: [
            'Yes, and starting small suits many companies. The six LUBB ERP modules (CRM and sales, projects, proposals, contracts, finance and invoicing, and settings) work as one system, but they can go live in stages. A company might start with finance and invoicing because of its e-invoicing date, then add CRM and proposals once the team has settled into the system.',
            'Starting with a few modules lowers the first cost, gives your team time to adjust, and shows early what needs changing before you expand. What matters is that the system is designed from the start for the modules still to come, so it does not need rebuilding later. It can be connected to your store and WhatsApp through our automation service at any stage.',
          ],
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
        { q: 'Who supports us once the system is live?', a: 'We do. After go-live we offer monthly support at three levels: Basic at 8 hours a month, Standard at 20 hours a month, and Priority with no hour cap and a response within 4 hours. You pick the level that fits your use.' },
        { q: 'How much does the system cost?', a: 'We do not publish prices. Cost depends on modules, number of users, integrations and data migration, and you receive it in a written proposal within 5 days of the planning session.' },
        { q: 'Is the system in Arabic?', a: 'Yes. We build the LUBB ERP Arabic-first, with a right-to-left interface, and you can ask the AI assistant for what you need in Arabic on Telegram.' },
        { q: 'Can we start with one module?', a: 'Yes. You start with the modules you need now, such as finance and invoicing, and add the rest as you grow. We design the system from the start to take the modules still to come without a rebuild.' },
        { q: 'Do you work with companies outside Riyadh?', a: 'Yes. We are based in Riyadh and serve companies across Saudi Arabia, and the planning session is held remotely.' },
      ],
    },
    related: ['automation', 'web', 'cloud'],
    close: {
      h2: { text: 'Where do your operations get stuck?', acc: 'operations' },
      text: 'Tell us on WhatsApp where work gets stuck: sales, stock or invoicing. We reply within 4 business hours to set up a planning session, where we map the system you need with you.',
    },
  },
};
