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
  guide: {
    h2: { text: 'ما تحتاج معرفته قبل أن تبني نظامك', acc: 'قبل أن تبني نظامك' },
    lead: 'أسئلة يطرحها أصحاب الشركات من ١٠–٥٠ موظفاً قبل أن ينقلوا عملهم من Excel وواتساب إلى نظام واحد، وإجاباتنا عنها كما نشرحها في جلسة التخطيط.',
    items: [
      {
        title: 'بماذا نبدأ: نظام ERP أم الموقع أم الأتمتة؟',
        text: [
          'ترتيب التحول الرقمي في شركة من ١٠–٥٠ موظفاً يبدأ عادةً من المكان الذي تضيع فيه البيانات، لا من الواجهة التي يراها العميل. إذا كانت الطلبات والفواتير والمخزون موزعة بين ملفات Excel ومحادثات واتساب، فنظام ERP الأساسي يأتي أولاً، لأن الموقع والأتمتة والتسويق كلها تحتاج مصدراً واحداً موثوقاً للبيانات تقرأ منه وتكتب فيه.',
          'الأتمتة تأتي مع النظام أو بعده مباشرة، لأنها تربط ما هو موجود: طلب من نموذج الموقع يدخل النظام، ورسالة تأكيد تصل العميل على واتساب. أما الموقع والهوية فقد يسبقان النظام حين تكون المشكلة الأكبر أن العملاء الكبار لا يثقون بالشركة من أول بحث عنها. في جلسة التخطيط نحدد معك أي الحالتين تنطبق على شركتك، ونكتب الترتيب المقترح في العرض.',
        ],
      },
      {
        title: 'كيف ننتقل من Excel وواتساب دون أن يتوقف العمل؟',
        text: [
          'الانتقال من Excel وواتساب إلى نظام واحد لا يعني يوماً تُغلق فيه الملفات القديمة دفعة واحدة. نبدأ بفهم الملفات التي يعتمد عليها فريقك فعلاً، ثم ننظف البيانات ونرتبها: أسماء العملاء المكررة، وأكواد الأصناف غير الموحدة، والأرصدة التي لا تتطابق بين ملف وآخر. بعدها ننقلها إلى النظام ونراجعها معك قبل أن يعتمد عليها أحد في عمله.',
          'خلال فترة الانتقال يبقى الفريق قادراً على العمل. نبدأ عادةً بمسار واحد، مثل المبيعات أو الفواتير، حتى يتعوّد الفريق على النظام ويرى فائدته، ثم ننقل بقية المسارات. وواتساب لا يختفي من عمل الشركة، لكنه يتحول من مكان تضيع فيه الطلبات إلى قناة مربوطة بالنظام عبر خدمة الأتمتة لدينا، فيصل الطلب إلى النظام وتصل حالته إلى العميل.',
        ],
      },
      {
        title: 'فريق واحد أم عدة موردين لشركة من ١٠–٥٠ موظفاً؟',
        text: [
          'الشركة التي تتعامل مع مبرمج للنظام ومصمم للهوية ووكالة للتسويق تدفع ثمناً لا يظهر في الفواتير: وقت المدير الذي يصبح منسقاً بين ثلاث جهات لا تعرف إحداها ما تفعله الأخرى. وحين يتعطل الربط بين الموقع والنظام، يحيل كل مورد المشكلة إلى غيره، وتبقى الشركة في المنتصف تنتظر.',
          'في لُبّ يبني الفريق نفسه نظام ERP والأتمتة والموقع والهوية والتسويق، ويبقى مسؤولاً عن الربط بينها بعد الإطلاق. هذا لا يلزمك بكل الخدمات؛ يمكن أن تبدأ بخدمة واحدة وتضيف غيرها حين تحتاجها. لكن حين تضيفها، تُبنى على ما سبقها وتقرأ من البيانات نفسها، لا بجانبه كجزيرة منفصلة.',
        ],
      },
      {
        title: 'ما الذي يحدد تكلفة نظام ERP لشركة نامية؟',
        text: [
          'تكلفة نظام ERP لشركة نامية تتحدد بعوامل يمكن فهمها قبل أي عرض: عدد العمليات التي يغطيها النظام مثل المبيعات والمخزون والفواتير والمشتريات، وعدد المستخدمين وصلاحياتهم، وحجم البيانات التي تحتاج تنظيفاً ونقلاً، وعدد الأنظمة التي يُربط بها مثل المتجر أو واتساب، ومدى اختلاف طريقة عملك عن الإعداد القياسي للنظام.',
          'لهذا لا نعطي سعراً قبل جلسة التخطيط، ولا نسأل عن الميزانية قبلها. بعد الجلسة تستلم خلال ٥ أيام عمل عرضاً مكتوباً فيه النطاق والجدول الزمني والتكلفة لكل مرحلة، فتعرف ما الذي تدفع مقابله، وما الذي يمكن تأجيله إلى مرحلة لاحقة دون أن يتعطل عملك.',
        ],
      },
      {
        title: 'ماذا تعني المرحلة الثانية من الفوترة الإلكترونية لشركتنا؟',
        text: [
          'المرحلة الثانية من الفوترة الإلكترونية، مرحلة الربط والتكامل، تعني أن تصدر فواتير الشركة من نظام مربوط بمنصة فاتورة التابعة لهيئة الزكاة والضريبة والجمارك، لا من قالب Excel أو Word. تنضم المنشآت إلى هذه المرحلة على دفعات، وفق المواعيد التي تعلنها الهيئة لكل مجموعة من المكلفين، فيبدأ الاستعداد بمعرفة موعد شركتك.',
          'لهذا يصبح نظام الفواتير غالباً أول ما تحتاجه الشركة النامية في نظام ERP: الفاتورة تخرج من البيانات نفسها التي سُجّل فيها الطلب، دون إعادة كتابة. نبني نظام الفواتير مع مراعاة متطلبات زاتكا، ونراجع معك ما ينطبق على منشأتك. أما الاعتماد والتسجيل الرسمي فيبقيان لدى الهيئة.',
        ],
      },
      {
        title: 'ماذا تجهّز قبل جلسة التخطيط؟',
        text: [
          'جلسة التخطيط مع لُبّ تُعقد عن بُعد، ولا تحتاج تحضيراً طويلاً. لكن بعض المواد تجعلها أكثر فائدة: نماذج من الملفات التي يعمل عليها فريقك يومياً، وشكل الفاتورة الحالية، وقائمة بالأدوات المستخدمة اليوم مثل المتجر أو برنامج المحاسبة، ووصف مختصر لمسار الطلب من لحظة وصوله حتى تحصيل قيمته.',
          'الأهم من الملفات أن يحضر الجلسة من يعرف العمل اليومي، لا المدير وحده. موظف المبيعات أو المحاسب يعرف أين تضيع الساعات فعلاً. ويفيد أن تحدد مسبقاً المشكلة التي إن حُلّت أولاً سيشعر بها الجميع في الشركة، لأنها غالباً ما تصبح المرحلة الأولى في العرض المكتوب.',
        ],
      },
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
      {
        q: 'هل يمكن أن نبدأ بخدمة واحدة فقط؟',
        a: 'نعم. كثير من الشركات تبدأ بنظام ERP أساسي أو بأتمتة عملية واحدة يكررها الفريق كل يوم، ثم تضيف الموقع أو الهوية أو التسويق لاحقاً. الفريق نفسه يبني الإضافات، فتُربط بما سبقها.',
      },
      {
        q: 'هل سيتقبّل فريقنا النظام الجديد؟',
        a: 'نشرك فريقك من البداية: من يعرف العمل اليومي يحضر جلسة التخطيط، ونبدأ بمسار واحد قبل غيره، وندرّب الفريق على النظام. حين يرى الموظف أن النظام يوفر عليه نسخ الأرقام بين الملفات، يصبح الانتقال أسهل.',
      },
      {
        q: 'هل تعملون مع شركات خارج الرياض؟',
        a: 'نعم. مقرنا في الرياض ونخدم شركات في كل مناطق المملكة. جلسة التخطيط تُعقد عن بُعد، ويمكنك مراسلتنا على واتساب من أي مدينة.',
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
  guide: {
    h2: { text: 'What to know before you build your system', acc: 'before you build your system' },
    lead: 'Questions owners of 10–50 person companies ask before moving their work off Excel and WhatsApp into one system, answered the way we explain them in the planning session.',
    items: [
      {
        title: 'What comes first: ERP, website or automation?',
        text: [
          'The order of going digital in a 10–50 person company usually starts where data gets lost, not with what the customer sees. If orders, invoices and stock are spread across Excel files and WhatsApp chats, a core ERP comes first, because the website, automation and marketing all need one reliable source of data to read from and write to.',
          'Automation comes with the system or right after it, because it connects what already exists: a request from a website form lands in the system, and a confirmation reaches the customer on WhatsApp. A website and brand can come before the system when the bigger problem is that larger clients do not trust the company the first time they look it up. In the planning session we work out which case fits your company and set the order in the proposal.',
        ],
      },
      {
        title: 'How do we move off Excel and WhatsApp without stopping work?',
        text: [
          'Moving from Excel and WhatsApp to one system does not mean a day when every old file is closed at once. We start by understanding the files your team actually relies on, then clean and structure the data: duplicate customer names, item codes that do not match, and balances that differ from one file to the next. Then we move it into the system and check it with you before anyone depends on it.',
          'During the move your team keeps working. We usually start with one flow, such as sales or invoicing, until the team is used to the system and sees what it saves, then move the other flows across. WhatsApp does not disappear from the business; it changes from a place where orders get lost into a channel connected to the system through our automation service, so orders reach the system and status updates reach the customer.',
        ],
      },
      {
        title: 'One team or several vendors for a 10–50 person company?',
        text: [
          'A company working with a developer for the system, a designer for the brand and an agency for marketing pays a cost that never shows on an invoice: the manager’s time spent coordinating three parties who do not know what the others are doing. When the link between the website and the system breaks, each vendor points at another, and the company waits in the middle.',
          'At LUBB the same team builds the ERP, automation, website, brand and marketing, and stays responsible for the connections between them after launch. That does not tie you to every service; you can start with one and add others when you need them. When you do, each new part is built on what came before and reads from the same data, rather than sitting beside it as a separate island.',
        ],
      },
      {
        title: 'What drives the cost of an ERP for a growing company?',
        text: [
          'The cost of an ERP for a growing company comes down to factors you can understand before any proposal: how many processes the system covers, such as sales, stock, invoicing and purchasing; how many users there are and what each can access; how much data needs cleaning and moving; how many other systems it connects to, such as a store or WhatsApp; and how far your way of working differs from the system’s standard setup.',
          'That is why we do not quote a price before the planning session, and we do not ask about budget before it either. After the session you receive, within 5 working days, a written proposal with the scope, timeline and cost of each phase, so you know what you are paying for and what can wait for a later phase without holding up your work.',
        ],
      },
      {
        title: 'What does phase two of e-invoicing mean for our company?',
        text: [
          'Phase two of e-invoicing, the integration phase, means a company’s invoices are issued from a system connected to ZATCA’s Fatoora platform, not from an Excel or Word template. Businesses join this phase in waves, on the dates ZATCA announces for each group of taxpayers, so getting ready starts with knowing when your company is due.',
          'That is why invoicing is often the first thing a growing company needs from an ERP: the invoice comes from the same data the order was recorded in, with nothing typed twice. We build invoicing with ZATCA requirements in mind and review with you which requirements apply to your business. Formal registration and approval remain with ZATCA.',
        ],
      },
      {
        title: 'What should we prepare before the planning session?',
        text: [
          'A planning session with LUBB is held remotely and needs no lengthy preparation. A few things make it more useful: samples of the files your team works in every day, your current invoice, a list of the tools you use today such as a store or accounting software, and a short description of how an order travels from the moment it arrives until it is paid.',
          'More important than the files is that someone who knows the daily work attends, not only the manager. A salesperson or accountant knows where the hours really go. It also helps to decide beforehand which problem everyone in the company would notice if it were solved first, because that problem often becomes the first phase in the written proposal.',
        ],
      },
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
      {
        q: 'Can we start with just one service?',
        a: 'Yes. Many companies start with a core ERP or with automating one process the team repeats every day, then add the website, brand or marketing later. The same team builds each addition, so it connects to what came before.',
      },
      {
        q: 'Will our team accept a new system?',
        a: 'We involve your team from the start: someone who knows the daily work joins the planning session, we begin with one flow before the others, and we train the team on the system. Once staff see it saves them copying figures between files, the move gets easier.',
      },
      {
        q: 'Do you work with companies outside Riyadh?',
        a: 'Yes. We are based in Riyadh and serve companies across Saudi Arabia. The planning session is held remotely, and you can message us on WhatsApp from any city.',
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
  guide: {
    h2: { text: 'دليل صاحب المتجر قبل أن يربط متجره', acc: 'قبل أن يربط متجره' },
    lead: 'أسئلة يبحث عنها أصحاب متاجر سلة وزد حين يصبح نقل الطلبات يدوياً عبئاً على الفريق، وإجاباتنا عنها بلغة مباشرة.',
    items: [
      {
        title: 'كيف يُربط متجر سلة أو زد بالمخزون والمحاسبة والشحن؟',
        text: [
          'ربط متجر سلة أو زد بالمخزون والمحاسبة والشحن يتم عبر الواجهات البرمجية التي توفرها المنصة. حين يصل طلب جديد، ينتقل تلقائياً إلى نظام المخزون فيُخصم الصنف، وإلى المحاسبة فتُسجَّل الفاتورة، وإلى شركة الشحن فتُنشأ البوليصة. وحين يتغير المخزون في المستودع، يتحدث رصيد المنتج في المتجر حتى لا يُباع صنف نافد.',
          'قبل الربط نحدد معك مصدر الحقيقة لكل معلومة: أين يُعدَّل السعر، وأين يُحسب المخزون، ومن يملك بيانات العميل. هذا القرار أهم من الأداة نفسها، لأن الربط الذي يكتب البيانات نفسها من مكانين ينتهي بأرقام لا تتطابق. نبني الربط ضمن خدمة الأتمتة لدينا، ونربطه بنظام ERP حين يكون المخزون والمحاسبة فيه.',
        ],
      },
      {
        title: 'فواتير زاتكا لطلبات المتجر: ماذا يجب أن يحدث مع كل طلب؟',
        text: [
          'في المرحلة الثانية من الفوترة الإلكترونية، أي مرحلة الربط والتكامل، تُصدر الفاتورة من نظام مربوط بمنصة فاتورة التابعة لهيئة الزكاة والضريبة والجمارك، لا من قالب يُعبّأ يدوياً. تُلزم المنشآت بهذه المرحلة على دفعات، وفق المواعيد التي تعلنها الهيئة لكل مجموعة من المكلفين، لذلك يبدأ أي مشروع بمعرفة موعد منشأتك.',
          'أغلب طلبات المتاجر الإلكترونية تكون لأفراد، فتصدر لها فواتير ضريبية مبسطة تُبلَّغ بها الهيئة بعد إصدارها، بينما تحتاج فواتير المنشآت إلى اعتماد من المنصة قبل مشاركتها مع المشتري. ما يهم صاحب المتجر أن تخرج الفاتورة مع كل طلب تلقائياً، وأن تُحفظ في نظامه. نبني ذلك مع مراعاة متطلبات زاتكا، ونراجع معك ما ينطبق على منشأتك.',
        ],
      },
      {
        title: 'متى يتجاوز المتجر منصته؟',
        text: [
          'منصات مثل سلة وزد تكفي أغلب المتاجر لفترة طويلة، والانتقال عنها قرار مكلف لا يُتخذ بسبب التصميم وحده. علامات تجاوز المنصة أكثر تحديداً: أسعار مختلفة لعملاء الجملة والأفراد لا يمكن ضبطها، أو عدة مستودعات وفروع يجب أن يرى المتجر مخزونها، أو منتجات تُبنى حسب الطلب، أو خطوات دفع وشحن لا تسمح بها إعدادات المنصة.',
          'حين تظهر هذه العلامات، يكون الخيار الأول عادةً تطوير المتجر الحالي وربطه بنظام خارجي يحمل المنطق الذي لا تحمله المنصة. والمتجر المخصص على Next.js يأتي حين يصبح هذا الالتفاف أكثر تكلفة من البناء نفسه. في جلسة التخطيط نراجع متجرك ونكتب في العرض أي الخيارين نوصي به، ولماذا.',
        ],
      },
      {
        title: 'تحديثات الطلبات على واتساب: لماذا الواجهة الرسمية؟',
        text: [
          'رسائل تأكيد الطلب والشحن والتسليم على واتساب تقلل أسئلة العملاء «أين طلبي؟». لكن طريقة الإرسال مهمة. الأدوات غير الرسمية التي تشغّل رقماً عادياً من برنامج على الحاسب تخالف شروط واتساب، وقد ينتهي الأمر بحظر الرقم الذي يعرفه عملاؤك، ومعه سجل المحادثات.',
          'واجهة واتساب بزنس الرسمية (WhatsApp Business API) هي الطريقة التي تعتمدها Meta للرسائل الآلية. الرسائل التي يبدأها المتجر تُرسل بقوالب توافق عليها Meta مسبقاً، وتصل لعملاء وافقوا على استقبالها، والردود تصل إلى فريقك في لوحة واحدة. نربط هذه الواجهة بالمتجر والنظام ضمن خدمة الأتمتة لدينا، عبر مزودين مثل Meta Cloud API.',
        ],
      },
      {
        title: 'هل تظهر منتجات متجري في بحث Google؟',
        text: [
          'ظهور منتجات المتجر في بحث Google يعتمد على أشياء يمكن ضبطها: صفحة لكل منتج بعنوان ووصف مكتوبين بالكلمات التي يبحث بها عميلك فعلاً، وروابط ثابتة لا تتغير مع كل تعديل، وصفحات تُحمَّل بسرعة على الجوال، وبيانات منظمة تفهم منها محركات البحث السعر والتوفر. لا أحد يستطيع أن يضمن ترتيباً محدداً في نتائج البحث، لكن هذه الأساسيات شرط للظهور.',
          'المتاجر العربية تخسر كثيراً من الظهور بسبب أوصاف مترجمة حرفياً أو مكررة من المورد، فلا تطابق طريقة بحث العميل السعودي. وعند الانتقال من منصة إلى أخرى، نحافظ على روابط المنتجات أو نحوّلها إلى الروابط الجديدة حتى لا يضيع ما بناه المتجر في البحث. تحسين محركات البحث جزء من خدمة المواقع لدينا.',
        ],
      },
      {
        title: 'صور المنتجات ومحتواها: ما الذي يجعلها تبيع؟',
        text: [
          'صورة المنتج في المتجر الإلكتروني تقوم مقام لمس المنتج في المحل. الصور التي تبيع متسقة في الإضاءة والخلفية بين كل المنتجات، وتُظهر المنتج من أكثر من زاوية، مع لقطة قريبة للخامة أو التفاصيل ولقطة توضح الحجم. والاتساق يجعل المتجر يبدو منظماً، ويجعل الصور نفسها صالحة للإعلانات دون إعادة تصوير.',
          'الوصف يكمل الصورة: مقاسات واضحة، ومادة الصنع، وطريقة الاستخدام، ومدة التوصيل، بلغة عربية يكتبها من يفهم عميلك، لا ترجمة حرفية. ويجب أن تكون الصور بحجم مناسب حتى لا تبطئ الصفحة. نصوّر المنتجات في استوديو داخلي بفريقنا، وتُستخدم الصور نفسها في المتجر وحملات خدمة التسويق لدينا.',
        ],
      },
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
      {
        q: 'هل تربطون الدفع بمدى وApple Pay وتابي وتمارا؟',
        a: 'نعم، نربط المتجر ببوابات الدفع التي يستخدمها عملاؤك، ومنها مدى وApple Pay وSTC Pay وتابي وتمارا. تفعيل كل وسيلة يتطلب حساباً للمتجر لدى مزودها، ونساعدك في ربطها بالمتجر والنظام.',
      },
      {
        q: 'هل يرسل المتجر تحديثات الطلب للعملاء على واتساب تلقائياً؟',
        a: 'نعم، عبر واجهة واتساب بزنس الرسمية لا الأدوات غير الرسمية التي قد تعرّض الرقم للحظر. تصل العميل رسائل التأكيد والشحن والتسليم، وتصل ردوده إلى فريقك في لوحة واحدة.',
      },
      {
        q: 'هل نستطيع تعديل المنتجات والأسعار بأنفسنا؟',
        a: 'نعم. في سلة وزد تعدّل المنتجات والأسعار من لوحة المنصة كما اعتدت، والربط ينقل التغيير إلى النظام. وفي المتجر المخصص تديره من لوحة تحكم، أو نتولى التعديلات عنك إن أردت.',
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
  guide: {
    h2: { text: 'A store owner’s guide before connecting the store', acc: 'before connecting the store' },
    lead: 'Questions Salla and Zid store owners look up once copying orders by hand becomes a burden on the team, with our answers in plain terms.',
    items: [
      {
        title: 'How does a Salla or Zid store connect to stock, accounting and shipping?',
        text: [
          'A Salla or Zid store connects to stock, accounting and shipping through the APIs the platform provides. When a new order arrives, it moves on its own into the stock system, where the item is deducted, into accounting, where the invoice is recorded, and to the courier, where the waybill is created. When stock changes in the warehouse, the product’s quantity updates in the store, so an out-of-stock item is not sold.',
          'Before connecting anything, we agree with you on the source of truth for each piece of information: where prices are edited, where stock is counted and which system owns customer data. That decision matters more than the tool, because an integration that writes the same data from two places ends in figures that never match. We build the connection as part of our automation service, and tie it to an ERP where stock and accounting live there.',
        ],
      },
      {
        title: 'ZATCA invoices for store orders: what should happen with each order?',
        text: [
          'In the second phase of e-invoicing, the integration phase, an invoice is issued from a system connected to ZATCA’s Fatoora platform, not from a template filled in by hand. Businesses are brought into this phase in waves, on the dates ZATCA announces for each group of taxpayers, so any project starts by finding out when your business is due.',
          'Most online store orders are from individuals, so they get simplified tax invoices that are reported to ZATCA after they are issued, while invoices to businesses need clearance from the platform before they are shared with the buyer. What matters to a store owner is that the invoice goes out with every order automatically and is kept in their system. We build that with ZATCA requirements in mind and review with you which requirements apply to your business.',
        ],
      },
      {
        title: 'When does a store outgrow its platform?',
        text: [
          'Platforms such as Salla and Zid serve most stores well for a long time, and leaving one is a costly decision that should not be made over design alone. The signs of outgrowing a platform are more specific: separate wholesale and retail prices that cannot be set up, several warehouses or branches whose stock the store must see, made-to-order products, or payment and delivery steps the platform’s settings do not allow.',
          'When those signs appear, the first option is usually to improve the current store and connect it to an outside system that carries the logic the platform cannot. A custom Next.js store makes sense when working around the platform costs more than building one. In the planning session we review your store, and the proposal states which option we recommend and why.',
        ],
      },
      {
        title: 'WhatsApp order updates: why the official API?',
        text: [
          'Order, shipping and delivery messages on WhatsApp cut down on “where is my order?” questions. How they are sent matters, though. Unofficial tools that run an ordinary number from software on a computer break WhatsApp’s terms, and can end with the number your customers know being banned, along with its chat history.',
          'The official WhatsApp Business API is the route Meta supports for automated messages. Messages the store starts are sent using templates Meta approves in advance, to customers who have agreed to receive them, and replies reach your team in one inbox. We connect the API to the store and your system as part of our automation service, through providers such as Meta Cloud API.',
        ],
      },
      {
        title: 'Will my store’s products show up in Google search?',
        text: [
          'Whether a store’s products show up in Google search depends on things that can be put right: a page for each product with a title and description written in the words your customer actually searches with, fixed URLs that do not change with every edit, pages that load quickly on mobile, and structured data that tells search engines the price and availability. No one can guarantee a particular ranking, but these basics are a condition for appearing at all.',
          'Arabic stores lose much of their visibility to descriptions translated word for word or copied from the supplier, which do not match how Saudi customers search. When a store moves platform, we keep product URLs or redirect them to the new ones so the search visibility the store has built is not lost. Search engine optimisation is part of our web service.',
        ],
      },
      {
        title: 'Product photos and content: what makes them sell?',
        text: [
          'A product photo in an online store stands in for picking the product up in a shop. Photos that sell are consistent in lighting and background across every product, show the item from more than one angle, and include a close-up of the material or detail and a shot that shows its size. Consistency makes the store look organised, and lets the same images serve the ads without a reshoot.',
          'The description completes the photo: clear sizes, material, how to use it and delivery time, in Arabic written by someone who understands your customer, not a literal translation. Images also need to be sized so they do not slow the page down. We photograph products in our in-house studio with our own team, and the same images are used in the store and in campaigns run by our marketing service.',
        ],
      },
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
      {
        q: 'Do you connect mada, Apple Pay, Tabby and Tamara?',
        a: 'Yes. We connect the store to the payment methods your customers use, including mada, Apple Pay, STC Pay, Tabby and Tamara. Each method needs the store to hold an account with its provider, and we help connect it to the store and your system.',
      },
      {
        q: 'Can the store send order updates to customers on WhatsApp automatically?',
        a: 'Yes, through the official WhatsApp Business API rather than unofficial tools that can get the number banned. Customers receive confirmation, shipping and delivery messages, and their replies reach your team in one inbox.',
      },
      {
        q: 'Can we edit products and prices ourselves?',
        a: 'Yes. On Salla and Zid you edit products and prices in the platform dashboard as you do today, and the integration carries the change into your system. On a custom store you manage them from a control panel, or we handle the edits for you if you prefer.',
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
  guide: {
    h2: { text: 'دليل تحديث الأنظمة للإدارة ولجان القرار', acc: 'لجان القرار' },
    lead: 'أسئلة تطرحها الإدارة التقنية والمالية والمشتريات قبل اعتماد مشروع تحديث أنظمة، وإجاباتنا عنها بلغة تصلح لعرضها على اللجنة.',
    items: [
      {
        title: 'كيف تُحدَّث الأنظمة القديمة على مراحل دون إيقاف العمل؟',
        text: [
          'تحديث الأنظمة القديمة على مراحل يبدأ بخريطة لما هو موجود: كل نظام، ومن يستخدمه، وما البيانات التي تدخله وتخرج منه، ومن يعرف تفاصيله. بعد الخريطة يُصنَّف كل نظام في واحدة من ثلاث خانات: يبقى كما هو، أو يُربط بالأنظمة الأخرى، أو يُستبدل. هذا التصنيف يمنع استبدال نظام يعمل جيداً لمجرد أنه قديم.',
          'ترتيب المراحل يتبع المخاطر والأثر معاً. يبدأ المشروع عادةً بما يعطّل التقارير والقرار أكثر، أو بالنظام الذي يعرفه شخص واحد فقط، لأن غيابه خطر قائم. كل مرحلة لها نطاق محدد ومعيار قبول واضح، ولا تبدأ المرحلة التالية قبل أن يعتمد القسم المعني نتائج السابقة. بهذا يبقى العمل مستمراً، وترى الإدارة نتيجة كل مرحلة قبل أن تموّل التي تليها.',
        ],
      },
      {
        title: 'ما الذي تحتاجه لجان المشتريات والإدارة التقنية في العرض؟',
        text: [
          'عرض مشروع تحديث الأنظمة يُقرأ عادةً من ثلاث جهات بأسئلة مختلفة. الإدارة التقنية تبحث عن النطاق الفني: الأنظمة المشمولة، وطريقة الربط، والبنية المقترحة، وما يبقى خارج النطاق. الإدارة المالية تبحث عن تكلفة كل مرحلة وما يُدفع مقابلها. والمشتريات تبحث عن التسليمات المحددة ومعايير قبولها، حتى تقارن العروض ببعضها على أساس واحد.',
          'إلى جانب ذلك تحتاج اللجنة قائمة بالمخاطر المعروفة وطريقة التعامل مع كل منها، مثل جودة البيانات القديمة أو اعتماد نظام على مورد سابق، ووصفاً لمستوى الدعم بعد التشغيل. نكتب العرض المكتوب لدينا بهذه الأقسام، ونرسله خلال ٥ أيام عمل من جلسة التخطيط، ونحضر اجتماعات اللجنة التي يحتاجها القرار.',
        ],
      },
      {
        title: 'كيف يتم ترحيل البيانات والتشغيل المتوازي؟',
        text: [
          'ترحيل البيانات من نظام قديم إلى نظام ERP جديد يمر بثلاث خطوات: استخراج البيانات وفهم بنيتها، ثم تنظيفها وتوحيدها مثل الأصناف المكررة والحسابات المغلقة والسجلات الناقصة، ثم نقلها على دفعات تجريبية يراجعها فريق كل قسم. الأرصدة الافتتاحية تحديداً تُطابق مع الإدارة المالية قبل الاعتماد، لأن أي فرق فيها يظهر في كل تقرير لاحق.',
          'التشغيل المتوازي يعني أن يعمل النظام الجديد بجانب القديم لفترة في المراحل الحساسة، مثل إقفال الحسابات أو الرواتب، وتُقارن النتائج بين النظامين. حين تتطابق ويعتمدها القسم، يُوقف النظام القديم لذلك القسم. يحتاج ذلك جهداً إضافياً من الفريق لفترة قصيرة، لكنه يمنع اكتشاف خطأ في البيانات بعد إيقاف النظام الذي كان يمكن الرجوع إليه.',
        ],
      },
      {
        title: 'الحوكمة والصلاحيات: من يرى ماذا في النظام الجديد؟',
        text: [
          'الحوكمة في نظام ERP تبدأ بمصفوفة صلاحيات واضحة: كل دور وظيفي يرى ما يحتاجه لعمله فقط، ويعدّل ما هو مسؤول عنه فقط. ويُراعى فصل المهام في العمليات المالية، فلا ينشئ الشخص نفسه أمر الشراء ويعتمده ويصرف قيمته. ويُفعَّل سجل التغييرات حتى يُعرف من عدّل أي سجل ومتى.',
          'هذه القرارات تمس متطلبات نظام حماية البيانات الشخصية وضوابط الهيئة الوطنية للأمن السيبراني، لذلك نحددها مع فريق تقنية المعلومات والمالية في المنشأة قبل التشغيل، لا بعده. ونوثق الصلاحيات والإعدادات في أدلة مكتوبة تبقى لديكم، حتى يستطيع فريقكم مراجعتها وتعديلها مع تغير الهيكل الوظيفي.',
        ],
      },
      {
        title: 'كيف تصل التقارير التنفيذية دون تجميع يدوي؟',
        text: [
          'التقرير التنفيذي الذي يُجمع يدوياً من عدة ملفات يتأخر أياماً، ويحمل أخطاء النسخ واللصق، ويختلف أحياناً عن تقرير قسم آخر للفترة نفسها. الحل ليس أداة تقارير جديدة فوق البيانات المتفرقة، بل أن تُسجَّل البيانات مرة واحدة في نظام ERP أو تُربط الأنظمة ببعض، ثم يُبنى التقرير مباشرة من هذا المصدر.',
          'قبل بناء التقارير نتفق مع الإدارة على تعريف كل مؤشر: ما الذي يُحسب في الإيراد، ومتى يُعد الطلب مكتملاً، وأي فترة تُقارن بأي فترة. اتفاق التعريفات يمنع أن تصل اللجنة رقمان مختلفان للسؤال نفسه. نبني الربط بين الأقسام والتقارير ضمن خدمة الأتمتة لدينا، على البيانات التي ينتجها النظام نفسه.',
        ],
      },
      {
        title: 'ما مستويات الدعم بعد تشغيل النظام؟',
        text: [
          'الدعم بعد تشغيل نظام ERP في لُبّ يقدمه الفريق نفسه الذي بنى النظام، بثلاثة مستويات شهرية: أساسي بـ٨ ساعات شهرياً، وقياسي بـ٢٠ ساعة شهرياً، وأولوية دون حد للساعات مع استجابة خلال ٤ ساعات. المنشأة التي تعتمد عملياتها اليومية على النظام تختار عادةً مستوى يناسب عدد المستخدمين وحجم التغييرات المتوقعة.',
          'تحتاج اللجنة أن ترى مستوى الدعم مكتوباً في العرض منذ البداية، لأنه جزء من تكلفة امتلاك النظام لا إضافة لاحقة. ولأن الفريق الذي يدعم النظام هو من بناه، لا تُشرح الإعدادات والقرارات من جديد لجهة دعم لا تعرف المشروع. والتطوير يستمر مع المنشأة: تقرير جديد، أو قسم ينضم، أو نظام آخر يُربط لاحقاً عبر خدمة الأتمتة لدينا.',
        ],
      },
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
      {
        q: 'ما مستويات الدعم بعد التشغيل؟',
        a: 'ثلاثة مستويات شهرية: أساسي بـ٨ ساعات شهرياً، وقياسي بـ٢٠ ساعة شهرياً، وأولوية دون حد للساعات مع استجابة خلال ٤ ساعات. نكتب المستوى المقترح في العرض حتى تراه اللجنة ضمن التكلفة من البداية.',
      },
      {
        q: 'هل يمكن أن نبدأ بمرحلة واحدة قبل اعتماد المشروع كاملاً؟',
        a: 'نعم. نقسّم المشروع إلى مراحل لكل منها نطاق وتكلفة ومعيار قبول، فيمكن اعتماد المرحلة الأولى وحدها، ورؤية نتيجتها قبل اعتماد ما بعدها.',
      },
      {
        q: 'هل تعملون مع فريق تقنية المعلومات لدينا؟',
        a: 'نعم. فريقكم شريك في الاكتشاف وتحليل الفجوات واعتماد كل مرحلة، ونسلّمه أدلة مكتوبة بالإعدادات والصلاحيات وطريقة الربط، حتى يبقى قادراً على فهم ما بُني ومراجعته.',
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
  guide: {
    h2: { text: 'A modernisation guide for management and committees', acc: 'committees' },
    lead: 'Questions IT, finance and procurement ask before approving a systems modernisation project, with answers written so they can go in front of the committee.',
    items: [
      {
        title: 'How are legacy systems modernised in phases without stopping work?',
        text: [
          'Modernising legacy systems in phases starts with a map of what exists: every system, who uses it, what data goes in and out, and who understands it in detail. Once mapped, each system falls into one of three groups: it stays as it is, it is connected to the others, or it is replaced. That sorting stops a system that works well from being replaced simply because it is old.',
          'The order of phases follows risk and impact together. A project usually starts with whatever holds back reporting and decisions most, or with the system only one person understands, because that person’s absence is a live risk. Each phase has a defined scope and a clear acceptance test, and the next phase does not start until the department concerned has signed off the last. The business keeps running, and management sees the result of each phase before funding the next.',
        ],
      },
      {
        title: 'What do procurement and IT committees need to see in a proposal?',
        text: [
          'A proposal for a systems modernisation project is usually read by three parties with different questions. IT looks for the technical scope: the systems covered, how they connect, the proposed architecture and what sits outside the scope. Finance looks for the cost of each phase and what it pays for. Procurement looks for defined deliverables and their acceptance criteria, so it can compare proposals on the same basis.',
          'Alongside that, the committee needs a list of known risks and how each is handled, such as the quality of legacy data or a system that depends on a previous vendor, and a description of the support level after go-live. Our written proposal is laid out in these sections, arrives within 5 working days of the planning session, and we attend the committee meetings the decision needs.',
        ],
      },
      {
        title: 'How do data migration and parallel running work?',
        text: [
          'Migrating data from a legacy system to a new ERP takes three steps: extracting the data and understanding its structure, cleaning and standardising it, such as duplicate items, closed accounts and incomplete records, then moving it in trial batches that each department’s team reviews. Opening balances in particular are reconciled with finance before sign-off, because any difference in them shows up in every report that follows.',
          'Parallel running means the new system works alongside the old one for a period at sensitive stages, such as month-end close or payroll, and the results from both are compared. Once they match and the department signs off, the old system is switched off for that department. It asks extra effort of the team for a short time, but it prevents a data error being found after the system you could have checked against is gone.',
        ],
      },
      {
        title: 'Governance and access: who sees what in the new system?',
        text: [
          'Governance in an ERP starts with a clear access matrix: each role sees only what it needs for its work and edits only what it is responsible for. Financial processes keep duties separate, so the same person does not raise a purchase order, approve it and release the payment. A change log is switched on so it is clear who changed which record and when.',
          'These decisions touch the Personal Data Protection Law and NCA controls, so we settle them with the organisation’s IT and finance teams before go-live, not after. We document the access rights and settings in written guides that stay with you, so your team can review and adjust them as the organisation’s structure changes.',
        ],
      },
      {
        title: 'How do executive reports arrive without manual assembly?',
        text: [
          'An executive report assembled by hand from several files arrives days late, carries copy-and-paste errors, and sometimes disagrees with another department’s report for the same period. The answer is not a new reporting tool laid over scattered data, but recording the data once in an ERP or connecting the systems to each other, then building the report straight from that source.',
          'Before building reports, we agree with management on the definition of each measure: what counts as revenue, when an order counts as complete, and which period is compared with which. Agreeing definitions stops the committee receiving two different figures for the same question. We build the links between departments and the reports as part of our automation service, on the data the system itself produces.',
        ],
      },
      {
        title: 'What support levels are there after go-live?',
        text: [
          'Support after an ERP goes live at LUBB comes from the same team that built it, at three monthly levels: Basic at 8 hours a month, Standard at 20 hours a month, and Priority with no hour cap and a response within 4 hours. An organisation whose daily operations depend on the system usually picks a level that fits its number of users and the volume of changes it expects.',
          'A committee needs to see the support level written into the proposal from the start, because it is part of the cost of owning the system, not a later extra. Because the team supporting the system is the one that built it, settings and decisions are never explained again to a support desk that does not know the project. Development continues with the organisation: a new report, a department joining, or another system connected later through our automation service.',
        ],
      },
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
      {
        q: 'What support levels do you offer after go-live?',
        a: 'Three monthly levels: Basic at 8 hours a month, Standard at 20 hours a month, and Priority with no hour cap and a response within 4 hours. We put the proposed level in the proposal so the committee sees it as part of the cost from the start.',
      },
      {
        q: 'Can we start with one phase before approving the whole project?',
        a: 'Yes. We split the project into phases, each with its own scope, cost and acceptance test, so the first phase can be approved on its own and its result seen before the next is approved.',
      },
      {
        q: 'Do you work with our in-house IT team?',
        a: 'Yes. Your team takes part in discovery, the gap analysis and the sign-off of each phase, and receives written guides on settings, access rights and integrations, so it can understand and review what was built.',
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
