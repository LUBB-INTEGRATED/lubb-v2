// Company pages: /company/about (IA v2 §4.11), /company/contact (§4.12), /company/partners (§4.19).
// Proof or silence (PRODUCT.md): no founder names, team size, years, addresses, registration numbers, emails or
// official partner status. Partners = platforms and technologies we build on and integrate, not certified partnerships.

import type { Lang, AboutPage, ContactPage, PartnersPage } from '@/lib/site/types';

/* ------------------------------------------------------------------ about */

export const ABOUT: Record<Lang, AboutPage> = {
  ar: {
    meta: {
      title: 'من نحن | لُبّ المتكاملة',
      description:
        'لُبّ المتكاملة شركة سعودية مقرها الرياض، تبني وتشغّل المنظومة الرقمية للشركات بفريق واحد ومسؤولية واحدة. تعرّف على معنى الاسم وقيمنا وطريقة عملنا.',
    },
    hero: {
      h1: { text: 'لُبّ: نذهب إلى جوهر عملك', acc: 'جوهر' },
      lead: 'شركة سعودية مقرها الرياض، تبني وتشغّل المنظومة الرقمية للشركات: الموقع والأنظمة والأتمتة والبنية التحتية والهوية والمحتوى، بفريق واحد ومسؤولية واحدة.',
      primary: 'احجز جلسة معمارية لمشروعك',
      secondary: { label: 'قيمنا', href: '#values' },
    },
    name: {
      h2: { text: 'معنى الاسم', acc: 'الاسم' },
      text: [
        'لُبّ كلمة عربية تعني جوهر الشيء وخلاصته وأفضل ما فيه. اخترناها لأن عملنا يبدأ من الصميم: من طريقة عمل منشأتك، لا من الشاشات التي تراها.',
        'مؤسس لُبّ معماري بالتكوين، لذلك ننظر إلى الأنظمة الرقمية كما ينظر المعماري إلى مبنى: فراغات لها هيكل، ومسارات واضحة، وأجزاء تتصل ببعض بمنطق. نزيل طبقات التعقيد حتى يظهر الحل الذي يبدو بعدها بديهياً.',
      ],
    },
    values: {
      h2: { text: 'ثلاث قيم نعمل بها', acc: 'ثلاث قيم' },
      items: [
        { title: 'أصالة عربية', text: 'نكتب ونصمم بالعربية أولاً، للسوق السعودي ولصانع القرار فيه. لا نترجم قوالب جاهزة من لغة أخرى.' },
        { title: 'هندسة حقيقية', text: 'نبني أنظمة وبنية تحتية تتحمل نمو المنشأة، ونرفض الحلول المؤقتة التي تُرقّع المشكلة ولا تحلها.' },
        { title: 'مساءلة مباشرة', text: 'فريقنا يبني ما يسلّمه ويشغّله، فلا نحيلك إلى مورد آخر حين يحدث خطأ. نتحمل المسؤولية عن كل ما يخرج باسمك.' },
      ],
    },
    model: {
      h2: { text: 'فريق واحد ونقطة مسؤولية واحدة', acc: 'نقطة مسؤولية واحدة' },
      text: 'لا نوزع مشروعك على موردين لا يعرف أحدهم الآخر. فريق واحد يصمم الهوية، ويبني الموقع والنظام والأتمتة، ويجهّز البنية التحتية، ثم يشغّل ذلك معك بعد الإطلاق. تتعامل مع جهة واحدة، بعقد واحد، تعرف كل جزء في منظومتك وكيف يتصل بالبقية.',
    },
    markets: {
      h2: { text: 'من الرياض إلى هولندا', acc: 'هولندا' },
      items: [
        {
          title: 'الرياض، المملكة العربية السعودية',
          text: 'مقرنا الرئيسي، ومنه نخدم الشركات في المملكة. نعمل بالعربية أولاً، ونبني مع مراعاة متطلبات زاتكا ونظام حماية البيانات الشخصية.',
        },
        {
          title: 'هولندا',
          text: 'نخدم عملاءنا في هولندا عبر شريك من لُبّ يعيش ويعمل هناك، وبالإنجليزية.',
        },
      ],
    },
    close: {
      h2: { text: 'تحدث مع الفريق الذي سيبني منظومتك', acc: 'الفريق' },
      text: 'احجز جلسة معمارية لمشروعك. نرد خلال ٤ ساعات عمل، ونجلس معك خلال ٤٨ ساعة.',
    },
  },
  en: {
    meta: {
      title: 'About us | LUBB Integrated',
      description:
        'LUBB Integrated is a Saudi company based in Riyadh that builds and runs a business’s whole digital operation, with one team and one point of accountability.',
    },
    hero: {
      h1: { text: 'LUBB: we go to the core of your business', acc: 'core' },
      lead: 'A Saudi company based in Riyadh that builds and runs a business’s digital operation: website, systems, automation, infrastructure, brand and content, with one team and one point of accountability.',
      primary: 'Book an architecture session',
      secondary: { label: 'Our values', href: '#values' },
    },
    name: {
      h2: { text: 'What the name means', acc: 'name' },
      text: [
        'لُبّ (lubb) is an Arabic word for the core of something: its essence, the best of it. We chose it because our work starts at the core, with how your business actually runs, not with the screens you see.',
        'LUBB’s founder is an architect by training. So we look at digital systems the way an architect looks at a building: structured space, clear routes, parts that connect for a reason. We peel away layers of complexity until the solution looks obvious.',
      ],
    },
    values: {
      h2: { text: 'Three values we work by', acc: 'Three values' },
      items: [
        { title: 'Arabic authenticity', text: 'We write and design in Arabic first, for the Saudi market and the people who decide in it. We do not translate ready-made templates from another language.' },
        { title: 'Real engineering', text: 'We build systems and infrastructure that hold up as a business grows, and we turn down quick patches that hide a problem instead of solving it.' },
        { title: 'Direct accountability', text: 'Our team builds and runs what it delivers, so we never pass you to another vendor when something goes wrong. We answer for everything that carries your name.' },
      ],
    },
    model: {
      h2: { text: 'One team, one point of accountability', acc: 'one point of accountability' },
      text: 'We do not spread your project across vendors who have never met. One team designs the brand, builds the website, the system and the automation, sets up the infrastructure, then runs it all with you after launch. You deal with one party, under one contract, that knows every part of your system and how it connects.',
    },
    markets: {
      h2: { text: 'From Riyadh to the Netherlands', acc: 'the Netherlands' },
      items: [
        {
          title: 'Riyadh, Saudi Arabia',
          text: 'Our headquarters, serving companies across the Kingdom. We work in Arabic first and build with ZATCA and PDPL requirements in mind.',
        },
        {
          title: 'The Netherlands',
          text: 'We serve clients in the Netherlands through a LUBB partner who lives and works there, in English.',
        },
      ],
    },
    close: {
      h2: { text: 'Talk to the team that will build your system', acc: 'team' },
      text: 'Book an architecture session. We reply within 4 business hours and meet you within 48 hours.',
    },
  },
};

/* ------------------------------------------------------------------ contact */

export const CONTACT: Record<Lang, ContactPage> = {
  ar: {
    meta: {
      title: 'تواصل معنا | لُبّ المتكاملة',
      description:
        'أخبرنا عن منشأتك والتحدي الذي تواجهه. نرد خلال ٤ ساعات عمل، ونجلس معك في جلسة معمارية خلال ٤٨ ساعة، وتستلم عرضاً مكتوباً لمشروعك خلال ٥ أيام عمل.',
    },
    h1: { text: 'لنبدأ المحادثة', acc: 'المحادثة' },
    lead: 'أخبرنا عن منشأتك والتحدي الذي تواجهه. نرد خلال ٤ ساعات عمل، ويمكنك أيضاً مراسلتنا مباشرة على واتساب.',
    next: {
      h2: { text: 'ما يحدث بعد رسالتك', acc: 'رسالتك' },
      steps: [
        { title: 'رد خلال ٤ ساعات عمل', text: 'نقرأ طلبك ونرد عليك لنحدد موعد الجلسة.' },
        { title: 'جلسة معمارية خلال ٤٨ ساعة', text: 'نفهم أنظمتك الحالية وما يربط بينها، ونرسم معك المنظومة التي تحتاجها.' },
        { title: 'عرض مكتوب خلال ٥ أيام عمل', text: 'خطة بأجزاء المنظومة ومراحلها وتكلفتها، ثم تقرر.' },
      ],
    },
    faq: {
      h2: { text: 'أسئلة قبل التواصل', acc: 'التواصل' },
      items: [
        {
          q: 'هل تعرضون أسعاركم على الموقع؟',
          a: 'لا. نبني لكل منشأة ما تحتاجه، فالتكلفة تُحسب بعد أن نفهم النطاق في الجلسة المعمارية. لهذا لا نسأل عن الميزانية في النموذج، وتجد التكلفة مفصلة في العرض المكتوب.',
        },
        {
          q: 'في أي مدن ودول تعملون؟',
          a: 'مقرنا الرياض، ونخدم الشركات في مختلف مدن المملكة. ونخدم عملاء في هولندا عبر شريك من لُبّ يعيش ويعمل هناك. ويمكن أن تتم الجلسة عن بُعد.',
        },
        {
          q: 'ماذا أجهّز للجلسة؟',
          a: 'لا يلزمك مستند جاهز. يكفي أن تعرف كيف تعمل منشأتك اليوم: الأنظمة والأدوات التي تستخدمونها، وأين يضيع الوقت، وما الذي تريد أن يتغير. وإن كانت لديك ملفات أو شاشات توضح ذلك فأحضرها.',
        },
        {
          q: 'هل الجلسة الأولى مجانية؟',
          a: 'الجلسة المعمارية الأولى لا تُلزمك بشيء. هدفها أن نفهم وضعك ونرسم المنظومة، ثم تقرر بعد استلام العرض المكتوب.',
        },
        {
          q: 'هل سيلاحقني فريق مبيعات بالاتصالات؟',
          a: 'لا. نتواصل لتحديد موعد الجلسة، ثم نرسل العرض المكتوب. القرار بعد ذلك لك.',
        },
      ],
    },
  },
  en: {
    meta: {
      title: 'Contact us | LUBB Integrated',
      description:
        'Tell us about your business and its challenge. We reply within 4 business hours, hold an architecture session within 48 hours and send a proposal in 5 days.',
    },
    h1: { text: 'Let’s start the conversation', acc: 'conversation' },
    lead: 'Tell us about your business and the challenge you face. We reply within 4 business hours, and you can also message us directly on WhatsApp.',
    next: {
      h2: { text: 'What happens after your message', acc: 'your message' },
      steps: [
        { title: 'A reply within 4 business hours', text: 'We read your request and reply to set the session.' },
        { title: 'An architecture session within 48 hours', text: 'We learn your current systems and what connects them, and map the system you need with you.' },
        { title: 'A written proposal within 5 working days', text: 'A plan with the parts of your system, its phases and its cost. Then you decide.' },
      ],
    },
    faq: {
      h2: { text: 'Questions before you get in touch', acc: 'get in touch' },
      items: [
        {
          q: 'Do you publish your prices?',
          a: 'No. We build what each business needs, so cost is set once we understand the scope in the architecture session. That is why the form does not ask for a budget, and why the written proposal spells out the cost.',
        },
        {
          q: 'Which cities and countries do you work in?',
          a: 'We are based in Riyadh and serve companies across Saudi Arabia. We serve clients in the Netherlands through a LUBB partner who lives and works there. Sessions can take place remotely.',
        },
        {
          q: 'What should I prepare for the session?',
          a: 'No document is needed. It is enough to know how your business runs today: the systems and tools you use, where time gets lost, and what you want to change. If you have files or screens that show this, bring them.',
        },
        {
          q: 'Is the first session free?',
          a: 'The first architecture session carries no commitment. Its purpose is to understand your situation and map the system; you decide after you receive the written proposal.',
        },
        {
          q: 'Will a sales team keep calling me?',
          a: 'No. We get in touch to set the session, then send the written proposal. The decision after that is yours.',
        },
      ],
    },
  },
};

/* ------------------------------------------------------------------ partners (technologies) */

export const PARTNERS: Record<Lang, PartnersPage> = {
  ar: {
    meta: {
      title: 'المنصات والتقنيات التي نبني عليها | لُبّ المتكاملة',
      description:
        'منصات المتاجر والدفع والسحابة والشبكات وأنظمة ERP والتسويق والأتمتة التي نبني عليها ونربطها لعملائنا، مع فريق واحد يعرفها ويختار منها ما يناسب مشروعك.',
    },
    hero: {
      h1: { text: 'المنصات والتقنيات التي نبني عليها', acc: 'التقنيات' },
      lead: 'نعمل على منصات المتاجر والدفع والسحابة والشبكات وأنظمة ERP والتسويق والأتمتة. هذه قائمة بالأدوات التي نبني عليها ونربطها لعملائنا، لا قائمة شهادات أو اعتمادات.',
      primary: 'احجز جلسة معمارية لمشروعك',
      secondary: { label: 'تصفّح التقنيات', href: '#groups' },
    },
    why: {
      h2: { text: 'نختار التقنية بعد أن نفهم المشكلة', acc: 'التقنية' },
      text: 'لا ننحاز لمنصة بعينها. نختار لكل مشروع ما يناسب حجمه وميزانيته وفريقه، ونفضّل الأدوات المستقرة والمنتشرة في السوق السعودي، حتى يسهل تشغيلها وتطويرها لاحقاً.',
    },
    groups: {
      h2: { text: 'التقنيات حسب المجال', acc: 'المجال' },
      items: [
        { title: 'منصات التجارة الإلكترونية', items: ['سلة', 'زد', 'Shopify', 'WooCommerce'] },
        { title: 'الدفع', items: ['مدى', 'STC Pay', 'Apple Pay', 'تمارا', 'تابي', 'HyperPay', 'PayTabs'] },
        { title: 'الحوسبة السحابية', items: ['Microsoft Azure', 'AWS', 'Google Cloud'] },
        { title: 'الشبكات والأمن', items: ['Cisco', 'Aruba', 'MikroTik', 'Fortinet'] },
        { title: 'أنظمة ERP', items: ['Odoo', 'Microsoft Dynamics'] },
        { title: 'إدارة العملاء (CRM)', items: ['HubSpot', 'Zoho'] },
        { title: 'منصات التسويق', items: ['Meta', 'TikTok', 'Snapchat', 'Google Ads', 'LinkedIn', 'X'] },
        { title: 'التكامل والأتمتة', items: ['Zapier', 'Make', 'n8n', 'WhatsApp Business API'] },
        { title: 'الذكاء الاصطناعي', items: ['OpenAI', 'Anthropic', 'Telegram Bot API'] },
      ],
    },
    benefit: {
      h2: { text: 'ما تكسبه من خبرتنا في هذه الأدوات', acc: 'خبرتنا' },
      items: [
        {
          title: 'فريق واحد يعرف المنظومة كلها',
          text: 'المتجر والدفع والسحابة والنظام يعرفها الفريق نفسه، فيرى أثر أي تغيير في جزء على بقية الأجزاء.',
        },
        {
          title: 'الربط يتم داخل الفريق',
          text: 'ربط المتجر بالدفع والشحن والمحاسبة، أو النظام بالواتساب، ننفذه بأنفسنا، فلا تنتظر مورداً ثالثاً ولا تنسّق بين جهتين.',
        },
        {
          title: 'اختيار غير منحاز',
          text: 'نوصي بالأداة لأنها تناسب حجمك وميزانيتك وفريقك، ونشرح لك البدائل وسبب اختيارنا قبل أن تقرر.',
        },
      ],
    },
    close: {
      h2: { text: 'اختر التقنية المناسبة لمشروعك', acc: 'التقنية المناسبة' },
      text: 'في الجلسة المعمارية نراجع الأدوات التي تعمل عليها اليوم، ونقترح ما يبقى وما يتغير ولماذا. نرد خلال ٤ ساعات عمل.',
    },
  },
  en: {
    meta: {
      title: 'Platforms and technologies we build on | LUBB Integrated',
      description:
        'The commerce, payment, cloud, network, ERP, marketing and automation platforms we build on and integrate, with one team that knows them and picks what fits.',
    },
    hero: {
      h1: { text: 'The platforms and technologies we build on', acc: 'technologies' },
      lead: 'We work across commerce, payments, cloud, networks, ERP, marketing and automation. This is a list of the tools we build on and integrate for clients, not a list of certifications.',
      primary: 'Book an architecture session',
      secondary: { label: 'Browse the technologies', href: '#groups' },
    },
    why: {
      h2: { text: 'We choose technology after we understand the problem', acc: 'technology' },
      text: 'We are not tied to any one platform. For each project we choose what fits its size, budget and team, and we prefer stable tools that are widely used in Saudi Arabia, so they stay easy to run and develop later.',
    },
    groups: {
      h2: { text: 'Technologies by field', acc: 'field' },
      items: [
        { title: 'E-commerce platforms', items: ['Salla', 'Zid', 'Shopify', 'WooCommerce'] },
        { title: 'Payments', items: ['mada', 'STC Pay', 'Apple Pay', 'Tamara', 'Tabby', 'HyperPay', 'PayTabs'] },
        { title: 'Cloud', items: ['Microsoft Azure', 'AWS', 'Google Cloud'] },
        { title: 'Networks and security', items: ['Cisco', 'Aruba', 'MikroTik', 'Fortinet'] },
        { title: 'ERP', items: ['Odoo', 'Microsoft Dynamics'] },
        { title: 'CRM', items: ['HubSpot', 'Zoho'] },
        { title: 'Marketing platforms', items: ['Meta', 'TikTok', 'Snapchat', 'Google Ads', 'LinkedIn', 'X'] },
        { title: 'Integration and automation', items: ['Zapier', 'Make', 'n8n', 'WhatsApp Business API'] },
        { title: 'AI', items: ['OpenAI', 'Anthropic', 'Telegram Bot API'] },
      ],
    },
    benefit: {
      h2: { text: 'What our depth in these tools gives you', acc: 'depth' },
      items: [
        {
          title: 'One team that knows the whole stack',
          text: 'The store, payments, cloud and system are known by the same team, so it sees how a change in one part affects the rest.',
        },
        {
          title: 'Integration done in-house',
          text: 'Connecting the store to payments, shipping and accounting, or the system to WhatsApp, is work we do ourselves. No waiting on a third vendor, no coordinating between two.',
        },
        {
          title: 'A vendor-neutral choice',
          text: 'We recommend a tool because it fits your size, budget and team, and we explain the alternatives and our reasons before you decide.',
        },
      ],
    },
    close: {
      h2: { text: 'Choose the right technology for your project', acc: 'right technology' },
      text: 'In the architecture session we review the tools you run on today and propose what stays, what changes and why. We reply within 4 business hours.',
    },
  },
};
