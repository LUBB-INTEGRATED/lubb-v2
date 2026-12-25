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
        { id: 'wajiha', code: 'WAJIHA', title: 'واجهة', text: 'صفحة هبوط احترافية لإطلاق حملة أو اختبار منتج. التسليم خلال ٥–٧ أيام.' },
        { id: 'hawiyya', code: 'HAWIYYA', title: 'هويّة', text: 'موقع تعريفي حتى ٥ صفحات. التسليم خلال ١٠–١٤ يوماً.' },
        { id: 'manassa', code: 'MANASSA', title: 'منصّة', text: 'موقع أعمال كامل حتى ١٥ صفحة، بالخدمات ومسارات التواصل وتأهيل العملاء. التسليم خلال ٢١–٣٠ يوماً.' },
        { id: 'souq', code: 'SOUQ', title: 'سوق', text: 'متجر إلكتروني بعدد منتجات مفتوح، مربوط ببوابات الدفع والشحن. التسليم خلال ٣٥–٥٠ يوماً.' },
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
    guide: {
      h2: { text: 'ما تحتاج معرفته قبل بناء موقعك أو متجرك', acc: 'قبل بناء موقعك' },
      lead: 'إجابات مفصلة عن الأسئلة التي يطرحها أصحاب المنشآت قبل أن يختاروا من يبني موقعهم أو متجرهم.',
      items: [
        {
          title: 'سلة أو زد أم متجر مخصص: متى تحتاج كل واحد؟',
          text: [
            'منصتا سلة وزد مناسبتان للمتجر الذي يريد البدء بسرعة وبتكلفة تشغيل معروفة: الدفع والشحن ولوحة إدارة المنتجات جاهزة، والمنصة تتولى الاستضافة والتحديثات. يناسب هذا الخيار متجراً بعمليات بيع واضحة وفريقاً صغيراً لا يريد إدارة خوادم. ويمكن تحسين متجر سلة أو زد كثيراً بواجهة مصممة لعلامتك، وصفحات منتجات أوضح، وربط بالمخزون والمحاسبة.',
            'المتجر المخصص يصبح خياراً يستحق النقاش عندما تحتاج تجربة شراء لا تتيحها قوالب المنصات، مثل أسعار تختلف حسب العميل في البيع بالجملة، أو حجز مع دفع مسبق، أو ربط بنظام ERP أعمق مما تسمح به واجهات المنصة البرمجية. المتجر المخصص يعطيك تحكماً كاملاً في التصميم والسرعة والبيانات، لكنه يحتاج من يشغّله ويحدّثه باستمرار. في جلسة التخطيط نعرض لك الخيارين بحسب حالتك.',
          ],
        },
        {
          title: 'ماذا يحتاج الموقع العربي حتى يكون عربياً فعلاً؟',
          text: [
            'الموقع العربي الجيد يُبنى من اليمين إلى اليسار من الأساس، ولا يُقلب آلياً من نسخة إنجليزية. القلب الآلي يترك أخطاء يلاحظها الزائر فوراً: أسهم تشير إلى الاتجاه الخاطئ، وأرقام وتواريخ في غير موضعها، وحقول نماذج يبدأ فيها المؤشر من الجهة الخطأ، وجداول تُقرأ بالعكس. هذه التفاصيل الصغيرة تعطي العميل السعودي انطباعاً بأن الموقع لم يُصنع له.',
            'الخط العربي جزء من جودة الموقع: حجم أكبر قليلاً من الإنجليزي، ومسافة بين الأسطر تناسب الحروف العربية، وخط مصمم للشاشات يبقى واضحاً على الجوال. والمحتوى العربي يُكتب بالعربية ولا يُترجم، لأن الترجمة الحرفية تظهر في العناوين والأزرار. وتحسين محركات البحث بالعربية يعتمد على الكلمات التي يكتبها العميل فعلاً في بحثه، لا على ترجمة الكلمات الإنجليزية.',
          ],
        },
        {
          title: 'ماذا يحتاج الموقع حتى يظهر في Google وفي إجابات الذكاء الاصطناعي؟',
          text: [
            'ظهور الموقع في نتائج Google يبدأ من الأساس التقني: صفحات سريعة على الجوال، وعنوان ووصف واضحان لكل صفحة، ورابط مستقل لكل لغة مع إشارة تربط النسختين العربية والإنجليزية، وخريطة موقع تُرسل عبر Google Search Console. بعد ذلك يأتي المحتوى: صفحة مستقلة لكل خدمة تجيب عن أسئلة العميل الحقيقية، بدل صفحة واحدة تذكر كل الخدمات باختصار.',
            'محركات الإجابة بالذكاء الاصطناعي، مثل ملخصات Google وChatGPT، تقتبس فقرات قصيرة تجيب عن سؤال محدد بوضوح. لذلك تُكتب صفحات الموقع بفقرات يُفهم كل منها وحده، مع بيانات منظمة تصف المنشأة وخدماتها. لا يستطيع أحد أن يضمن ترتيباً معيناً في Google أو ظهوراً في إجابات الذكاء الاصطناعي، لكن الموقع المبني بهذه الطريقة يعطي نفسه فرصة حقيقية، وتشمل باقاتنا الشهرية تحسين محركات البحث بانتظام.',
          ],
        },
        {
          title: 'أي وسائل الدفع يحتاجها متجر يبيع في السعودية؟',
          text: [
            'المتجر الذي يبيع في السعودية يحتاج في الغالب أن يقبل بطاقات مدى، وهي البطاقة البنكية المحلية المنتشرة لدى العملاء، إلى جانب Apple Pay وبطاقات فيزا وماستركارد. وكثير من المتاجر تضيف خيارات الشراء الآن والدفع لاحقاً مثل تابي وتمارا، وخيار STC Pay. ولا يتعامل المتجر عادة مع كل وسيلة على حدة، بل عبر بوابة دفع تجمع عدة وسائل في صفحة دفع واحدة.',
            'اختيار بوابة الدفع يعتمد على نوع نشاطك، ورسوم كل عملية، ومدة تحويل المبالغ إلى حسابك، والوسائل التي تدعمها البوابة. وتطلب البوابات عادة سجلاً تجارياً وحساباً بنكياً باسم المنشأة قبل التفعيل، وهذه إجراءات تتم بين منشأتك والبوابة مباشرة. دورنا أن نربط البوابة التي تختارها بالمتجر، ونتأكد أن كل عملية دفع ناجحة تصل إلى نظام الطلبات والفوترة لديك.',
          ],
        },
        {
          title: 'كيف ترتبط طلبات الموقع بالمخزون والمحاسبة؟',
          text: [
            'ربط المتجر بالمخزون والمحاسبة يعني أن الطلب لا يُنسخ يدوياً: يصل الطلب من الموقع، فيُخصم من المخزون، وتصدر فاتورته، ويُسجَّل العميل في نظام إدارة العملاء، دون تدخل أحد. يتم هذا الربط عبر واجهات برمجية (API) بين المتجر والنظام، أو عبر أدوات أتمتة عندما تكون الأنظمة جاهزة. والنتيجة رقم مخزون واحد صحيح في المتجر والنظام، وفواتير لا تتأخر.',
            'قبل الربط نراجع ما يتيحه كل نظام: بعض الأنظمة تتيح ربطاً كاملاً، وبعضها جزئياً، وبعضها لا يتيح ربطاً. إن لم يكن لديك نظام بعد، تبني خدمة أنظمة ERP لدينا نظاماً يستقبل الطلبات مباشرة، وتتولى خدمة الأتمتة ربط ما تعمل عليه الآن. ومن المهم أن يُحدد نطاق الربط من البداية، لأن إضافته بعد بناء الموقع أصعب وأعلى تكلفة.',
          ],
        },
        {
          title: 'من يكتب محتوى الموقع ويصوّر المنتجات؟',
          text: [
            'محتوى الموقع وصوره يحددان جزءاً كبيراً من نجاحه: نص يجيب عن أسئلة العميل بلغته، وصور منتجات واضحة ومتسقة تبيّن المقاس واللون والتفاصيل. كثير من المشاريع تتأخر لأن المحتوى لم يكن جاهزاً عند انتهاء التصميم، لا لأن البناء تأخر. لذلك يُحدد في البداية من يكتب كل صفحة، ومن يصوّر المنتجات، ومتى يُسلَّم المحتوى.',
            'لديك خياران: أن يجهز فريقك المحتوى والصور ونحن نضعها في الموقع، أو أن تتولاها خدمة التسويق والمحتوى واستوديو التصوير لدينا ضمن المشروع نفسه. نحدد معك في جلسة التخطيط من يتولى كل جزء، ويظهر ذلك في العرض المكتوب، حتى لا يصل المحتوى في فاتورة منفصلة لم تتوقعها.',
          ],
        },
      ],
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
        { q: 'هل يكون الموقع بالعربية والإنجليزية؟', a: 'إن احتجت ذلك. نبني الموقع بالعربية أولاً، ونضيف النسخة الإنجليزية برابط مستقل لكل لغة، حتى تظهر كل نسخة في البحث بلغتها. ونقرر معك في الجلسة إن كان الموقع بالعربية فقط أو باللغتين.' },
        { q: 'هل يشمل المشروع النطاق والاستضافة؟', a: 'الاستضافة والنطاق مشمولان في باقة STARTER الشهرية، وتجديد النطاق سنوياً والاستضافة المستقلة متاحان كإضافات. نوضح في العرض المكتوب ما يشمله مشروعك منها.' },
        { q: 'هل تضمنون ظهور الموقع في الصفحة الأولى من Google؟', a: 'لا. لا يستطيع أحد أن يضمن ترتيباً محدداً في Google. ما نفعله أن نبني الموقع على أساس تقني سليم ومحتوى يجيب عن أسئلة عملائك، ونتابع تحسين محركات البحث في الباقات الشهرية.' },
        { q: 'هل تعملون مع منشآت خارج الرياض؟', a: 'نعم. مقرنا في الرياض ونخدم المنشآت في كل مناطق المملكة، وجلسة التخطيط تُعقد عن بُعد، فلا يلزم أن تكون في الرياض لنبدأ.' },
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
        { id: 'wajiha', code: 'WAJIHA', title: 'Wajiha (front)', text: 'A professional landing page to launch a campaign or test a product. Delivered in 5–7 days.' },
        { id: 'hawiyya', code: 'HAWIYYA', title: 'Hawiyya (identity)', text: 'A company website of up to 5 pages. Delivered in 10–14 days.' },
        { id: 'manassa', code: 'MANASSA', title: 'Manassa (platform)', text: 'A full business website of up to 15 pages, with services, contact paths and lead qualification. Delivered in 21–30 days.' },
        { id: 'souq', code: 'SOUQ', title: 'Souq (market)', text: 'An online store with no product limit, connected to payment gateways and shipping. Delivered in 35–50 days.' },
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
    guide: {
      h2: { text: 'What to know before you build a website or store', acc: 'before you build' },
      lead: 'Detailed answers to the questions business owners ask before they choose who builds their website or store.',
      items: [
        {
          title: 'Salla or Zid, or a custom store: when do you need each?',
          text: [
            'Salla and Zid suit a store that wants to start quickly with a known running cost: payments, shipping and product management come ready, and the platform handles hosting and updates. That option fits a store with a clear sales process and a small team that does not want to manage servers. A Salla or Zid store can also be improved a great deal with a storefront designed for your brand, clearer product pages and a link to stock and accounting.',
            'A custom store becomes worth discussing when you need a buying experience the platform templates do not allow, such as customer-specific prices for wholesale, booking with upfront payment, or a deeper ERP link than the platform’s APIs permit. A custom store gives you full control over design, speed and data, but it needs someone to run and update it. In the planning session we lay out both options for your case.',
          ],
        },
        {
          title: 'What does an Arabic website need to be properly Arabic?',
          text: [
            'A good Arabic website is built right-to-left from the start, not flipped automatically from an English version. Automatic flipping leaves mistakes a visitor notices at once: arrows pointing the wrong way, numbers and dates out of place, form fields where the cursor starts on the wrong side, and tables that read backwards. Those small details tell a Saudi customer that the site was not made for them.',
            'Arabic typography is part of a site’s quality: a slightly larger size than English, line spacing that suits Arabic letterforms, and a screen font that stays clear on a phone. Arabic content is written in Arabic, not translated, because literal translation shows in headings and buttons. Arabic SEO depends on the words customers actually type into search, not on translations of English keywords.',
          ],
        },
        {
          title: 'What does a site need to show up on Google and in AI answers?',
          text: [
            'Showing up in Google results starts with the technical base: pages that load fast on mobile, a clear title and description for each page, a separate URL for each language with tags linking the Arabic and English versions, and a sitemap submitted through Google Search Console. Then comes content: a page for each service that answers real customer questions, rather than one page that mentions every service in a line.',
            'AI answer engines, such as Google’s AI Overviews and ChatGPT, quote short passages that answer a specific question clearly. So website pages are written in paragraphs that each make sense alone, with structured data describing the company and its services. Nobody can guarantee a given Google ranking or a place in AI answers, but a site built this way gives itself a real chance, and our monthly plans include regular SEO work.',
          ],
        },
        {
          title: 'Which payment methods does a store selling in Saudi Arabia need?',
          text: [
            'A store selling in Saudi Arabia usually needs to accept Mada, the local debit card network most customers carry, alongside Apple Pay, Visa and Mastercard. Many stores add buy-now-pay-later options such as Tabby and Tamara, and STC Pay. A store does not normally deal with each method separately; it uses one payment gateway that brings several methods into a single checkout.',
            'Choosing a payment gateway depends on your type of business, the fee per transaction, how quickly funds reach your account and which methods the gateway supports. Gateways usually ask for a commercial registration and a bank account in the company’s name before activation, and that process runs directly between your company and the gateway. Our part is to connect the gateway you choose to the store and make sure every successful payment reaches your order and invoicing system.',
          ],
        },
        {
          title: 'How do website orders connect to stock and accounting?',
          text: [
            'Connecting a store to stock and accounting means an order is never copied by hand: the order arrives on the site, stock is deducted, the invoice is issued and the customer is recorded in the CRM, with nobody stepping in. The link runs over APIs between the store and the system, or through automation tools when the systems already exist. The result is one correct stock figure in the store and the system, and invoices that are not late.',
            'Before connecting anything we check what each system allows: some allow a full integration, some a partial one, and some none at all. If you do not have a system yet, our ERP service builds one that receives orders directly, and our automation service connects what you use today. The scope of the integration should be set at the start, because adding it after the site is built is harder and costs more.',
          ],
        },
        {
          title: 'Who writes the website content and photographs the products?',
          text: [
            'Website content and photography decide much of a site’s success: copy that answers customer questions in their language, and clear, consistent product photos that show size, colour and detail. Many projects are delayed because the content was not ready when the design was finished, not because the build ran late. So it pays to settle at the start who writes each page, who shoots the products and when the content is delivered.',
            'You have two options: your team prepares the content and photos and we place them on the site, or our marketing and content service and our photo studio handle them within the same project. We agree with you in the planning session who takes on each part, and it is written into the proposal, so content does not arrive later on an invoice you did not expect.',
          ],
        },
      ],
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
        { q: 'Can the site be in Arabic and English?', a: 'If you need it. We build the site Arabic-first and add the English version with a separate URL for each language, so each version appears in search in its own language. We decide with you in the session whether the site is Arabic only or in both languages.' },
        { q: 'Are the domain and hosting included?', a: 'Hosting and domain are included in the STARTER monthly plan, and annual domain renewal and dedicated hosting are available as add-ons. The written proposal states which of these your project includes.' },
        { q: 'Do you guarantee a first-page Google ranking?', a: 'No. Nobody can guarantee a specific position on Google. What we do is build the site on a sound technical base with content that answers your customers’ questions, and keep working on SEO in the monthly plans.' },
        { q: 'Do you work with companies outside Riyadh?', a: 'Yes. We are based in Riyadh and serve companies across Saudi Arabia, and the planning session is held remotely, so you do not need to be in Riyadh to start.' },
      ],
    },
    related: ['erp', 'automation', 'brand'],
    close: {
      h2: { text: 'What is holding your website back?', acc: 'your website' },
      text: 'Tell us on WhatsApp what is not working on your current site or store, and what you need from it. We reply within 4 business hours to set up a planning session.',
    },
  },
};
