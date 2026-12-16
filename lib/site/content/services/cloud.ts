// Service page: IT infrastructure and cloud (/services/it-cloud). Source: IA v2 §4.8.
// Proof or silence: no partner badges (Microsoft / AWS / Cisco), no certifications, no prices. NCA / PDPL: "with the requirements in mind".
import type { Lang, ServicePage } from '@/lib/site/types';

export const cloud: Record<Lang, ServicePage> = {
  ar: {
    id: 'cloud',
    slug: 'it-cloud',
    meta: {
      title: 'البنية التحتية والحلول السحابية للشركات | لُبّ المتكاملة',
      description:
        'الشبكة تنقطع والخادم يتوقف ولا تعرف من المسؤول؟ في الرياض نصمم شبكات الشركات وغرف الخوادم والاستضافة وAzure وAWS وGoogle Cloud وكاميرات المراقبة، بفريق واحد.',
    },
    name: 'البنية السحابية',
    hero: {
      h1: { text: 'شبكات وخوادم وسحابة يديرها فريق واحد', acc: 'فريق واحد' },
      lead: 'الإنترنت ينقطع في المكتب، والخادم يتوقف في أسوأ توقيت، وكل مزود يحيلك إلى الآخر. نصمم شبكة مكتبك، ونجهز غرفة الخوادم، ونعدّ بيئتك السحابية والاستضافة وكاميرات المراقبة، بفريق واحد يعرف أنظمتك من الموقع الإلكتروني إلى الخادم.',
      secondary: { label: 'ما نبنيه', href: '#offer' },
    },
    pain: {
      h2: { text: 'بنية متفرقة تجعل كل عطل أزمة', acc: 'كل عطل' },
      text: 'شبكة ركّبها مقاول، واستضافة عند مزود آخر، وكاميرات من جهة ثالثة، وكلمات المرور عند موظف غادر. لا أحد يملك الصورة كاملة، وعندما يتوقف شيء تبدأ المكالمات بين الجهات ويتوقف عملك معها. نصمم البنية كطبقة واحدة، موثقة ومعروفة لفريق واحد.',
    },
    offer: {
      h2: { text: 'خمس طبقات من البنية التحتية', acc: 'خمس طبقات' },
      items: [
        { title: 'الشبكات', text: 'تصميم شبكات المكاتب والشركات وتركيبها وإدارتها، مع الحماية الشبكية.' },
        { title: 'مراكز البيانات وغرف الخوادم', text: 'تجهيز غرف الخوادم والخزائن والتبريد والطاقة الاحتياطية.' },
        { title: 'الاستضافة', text: 'من الخوادم الافتراضية إلى المخصصة، مع النطاقات وشهادات SSL والنسخ الاحتياطي.' },
        { title: 'الخدمات السحابية', text: 'إعداد Azure وAWS وGoogle Cloud وإدارتها شهرياً، والترحيل إليها من أنظمتك الحالية.' },
        { title: 'المراقبة الذكية', text: 'تصميم أنظمة الكاميرات للمنشآت وتركيبها وربطها بأنظمة التحكم في الدخول.' },
      ],
    },
    groups: {
      h2: { text: 'ما نقدمه في كل طبقة', acc: 'كل طبقة' },
      items: [
        {
          title: 'الشبكات',
          items: ['تصميم وتخطيط شبكات الشركات والمكاتب', 'تركيب وإدارة شبكات LAN وWAN', 'شبكات واي فاي للمنشآت', 'توريد وتركيب معدات Cisco وAruba وMikroTik', 'جدران الحماية وVPN وSD-WAN', 'مراقبة الشبكة وأدائها'],
        },
        {
          title: 'مراكز البيانات',
          items: ['تصميم وبناء مراكز بيانات داخلية', 'غرف الخوادم والخزائن (Racks)', 'التبريد وإدارة الطاقة وأنظمة UPS', 'الأمن المادي والمراقبة', 'استشارات التصميم وفق مستويات Tier'],
        },
        {
          title: 'الاستضافة',
          items: ['استضافة مشتركة', 'خوادم افتراضية (VPS)', 'خوادم مخصصة', 'استضافة سحابية مرنة', 'استضافة في مراكز بيانات إقليمية مع مراعاة متطلبات حماية البيانات', 'نطاقات سنوية وشهادات SSL', 'نسخ احتياطي مجدول'],
        },
        {
          title: 'الخدمات السحابية',
          items: ['إعداد بنية Microsoft Azure', 'إعداد بنية Amazon Web Services', 'إعداد Google Cloud Platform', 'إدارة شهرية: مراقبة ونسخ احتياطي وضبط للتكلفة', 'استشارات الترحيل إلى السحابة', 'البنية الهجينة', 'خطط التعافي من الكوارث', 'مراجعة الفواتير السحابية لخفض التكلفة (FinOps)'],
        },
        {
          title: 'المراقبة الذكية',
          items: ['تصميم أنظمة الكاميرات للمنشآت', 'كاميرات IP وHD وكاميرات بتحليلات ذكية', 'أنظمة التسجيل والتخزين NVR وDVR', 'تحليلات مثل عدّ الأشخاص ورصد الحوادث', 'الربط بأنظمة التحكم في الدخول', 'المشاهدة عن بُعد من الجوال', 'تصميم مع مراعاة ضوابط الهيئة الوطنية للأمن السيبراني'],
        },
      ],
    },
    guide: {
      h2: { text: 'ما تحتاج معرفته عن بنيتك التحتية', acc: 'بنيتك التحتية' },
      lead: 'إجابات مفصلة عن الأسئلة التي تطرحها المنشآت قبل أن تعيد ترتيب شبكتها وخوادمها وسحابتها.',
      items: [
        {
          title: 'ما العلامات التي تقول إن شبكتك أو خوادمك خطر على عملك؟',
          text: [
            'أوضح علامة على خطر البنية التحتية أن لا أحد في المنشأة يستطيع أن يجيب بسرعة: أين الخادم، ومتى أُخذت آخر نسخة احتياطية، ومن يملك كلمة مرور جدار الحماية. ومن العلامات أيضاً انقطاعات متكررة للإنترنت في المكتب بلا سبب معروف، وخادم قديم بلا تحديثات، وأجهزة شبكة ما زالت تعمل بكلمة المرور الافتراضية التي جاءت بها من المصنع.',
            'علامات أخرى: شبكة واي فاي واحدة يتصل بها الموظفون والزوار والكاميرات معاً، وبرامج على الخادم لم تُحدّث منذ تركيبها، وغياب أي توثيق لما رُكّب ومن ركّبه. كل واحدة من هذه قد لا تسبب مشكلة اليوم، لكنها تجعل أي عطل أو اختراق أصعب في الاكتشاف وأطول في الإصلاح. لهذا تبدأ خدمتنا بمراجعة بيئتك الحالية قبل اقتراح أي معدات جديدة.',
          ],
        },
        {
          title: 'السحابة أم الخادم في المكتب: ما الأنسب لمنشأة صغيرة أو متوسطة؟',
          text: [
            'الخادم داخل المكتب يناسب الأنظمة التي تحتاج سرعة عالية داخل الشبكة المحلية، مثل تسجيلات الكاميرات وملفات التصميم الكبيرة، أو البيانات التي تفضل المنشأة إبقاءها في مقرها. لكنه يحتاج غرفة مناسبة وتبريداً وطاقة احتياطية، ومن يتابع تحديثاته ونسخه الاحتياطية، وتُدفع تكلفته الأكبر مقدماً عند شراء الأجهزة.',
            'السحابة، مثل Azure وAWS وGoogle Cloud، تناسب الأنظمة التي يصل إليها فريق موزع أو عملاء من خارج المكتب، مثل نظام ERP والموقع والبريد. تُدفع تكلفتها شهرياً حسب الاستخدام، وتتوسع دون شراء أجهزة، لكنها تحتاج ضبطاً مستمراً للتكلفة حتى لا تتضخم الفاتورة. وكثير من المنشآت تصل إلى بنية هجينة تجمع الاثنين. ونختار معك موقع البيانات حسب طبيعتها، مع مراعاة متطلبات نظام حماية البيانات الشخصية.',
          ],
        },
        {
          title: 'كيف تعرف أن النسخ الاحتياطي يعمل فعلاً؟',
          text: [
            'النسخة الاحتياطية التي لم تُجرَّب استعادتها لا يُعرف إن كانت تعمل. القاعدة المعروفة في القطاع هي ٣-٢-١: ثلاث نسخ من البيانات، على نوعين مختلفين من التخزين، وواحدة منها خارج المكتب. ومن المهم أن تكون نسخة واحدة على الأقل غير قابلة للتعديل أو الحذف، لأن برامج الفدية تبحث عن النسخ الاحتياطية المتصلة بالشبكة وتشفّرها كذلك.',
            'الخطوة التي تهملها منشآت كثيرة هي اختبار الاستعادة: استرجاع ملف أو قاعدة بيانات من النسخة في موعد دوري، وقياس الوقت الذي يستغرقه ذلك. هذا الوقت هو ما سيتوقف فيه عملك عند الحاجة الحقيقية. ضمن خدماتنا نجهز نسخاً احتياطية مجدولة في الاستضافة والسحابة، وخطط التعافي من الكوارث التي تحدد ما يُستعاد أولاً.',
          ],
        },
        {
          title: 'ماذا يحدث لكلمات المرور والصلاحيات عندما يغادر موظف؟',
          text: [
            'في كثير من المنشآت تبقى كلمات مرور جدار الحماية والخادم ولوحة الاستضافة والنطاق عند موظف واحد أو مقاول سابق. وعندما يغادر تكتشف المنشأة أنها لا تستطيع الدخول إلى أنظمتها، أو أن حسابه ما زال مفعّلاً بعد رحيله. الحل أن تكون الحسابات الإدارية باسم المنشأة وبريدها لا باسم شخص، وأن تُحفظ في مدير كلمات مرور مشترك بصلاحيات واضحة.',
            'ويحتاج كل موظف مغادر قائمة إغلاق: إيقاف حسابه في البريد والأنظمة، وتغيير كلمات المرور المشتركة التي كان يعرفها، واسترجاع أجهزته، وإلغاء وصوله عبر VPN. ومع تفعيل التحقق بخطوتين على الحسابات المهمة تقل قيمة كلمة المرور إن تسربت. وعندما نسلّم البنية، نسلّمها موثقة، فتعرف أين تعمل كل خدمة.',
          ],
        },
        {
          title: 'لماذا فريق واحد للشبكة والأنظمة والموقع؟',
          text: [
            'عندما يركّب مقاول الشبكة، وتدير جهة ثانية الاستضافة، وتبني جهة ثالثة النظام، يقف كل طرف عند حدوده. يتوقف نظام ERP فيقول مزود الاستضافة إن الخادم يعمل، ويقول مقاول الشبكة إن الاتصال سليم، وتبقى المشكلة بين الأطراف. الفريق الواحد يرى المسار كاملاً، من جهاز الموظف إلى الشبكة إلى الخادم إلى التطبيق، فيعرف أين يبحث.',
            'في لُبّ يبني الفريق نفسه الموقع ونظام ERP والأتمتة ويشغّلها، ويصمم الشبكة ويعدّ الاستضافة والسحابة التي تعمل عليها. هذا يعني توثيقاً واحداً، وجهة واحدة تسألها عند العطل، وقرارات بنية تُتخذ مع معرفة الأنظمة التي ستعمل عليها. ويمكنك مع ذلك أن تطلب طبقة واحدة فقط، مثل الشبكة أو الكاميرات.',
          ],
        },
        {
          title: 'ماذا تحدد قبل تركيب كاميرات المراقبة؟',
          text: [
            'تصميم نظام كاميرات المراقبة يبدأ من الغرض قبل عدد الكاميرات: حماية المداخل والمستودع، أو متابعة نقاط البيع، أو عدّ الزوار في المعرض. الغرض يحدد مكان كل كاميرا ودقتها، وهل تحتاج رؤية ليلية أو تحليلات ذكية. ويُحدد معه أين تُحفظ التسجيلات، وكم يوماً تبقى، ومن يحق له مشاهدتها مباشرة أو من الجوال.',
            'كاميرات المراقبة تجمع صوراً لأشخاص، فتخضع لاعتبارات الخصوصية: لا كاميرات في الأماكن الخاصة، وإشعار واضح بوجود التصوير، وصلاحيات مشاهدة محدودة، وحفظ التسجيلات مدة تتوافق مع الأنظمة التي تنطبق على نشاطك. ومن المفيد أن تعمل الكاميرات على شبكة منفصلة عن أجهزة الموظفين. ونصمم أنظمة المراقبة مع مراعاة ضوابط الهيئة الوطنية للأمن السيبراني ونظام حماية البيانات الشخصية، ونربطها بأنظمة التحكم في الدخول عند الحاجة.',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'أسئلة عن البنية التحتية والسحابة', acc: 'البنية التحتية' },
      items: [
        { q: 'هل أنتم شركاء معتمدون لدى Microsoft أو AWS أو Cisco؟', a: 'نعمل على هذه المنصات والمعدات، ونختار ما يناسب حالتك. إن كانت الشراكة الرسمية شرطاً في مشروعك أو مناقصتك، اسألنا في الجلسة ونوضح لك وضعنا الحالي بدقة.' },
        { q: 'أين تُستضاف بياناتنا؟', a: 'نختار موقع الاستضافة معك حسب طبيعة بياناتك، مع مراعاة متطلبات نظام حماية البيانات الشخصية. ونوضح لك قبل البدء أين تُحفظ البيانات ومن يصل إليها.' },
        { q: 'هل تعملون في مقرنا أم عن بُعد؟', a: 'الشبكات والكاميرات وغرف الخوادم تحتاج عملاً في الموقع. أما الإعداد السحابي والإدارة الشهرية فتتم غالباً عن بُعد.' },
        { q: 'هل تتولون الإدارة بعد التركيب؟', a: 'يمكن ذلك عبر إدارة شهرية للموارد السحابية ومراقبة الشبكة، أو نسلّم البنية موثقة لفريقك التقني.' },
        { q: 'هل تراعي أنظمة المراقبة المتطلبات التنظيمية؟', a: 'نصمم أنظمة المراقبة مع مراعاة ضوابط الهيئة الوطنية للأمن السيبراني ونظام حماية البيانات الشخصية. اعتماد المنشأة نفسها مسؤولية الجهة المالكة، ونجهز لك التوثيق الفني الذي تحتاجه.' },
        { q: 'كيف تُسعَّر خدمات البنية التحتية؟', a: 'لا نعرض الأسعار على الموقع. نحدد التكلفة بعد معاينة الموقع أو مراجعة بيئتك الحالية، وتصلك في عرض مكتوب.' },
        { q: 'من أين نبدأ؟', a: 'اكتب لنا على واتساب ما لديك الآن وأين يتعطل. نرد خلال ٤ ساعات عمل لنحدد موعد جلسة التخطيط، ثم نعاين موقعك أو نراجع بيئتك الحالية قبل أن نرسل لك التكلفة في عرض مكتوب.' },
        { q: 'هل يمكن نقل أنظمتنا إلى السحابة دون توقف العمل؟', a: 'نخطط الترحيل بحيث تُنقل الأنظمة على مراحل، ونجرّب كل نظام في السحابة قبل تحويل المستخدمين إليه، ونختار معك موعد التحويل في وقت يقل فيه العمل. إن احتاج نظام ما توقفاً قصيراً، نوضحه لك مسبقاً.' },
        { q: 'هل تراجعون فاتورة السحابة الحالية لدينا؟', a: 'نعم. نراجع فاتورة Azure أو AWS أو Google Cloud، ونبحث عن موارد لا تُستخدم، وخوادم أكبر من الحاجة، ونسخ قديمة تتراكم تكلفتها، ثم نقترح ما يمكن تقليله.' },
        { q: 'هل يجب أن نطلب كل الطبقات معاً؟', a: 'لا. يمكنك أن تبدأ بطبقة واحدة، مثل الشبكة أو الكاميرات أو السحابة، وتضيف غيرها لاحقاً. ميزة الفريق الواحد تظهر أكثر كلما زادت الطبقات التي يعرفها.' },
      ],
    },
    related: ['erp', 'automation', 'web'],
    close: {
      h2: { text: 'ما الذي يتعطل في بنيتك التحتية؟', acc: 'بنيتك التحتية' },
      text: 'اكتب لنا على واتساب ما لديك الآن وأين يتعطل: الشبكة، أو الخادم، أو الاستضافة، أو الكاميرات. نرد خلال ٤ ساعات عمل لنحدد موعد جلسة التخطيط.',
    },
  },
  en: {
    id: 'cloud',
    slug: 'it-cloud',
    meta: {
      title: 'IT Infrastructure and Cloud Services | LUBB Integrated',
      description:
        'Network dropping, server down, nobody owns the fix? In Riyadh we design networks, server rooms, hosting, Azure, AWS, Google Cloud and CCTV, with one team.',
    },
    name: 'Cloud and IT',
    hero: {
      h1: { text: 'Networks, servers and cloud run by one team', acc: 'one team' },
      lead: 'The office internet drops, the server goes down at the worst moment, and every vendor points at the next one. We design your office network, fit out your server room, and set up your cloud, hosting and CCTV, with one team that knows your systems from the website down to the server.',
      secondary: { label: 'What we build', href: '#offer' },
    },
    pain: {
      h2: { text: 'Scattered infrastructure turns every fault into a crisis', acc: 'every fault' },
      text: 'A network put in by one contractor, hosting with another provider, cameras from a third, and the passwords with an employee who has since left. Nobody holds the whole picture, so when something stops, the calls between vendors begin and your work stops with them. We design the infrastructure as one layer, documented and known to one team.',
    },
    offer: {
      h2: { text: 'Five layers of infrastructure', acc: 'Five layers' },
      items: [
        { title: 'Networks', text: 'Office and company networks designed, installed and managed, with network security.' },
        { title: 'Data centres and server rooms', text: 'Server rooms, racks, cooling and backup power, fitted out.' },
        { title: 'Hosting', text: 'From virtual to dedicated servers, with domains, SSL certificates and backups.' },
        { title: 'Cloud services', text: 'Azure, AWS and Google Cloud set up and managed monthly, and migration from what you run today.' },
        { title: 'Smart surveillance', text: 'Camera systems designed, installed and connected to access control.' },
      ],
    },
    groups: {
      h2: { text: 'What we deliver in each layer', acc: 'each layer' },
      items: [
        {
          title: 'Networks',
          items: ['Company and office network design and planning', 'LAN and WAN installation and management', 'Business-grade Wi-Fi', 'Supply and installation of Cisco, Aruba and MikroTik equipment', 'Firewalls, VPN and SD-WAN', 'Network monitoring and performance'],
        },
        {
          title: 'Data centres',
          items: ['On-premise data centre design and build', 'Server rooms and racks', 'Cooling, power management and UPS', 'Physical security and monitoring', 'Design consulting against Tier levels'],
        },
        {
          title: 'Hosting',
          items: ['Shared hosting', 'Virtual private servers (VPS)', 'Dedicated servers', 'Flexible cloud hosting', 'Hosting in regional data centres with data protection requirements in mind', 'Annual domains and SSL certificates', 'Scheduled backups'],
        },
        {
          title: 'Cloud',
          items: ['Microsoft Azure setup', 'Amazon Web Services setup', 'Google Cloud Platform setup', 'Monthly management: monitoring, backups and cost control', 'Cloud migration consulting', 'Hybrid cloud', 'Disaster recovery plans', 'Cloud bill reviews to cut cost (FinOps)'],
        },
        {
          title: 'Smart surveillance',
          items: ['Camera system design for facilities', 'IP, HD and analytics-enabled cameras', 'NVR and DVR recording and storage', 'Analytics such as people counting and incident detection', 'Integration with access control', 'Remote viewing from mobile', 'Designed with NCA controls in mind'],
        },
      ],
    },
    guide: {
      h2: { text: 'What to know about your IT infrastructure', acc: 'IT infrastructure' },
      lead: 'Detailed answers to the questions companies ask before they rework their network, servers and cloud.',
      items: [
        {
          title: 'What are the signs your network or servers put your business at risk?',
          text: [
            'The clearest sign of infrastructure risk is that nobody in the company can answer quickly where the server is, when the last backup was taken, or who holds the firewall password. Other signs are office internet that keeps dropping for no known reason, an old server with no updates, and network equipment still running on the default password it came with from the factory.',
            'More signs: one Wi-Fi network shared by staff, visitors and cameras, software on the server that has not been updated since it was installed, and no record of what was installed or by whom. None of these may cause a problem today, but each makes any fault or breach harder to find and slower to fix. That is why our work starts with a review of your current setup before we suggest any new equipment.',
          ],
        },
        {
          title: 'Cloud or an office server: which suits a small or mid-size company?',
          text: [
            'A server in the office suits systems that need high speed on the local network, such as camera recordings and large design files, or data the company prefers to keep on its own premises. It needs a suitable room, cooling and backup power, someone to look after its updates and backups, and most of its cost is paid upfront when the hardware is bought.',
            'Cloud platforms such as Azure, AWS and Google Cloud suit systems reached by a spread-out team or by customers outside the office, such as your ERP, website and email. The cost is paid monthly by usage and grows without buying hardware, but it needs ongoing cost control so the bill does not swell. Many companies end up with a hybrid setup that combines both. We choose where the data lives with you based on its nature, with PDPL requirements in mind.',
          ],
        },
        {
          title: 'How do you know your backups actually work?',
          text: [
            'A backup that has never been restored is a backup nobody knows works. The common rule in the industry is 3-2-1: three copies of the data, on two different types of storage, with one of them away from the office. At least one copy should also be impossible to change or delete, because ransomware looks for backups connected to the network and encrypts them too.',
            'The step many companies skip is the restore test: recovering a file or a database from the backup on a regular schedule and timing how long it takes. That time is how long your work will stop when you really need the backup. As part of our services we set up scheduled backups in hosting and cloud, and disaster recovery plans that set what gets restored first.',
          ],
        },
        {
          title: 'What happens to passwords and access when an employee leaves?',
          text: [
            'In many companies the passwords for the firewall, the server, the hosting panel and the domain sit with one employee or a former contractor. When that person leaves, the company finds it cannot get into its own systems, or that their account is still active after they have gone. The fix is to hold every admin account in the company’s name and email rather than a person’s, and to keep them in a shared password manager with clear permissions.',
            'Every departing employee needs a shutdown checklist: disable their email and system accounts, change the shared passwords they knew, collect their devices and remove their VPN access. With two-step verification on important accounts, a leaked password is worth much less. When we hand infrastructure over, we hand it over documented, so you know where each service runs.',
          ],
        },
        {
          title: 'Why one team for the network, the systems and the website?',
          text: [
            'When one contractor installs the network, a second company runs the hosting and a third builds the system, each stops at its own boundary. The ERP goes down, the hosting provider says the server is up, the network contractor says the connection is fine, and the problem sits between them. One team sees the whole path, from the employee’s device to the network, the server and the application, so it knows where to look.',
            'At LUBB the same team builds and runs the website, the ERP and the automation, and designs the network and sets up the hosting and cloud they run on. That means one set of documentation, one party to ask when something breaks, and infrastructure decisions made knowing the systems that will run on it. You can still ask for a single layer only, such as the network or the cameras.',
          ],
        },
        {
          title: 'What should you decide before installing CCTV?',
          text: [
            'Designing a CCTV system starts with its purpose, not the number of cameras: protecting entrances and the warehouse, watching points of sale, or counting visitors in a showroom. The purpose decides where each camera goes, its resolution, and whether it needs night vision or analytics. It also decides where recordings are stored, how many days they are kept, and who may watch them live or from a phone.',
            'CCTV cameras capture images of people, so privacy matters: no cameras in private areas, clear notice that filming is in place, limited viewing permissions, and recordings kept for a period that fits the regulations that apply to your business. It also helps to run cameras on a network separate from staff devices. We design surveillance systems with NCA controls and PDPL in mind, and connect them to access control where needed.',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'Questions about infrastructure and cloud', acc: 'infrastructure and cloud' },
      items: [
        { q: 'Are you an official Microsoft, AWS or Cisco partner?', a: 'We work on these platforms and this equipment, and choose what fits your case. If a formal partnership is a requirement for your project or tender, ask us in the session and we will tell you exactly where we stand.' },
        { q: 'Where is our data hosted?', a: 'We choose the hosting location with you based on the nature of your data, with PDPL requirements in mind. Before we start, we show you where data is stored and who can reach it.' },
        { q: 'Do you work on site or remotely?', a: 'Networks, cameras and server rooms need work on site. Cloud setup and monthly management are mostly done remotely.' },
        { q: 'Do you manage things after installation?', a: 'We can, through monthly cloud management and network monitoring, or we hand the infrastructure over to your IT team, documented.' },
        { q: 'Do your surveillance systems meet regulatory requirements?', a: 'We design surveillance systems with NCA controls and PDPL in mind. Approval of the facility itself rests with its owner, and we prepare the technical documentation you need.' },
        { q: 'How is infrastructure work priced?', a: 'We do not publish prices. We price after a site visit or a review of your current setup, and send the cost in a written proposal.' },
        { q: 'Where do we start?', a: 'Tell us on WhatsApp what you run today and where it breaks. We reply within 4 business hours to set up a planning session, then visit your site or review your current setup before we send the cost in a written proposal.' },
        { q: 'Can our systems move to the cloud without stopping work?', a: 'We plan the migration so systems move in stages, test each one in the cloud before users switch over, and pick a switch-over time with you when work is quiet. If a system needs a short stop, we tell you in advance.' },
        { q: 'Do you review our current cloud bill?', a: 'Yes. We review your Azure, AWS or Google Cloud bill and look for unused resources, servers larger than needed and old snapshots whose cost keeps adding up, then suggest what can be cut.' },
        { q: 'Do we have to take every layer at once?', a: 'No. You can start with one layer, such as the network, cameras or cloud, and add others later. The benefit of one team shows more as it comes to know more of your layers.' },
      ],
    },
    related: ['erp', 'automation', 'web'],
    close: {
      h2: { text: 'What keeps breaking in your infrastructure?', acc: 'infrastructure' },
      text: 'Tell us on WhatsApp what you run today and where it breaks: the network, the server, hosting or cameras. We reply within 4 business hours to set up a planning session.',
    },
  },
};
