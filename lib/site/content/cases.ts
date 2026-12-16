// Case studies, one per approved client (same order and slugs as components/home/clients.ts).
// Proof or silence: every line below comes from the client's own project files. No metrics, quotes, people or dates.
import type { CaseStudy, Lang } from '../types';

export const CASES: Record<Lang, CaseStudy[]> = {
  ar: [
    {
      slug: 'abak',
      client: 'Abak',
      meta: {
        title: 'أباك: نظام ERP عربي لمكتب هندسي | لُبّ المتكاملة',
        description:
          'كيف بنت لُبّ لأباك، مكتب الاستشارات الهندسية، نظام ERP عربياً يجمع العملاء والفرص وعروض الأسعار، مع أرشيف مستندات ومساعد ذكي على تيليجرام.',
      },
      sector: 'استشارات هندسية',
      market: 'المملكة العربية السعودية',
      services: ['erp', 'automation', 'cloud'],
      delivered: [
        'نظام ERP عربي أولاً لإدارة العملاء ومسار المبيعات وطلبات التسعير وعروض الأسعار',
        'صلاحيات حسب المهام قابلة للتفويض، وكل إجراء مسجّل باسم منفّذه ووقته',
        'أرشيف مستندات خاص بالشركة على تخزين سحابي في AWS',
        'مساعد ذكي على تيليجرام يُصدر الفواتير ويلخّص المبيعات بالعربية',
      ],
      story: [
        'أباك مكتب استشارات هندسية في المملكة، تصله الفرص من قنوات كثيرة: مناقصات حكومية، وإحالات، وزيارات، ووسائل التواصل. كان يحتاج إلى سجل واحد يتابع كل فرصة من أول تواصل حتى عرض السعر، بدل الجداول والرسائل المتفرقة.',
        'بنينا له نظام ERP بالعربية يجمع العملاء والفرص وطلبات التسعير وعروض الأسعار في مكان واحد، وأرشيف مستندات على تخزين سحابي، ومساعداً على تيليجرام ينفّذ الطلبات داخل النظام.',
      ],
    },
    {
      slug: 'turbo',
      client: 'Turbo Car Rental',
      meta: {
        title: 'تيربو: موقع وحجز لتأجير السيارات | لُبّ المتكاملة',
        description:
          'موقع تيربو لتأجير السيارات الفاخرة في كوالالمبور بأربع لغات: صفحات للأسطول والمواقع، وطلب حجز مباشر، ولوحة إدارة يحدّث منها الفريق محتواه.',
      },
      sector: 'تأجير السيارات الفاخرة',
      market: 'كوالالمبور، ماليزيا',
      services: ['web'],
      delivered: [
        'موقع بأربع لغات: الإنجليزية والعربية والملايوية والصينية',
        'صفحات للأسطول ولكل سيارة وللمواقع، مع طلب حجز عبر النموذج أو واتساب',
        'لوحة إدارة يحدّث منها الفريق السيارات والمحتوى دون مطوّر',
        'واجهة برمجية وقاعدة بيانات مع نسخ احتياطي واستعادة مجرَّبة',
      ],
      story: [
        'تيربو شركة لتأجير السيارات الرياضية والفاخرة في كوالالمبور. أغلب عملائها يتصفحون من الجوال ويقارنون بين أكثر من موقع قبل أن يتواصلوا، فاحتاجت موقعاً يجيب عن أسئلة السيارة والسعر والشروط قبل أن تُطرح، ويحوّل الزيارة إلى طلب حجز.',
        'بنينا الموقع ولوحة إدارته والواجهة البرمجية التي تخدمهما: صفحات للأسطول والسيارات والمواقع، وحجز عبر النموذج وواتساب، ومحتوى يديره فريق تيربو بنفسه بأربع لغات.',
      ],
      url: 'https://www.turbocarrental.my',
    },
    {
      slug: 'natiqh',
      client: 'Natiqh',
      meta: {
        title: 'ناطقة: موقع عربي أولاً لتعليم اللغة | لُبّ المتكاملة',
        description:
          'موقع ناطقة ثنائي اللغة لتعليم العربية لأبناء العرب في المهجر: نموذج اهتمام يفرز الطلبات حسب المسار، وبوت تيليجرام، ومنصة تسجيل وتحديد مستوى.',
      },
      sector: 'تعليم اللغة العربية عبر الإنترنت',
      market: 'العرب في المهجر',
      services: ['web', 'erp', 'automation'],
      delivered: [
        'موقع ثنائي اللغة، العربية فيه هي الأصل والإنجليزية تتبعها',
        'نموذج اهتمام يفرز كل طلب حسب مسار التعلّم',
        'بوت على تيليجرام يجيب عن الأسئلة الشائعة وينبّه الفريق بالطلبات الجديدة',
        'منصة للتسجيل واختبارات تحديد المستوى، نبنيها على مراحل',
      ],
      story: [
        'ناطقة منصة لتعليم العربية عبر الإنترنت لأبناء العرب في المهجر، من الطفل الذي بدأ يفقد لغته إلى البالغ الذي يتحدثها ولا يقرؤها. احتاجت موقعاً يشرح مساراتها بوضوح، ويجمع طلبات الاهتمام من الأهالي والمتعلمين.',
        'بنينا موقعاً ثنائي اللغة يبدأ بالعربية، ونموذج اهتمام يفرز الطلبات حسب المسار، وبوتاً على تيليجرام. ونعمل معها على منصة تبدأ من الاستفسار وتمر باختبار تحديد المستوى حتى التسجيل.',
      ],
    },
    {
      slug: 'belqees',
      client: 'Belqees Restaurant',
      meta: {
        title: 'مطعم بلقيس: موقع ولوحة إدارة | لُبّ المتكاملة',
        description:
          'موقع مطعم بلقيس اليمني في أمستردام بالهولندية والإنجليزية: القائمة والقصة وطلب الحجز، مع لوحة إدارة يحدّث منها الفريق القائمة والصور والصفحات.',
      },
      sector: 'مطعم يمني',
      market: 'أمستردام، هولندا',
      services: ['web'],
      delivered: [
        'موقع بالهولندية والإنجليزية: القائمة، والقصة، والموقع، والتواصل',
        'نموذج لطلب حجز طاولة',
        'لوحة إدارة بالهولندية لتعديل القائمة والصور والصفحات والألوان',
        'دخول مقصور على الموظفين المعتمدين',
      ],
      story: [
        'بلقيس مطعم يمني في أمستردام يقدّم المندي وأطباق المطبخ اليمني. احتاج موقعاً يعرض قائمته وقصته بالهولندية والإنجليزية، ويستقبل طلبات الحجز، ويستطيع فريقه تحديثه دون الرجوع إلى مطوّر.',
        'بنينا الموقع ولوحة إدارة بالهولندية يعدّل منها الفريق القائمة والصور والصفحات، مع حماية تقصر الدخول على الموظفين المعتمدين.',
      ],
    },
    {
      slug: 'velo',
      client: 'Velo Luxury',
      meta: {
        title: 'فيلو: هوية وموقع وتسويق | لُبّ المتكاملة',
        description:
          'عمل لُبّ مع فيلو لتأجير السيارات الفاخرة في كوالالمبور: الهوية البصرية، وموقع بالإنجليزية والعربية مع لوحة إدارة، وتصاميم الحملات الإعلانية.',
      },
      sector: 'تأجير السيارات الفاخرة',
      market: 'كوالالمبور، ماليزيا',
      services: ['brand', 'web', 'marketing'],
      delivered: [
        'الهوية البصرية: الشعار والألوان والنمط',
        'موقع بالإنجليزية والعربية مع لوحة إدارة للمحتوى',
        'تصاميم الإعلانات والحملات التسويقية',
        'أداة بنيناها لمتابعة ظهور الموقع في محركات البحث وتحسينه',
      ],
      story: [
        'فيلو شركة لتأجير السيارات الفاخرة في كوالالمبور، تخدم عملاء يتحدثون الإنجليزية والعربية. عملنا معها على العلامة والموقع والتسويق معاً، لا على كل جزء منفصلاً.',
        'صممنا هويتها البصرية، وبنينا موقعاً ثنائي اللغة مع لوحة إدارة وواجهة برمجية، ونصمم إعلانات حملاتها، ونتابع ظهورها في البحث بأداة بنيناها لهذا الغرض.',
      ],
      url: 'https://www.veloluxury.com',
    },
    {
      slug: 'atlas',
      client: 'Atlas Holland',
      meta: {
        title: 'أطلس هولندا: موقع ثنائي اللغة | لُبّ المتكاملة',
        description:
          'موقع أطلس هولندا لتنظيم حركة المرور في مواقع العمل، بالهولندية والإنجليزية: صفحات للخدمات والمشاريع والوظائف، وطلب عرض سعر، ولوحة إدارة.',
      },
      sector: 'تنظيم حركة المرور وسلامة مواقع العمل',
      market: 'هولندا',
      services: ['web'],
      delivered: [
        'موقع بالهولندية والإنجليزية بروابط مترجمة لكل صفحة',
        'صفحات للخدمات والمشاريع والوظائف الشاغرة',
        'نموذج لطلب عرض سعر',
        'لوحة إدارة ثنائية اللغة للصفحات والمشاريع والوظائف',
      ],
      story: [
        'أطلس هولندا شركة توفّر منظمي حركة مرور معتمدين وإجراءات مرورية مؤقتة لأعمال البنية التحتية والإنشاءات والفعاليات في هولندا. موقعها يخدم جمهورين: جهات تطلب فريقاً، ومنظمو حركة يبحثون عن عمل.',
        'بنينا موقعاً بالهولندية والإنجليزية فيه صفحات للخدمات والمشاريع والوظائف وطلب عرض السعر، ولوحة إدارة يحدّث منها الفريق المحتوى باللغتين.',
      ],
    },
    {
      slug: 'around-global',
      client: 'Around Global',
      meta: {
        title: 'حول العالم: هوية وموقع لمكتب توريد | لُبّ المتكاملة',
        description:
          'هوية حول العالم، مكتب التوريد في قوانغتشو، وملفها التعريفي باللغتين، وموقع جديد العربية فيه هي الأصل يوصل التاجر إلى محادثة واتساب مع الفريق.',
      },
      sector: 'التوريد والاستيراد من الصين',
      market: 'قوانغتشو، لعملاء في الدول العربية',
      services: ['brand', 'web'],
      delivered: [
        'الهوية البصرية والشعار وبطاقات العمل',
        'ملف تعريفي للشركة بالعربية والإنجليزية',
        'موقع جديد ثنائي اللغة، العربية فيه هي الأصل، يقود إلى محادثة واتساب',
      ],
      story: [
        'حول العالم مكتب توريد في قوانغتشو يخدم تجّار الجملة في السعودية والإمارات واليمن والمغرب العربي: يبحث عن المصانع ويتحقق منها، ويتابع الإنتاج، ويفحص البضاعة قبل الشحن، ويجهّز الشهادات ويتولى الشحن.',
        'صممنا هويته وملفه التعريفي باللغتين، وبنينا موقعاً جديداً يبدأ بالعربية، يشرح الخدمات ويوصل التاجر إلى محادثة واتساب مع الفريق.',
      ],
    },
  ],
  en: [
    {
      slug: 'abak',
      client: 'Abak',
      meta: {
        title: 'Abak: an Arabic-first ERP | LUBB Integrated',
        description:
          'How LUBB built an Arabic-first ERP for Abak, an engineering consultancy: clients, opportunities and quotations, a document archive and a Telegram assistant.',
      },
      sector: 'Engineering consultancy',
      market: 'Saudi Arabia',
      services: ['erp', 'automation', 'cloud'],
      delivered: [
        'Arabic-first ERP for clients, the sales pipeline, pricing requests and quotations',
        'Delegable, task-based permissions, with every action recorded by user and time',
        'A private document archive on AWS cloud storage',
        'A Telegram AI assistant that issues invoices and summarises sales in Arabic',
      ],
      story: [
        'Abak is an engineering consultancy in Saudi Arabia. Its opportunities arrive through many channels: government tenders, referrals, walk-ins and social media. It needed one record that follows each opportunity from first contact to quotation, instead of scattered sheets and messages.',
        'We built an Arabic ERP that holds clients, opportunities, pricing requests and quotations in one place, a document archive on cloud storage, and a Telegram assistant that carries out requests inside the system.',
      ],
    },
    {
      slug: 'turbo',
      client: 'Turbo Car Rental',
      meta: {
        title: 'Turbo Car Rental: website and booking | LUBB Integrated',
        description:
          'A four-language website for Turbo, a luxury car rental firm in Kuala Lumpur: fleet and location pages, booking requests, and an admin the team runs itself.',
      },
      sector: 'Luxury car rental',
      market: 'Kuala Lumpur, Malaysia',
      services: ['web'],
      delivered: [
        'A website in four languages: English, Arabic, Malay and Chinese',
        'Fleet, vehicle and location pages, with booking requests by form or WhatsApp',
        'An admin where the team updates cars and content without a developer',
        'The API and database behind both, with a tested backup and restore',
      ],
      story: [
        'Turbo rents sports and luxury cars in Kuala Lumpur. Most of its customers browse on a phone and compare several rental sites before they get in touch, so it needed a site that answers questions about the car, the price and the terms before they are asked, and turns a visit into a booking request.',
        'We built the site, its admin and the API that serves them: fleet, vehicle and location pages, booking by form and WhatsApp, and content the Turbo team manages itself in four languages.',
      ],
      url: 'https://www.turbocarrental.my',
    },
    {
      slug: 'natiqh',
      client: 'Natiqh',
      meta: {
        title: 'Natiqh: an Arabic-first website | LUBB Integrated',
        description:
          'An Arabic-first website for Natiqh, which teaches Arabic to Arab families abroad: an interest form routed by learning path, a Telegram bot and placement tests.',
      },
      sector: 'Online Arabic education',
      market: 'Arab families abroad',
      services: ['web', 'erp', 'automation'],
      delivered: [
        'A bilingual website, written in Arabic first with English following',
        'An interest form that routes each request by learning path',
        'A Telegram bot that answers common questions and alerts the team to new requests',
        'A registration and placement-testing platform, being built in phases',
      ],
      story: [
        'Natiqh teaches Arabic online to the children of Arab families abroad, from the child who is starting to lose the language to the adult who speaks it but cannot read it. It needed a website that explains its learning paths clearly and collects interest from parents and learners.',
        'We built a bilingual site that starts from Arabic, an interest form that sorts requests by path, and a Telegram bot. We are also building a platform that runs from first enquiry through placement testing to enrolment.',
      ],
    },
    {
      slug: 'belqees',
      client: 'Belqees Restaurant',
      meta: {
        title: 'Belqees Restaurant: website and admin | LUBB Integrated',
        description:
          'A Dutch and English website for Belqees, a Yemeni restaurant in Amsterdam: menu, story and reservations, with an admin for the menu, photos and pages.',
      },
      sector: 'Yemeni restaurant',
      market: 'Amsterdam, the Netherlands',
      services: ['web'],
      delivered: [
        'A Dutch and English website: menu, story, location and contact',
        'A table reservation request form',
        'A Dutch-language admin to edit the menu, photos, pages and colours',
        'Sign-in limited to approved staff',
      ],
      story: [
        'Belqees is a Yemeni restaurant in Amsterdam serving mandi and other Yemeni dishes. It needed a site that shows its menu and story in Dutch and English, takes reservation requests, and that its own team can update without calling a developer.',
        'We built the site and a Dutch-language admin where the team edits the menu, photos and pages, with access limited to approved staff.',
      ],
    },
    {
      slug: 'velo',
      client: 'Velo Luxury',
      meta: {
        title: 'Velo Luxury: brand, website, marketing | LUBB Integrated',
        description:
          'LUBB and Velo Luxury, a luxury car rental firm in Kuala Lumpur: the visual identity, an English and Arabic website with its own admin, and ad campaign designs.',
      },
      sector: 'Luxury car rental',
      market: 'Kuala Lumpur, Malaysia',
      services: ['brand', 'web', 'marketing'],
      delivered: [
        'The visual identity: logo, colour palette and pattern',
        'An English and Arabic website with a content admin',
        'Ad and campaign designs',
        'A tool we built to track and improve the site in search',
      ],
      story: [
        'Velo rents luxury cars in Kuala Lumpur to customers who speak English and Arabic. We work with it on the brand, the website and the marketing together, not as separate jobs.',
        'We designed its visual identity, built a bilingual website with an admin and API, design its ad campaigns, and follow its search visibility with a tool we built for the purpose.',
      ],
      url: 'https://www.veloluxury.com',
    },
    {
      slug: 'atlas',
      client: 'Atlas Holland',
      meta: {
        title: 'Atlas Holland: a bilingual website | LUBB Integrated',
        description:
          'A Dutch and English website for Atlas Holland, a Dutch traffic control company: services, projects and vacancies, quote requests and a bilingual admin.',
      },
      sector: 'Traffic control and site safety',
      market: 'The Netherlands',
      services: ['web'],
      delivered: [
        'A Dutch and English website with translated URLs for every page',
        'Pages for services, projects and open vacancies',
        'A quote request form',
        'A bilingual admin for pages, projects and vacancies',
      ],
      story: [
        'Atlas Holland supplies certified traffic controllers and temporary traffic measures for infrastructure works, construction sites and events in the Netherlands. Its site serves two audiences: clients who need a crew, and traffic controllers looking for work.',
        'We built a Dutch and English site with pages for services, projects, vacancies and quote requests, and an admin where the team updates content in both languages.',
      ],
    },
    {
      slug: 'around-global',
      client: 'Around Global',
      meta: {
        title: 'Around Global: brand and website | LUBB Integrated',
        description:
          'Identity and an Arabic and English company profile for Around Global, a sourcing office in Guangzhou, plus a new Arabic-first website that leads to WhatsApp.',
      },
      sector: 'Sourcing and import from China',
      market: 'Guangzhou, serving Arab markets',
      services: ['brand', 'web'],
      delivered: [
        'Visual identity, logo and business cards',
        'A company profile in Arabic and English',
        'A new bilingual, Arabic-first website that leads to a WhatsApp conversation',
      ],
      story: [
        'Around Global is a sourcing office in Guangzhou serving wholesale traders in Saudi Arabia, the UAE, Yemen and North Africa. It finds and verifies factories, follows production, inspects goods before shipping, prepares certificates and handles freight.',
        'We designed its identity and its company profile in both languages, and built a new website that starts from Arabic, explains the services and takes a trader straight to a WhatsApp conversation with the team.',
      ],
    },
  ],
};
