// Company pages: /company/about (IA v2 §4.11), /company/contact (§4.12), /company/partners (§4.19).
// Proof or silence (PRODUCT.md): no founder names, team size, years, addresses, registration numbers, emails or
// official partner status. Partners = platforms and technologies we build on and integrate, not certified partnerships.

import type { Lang, AboutPage, ContactPage, PartnersPage } from '@/lib/site/types';

/* ------------------------------------------------------------------ about */

export const ABOUT: Record<Lang, AboutPage> = {
  ar: {
    meta: {
      title: 'من نحن: فريق رقمي واحد في الرياض | لُبّ المتكاملة',
      description:
        'لُبّ المتكاملة شركة سعودية في الرياض تبني موقعك وأنظمتك وأتمتتك وهويتك بفريق واحد وعقد واحد، وتشغّلها معك بعد الإطلاق. تعرّف على معنى الاسم وقيمنا وطريقة عملنا.',
    },
    hero: {
      h1: { text: 'لُبّ: نذهب إلى جوهر عملك', acc: 'جوهر' },
      lead: 'أغلب المنشآت توزّع عملها الرقمي على عدة جهات، فتضيع المسؤولية بينها ويدفع صاحب المنشأة ثمن كل فجوة. لُبّ شركة سعودية مقرها الرياض، فريق واحد يبني الموقع والأنظمة والأتمتة والبنية التحتية والهوية والمحتوى، ويشغّلها معك بمسؤولية واحدة.',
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
      text: 'لا نوزع مشروعك على موردين لا يعرف أحدهم الآخر، ولا نترك فريقك ينسخ البيانات بينهم. فريق واحد يصمم الهوية، ويبني الموقع والنظام والأتمتة، ويجهّز البنية التحتية، ثم يشغّل ذلك معك بعد الإطلاق. تتعامل مع جهة واحدة، بعقد واحد، تعرف كل جزء في منظومتك وكيف يتصل بالبقية.',
    },
    markets: {
      h2: { text: 'من الرياض إلى هولندا', acc: 'هولندا' },
      items: [
        {
          title: 'الرياض، المملكة العربية السعودية',
          text: 'مقرنا الرئيسي، ومنه نخدم الشركات في مختلف مدن المملكة. نعمل بالعربية أولاً، ونبني مع مراعاة متطلبات زاتكا ونظام حماية البيانات الشخصية.',
        },
        {
          title: 'هولندا',
          text: 'نخدم عملاءنا في هولندا بالإنجليزية عبر شريك من لُبّ يعيش ويعمل هناك، لا عبر مكتب.',
        },
      ],
    },
    guide: {
      h2: { text: 'كيف نعمل في لُبّ', acc: 'كيف نعمل' },
      items: [
        {
          title: 'ماذا تعني «المتكاملة» في اسم لُبّ المتكاملة؟',
          text: [
            'كلمة «المتكاملة» في اسم لُبّ المتكاملة تصف طريقة العمل لا عدد الخدمات. معناها العملي أن الموقع يرسل الطلب إلى نظام ERP، وأن النظام يصدر الفاتورة ويحدّث المخزون، وأن الأتمتة تنقل البيانات بين الأدوات دون نسخ يدوي، وأن الهوية نفسها تظهر في الموقع والنظام والإعلانات. كل جزء يُصمم وهو يعرف ما قبله وما بعده.',
            'التكامل لا يعني أن تأخذ الخدمات الثماني كلها. يمكن أن تبدأ مع لُبّ بخدمة واحدة، ويبنيها الفريق بحيث تتصل لاحقاً بما تضيفه، فلا تضطر إلى إعادة البناء حين تتوسع منشأتك.',
          ],
        },
        {
          title: 'كيف يسير المشروع من أول رسالة حتى الدعم الشهري؟',
          text: [
            'يبدأ المشروع مع لُبّ برسالة على واتساب تصف فيها ما يعطّل منشأتك، ونرد خلال ٤ ساعات عمل. ثم جلسة تخطيط عن بُعد خلال ٤٨ ساعة نفهم فيها أنظمتك الحالية وأين ينقطع الربط بينها، دون أن نسألك عن الميزانية قبلها. وخلال ٥ أيام عمل تستلم عرضاً مكتوباً بالنطاق والجدول والتكلفة، ولا يبدأ العمل قبل موافقتك عليه.',
            'بعد الموافقة يبني فريق لُبّ على مراحل، لكل مرحلة نطاق وتسليم تراه قبل الانتقال إلى ما بعدها، ويربط الأجزاء ويختبرها ضمن البناء نفسه. وبعد الإطلاق تختار أن تدير بنفسك، أو تأخذ خطة شهرية يتولى فيها الفريق نفسه التعديلات والدعم، وللأنظمة مستويات دعم شهرية بحسب ما تحتاجه.',
          ],
        },
        {
          title: 'كيف تعملون مع منشآت في مدن المملكة المختلفة؟',
          text: [
            'مقر لُبّ في الرياض، وطريقة العمل مبنية لتخدم المنشآت في أي مدينة بالمملكة. جلسة التخطيط تُعقد عن بُعد، والتواصل اليومي على واتساب، والتسليم على مراحل تراجعها أنت وفريقك أينما كنتم. لذلك لا يختلف مسار المشروع بين منشأة في الرياض وأخرى في مدينة غيرها.',
            'بعض الخدمات تحتاج حضوراً في المكان، مثل التصوير والإنتاج المرئي وأعمال الشبكات. تفاصيل هذه الخدمات ومواعيدها نتفق عليها في العرض المكتوب قبل أن يبدأ العمل.',
          ],
        },
        {
          title: 'ما دور شريك لُبّ في هولندا؟',
          text: [
            'تخدم لُبّ عملاءها في هولندا بالإنجليزية عبر شريك من لُبّ يعيش ويعمل هناك، لا عبر مكتب. ومن الأعمال المعروضة في صفحة أعمالنا موقع ثنائي اللغة لأطلس هولندا. أما عملاؤنا في المملكة فيتعاملون مع الفريق في الرياض مباشرة، وبالعربية أولاً.',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'أسئلة عن لُبّ', acc: 'لُبّ' },
      items: [
        {
          q: 'أين يقع مقر لُبّ المتكاملة؟',
          a: 'في الرياض، المملكة العربية السعودية. نخدم المنشآت في مختلف مدن المملكة، ونخدم عملاء في هولندا عبر شريك من لُبّ يعيش ويعمل هناك.',
        },
        {
          q: 'من يبني مشروعي فعلياً؟',
          a: 'الفريق نفسه الذي تتحدث معه: يصمم الهوية، ويبني الموقع والنظام والأتمتة، ويجهّز البنية التحتية، ثم يشغّل ذلك معك بعد الإطلاق. لا نحيلك إلى مورد آخر حين يحدث خطأ.',
        },
        {
          q: 'لماذا تكتبون وتصممون بالعربية أولاً؟',
          a: 'لأن عميل المنشأة السعودية يقرأ بالعربية أولاً، والموقع أو النظام المترجم من قالب إنجليزي يظهر فيه ذلك: اتجاه مكسور، وخطوط لا تناسب العربية، وعبارات لا يقولها أحد. نكتب النص العربي أصلاً لا ترجمةً، ونبني الواجهات من اليمين إلى اليسار من البداية، ثم نضيف الإنجليزية حين تحتاجها.',
        },
        {
          q: 'هل تعملون مع الشركات الصغيرة أم الكبيرة فقط؟',
          a: 'مع الحالتين. صفحة الحلول تعرض ثلاث حالات: شركات ناهضة تدار بين Excel وواتساب، ومتاجر إلكترونية، ومنشآت كبيرة بأنظمة قديمة. ونقترح النطاق بحجم منشأتك، لا أكبر منه.',
        },
        {
          q: 'هل يمكن أن نبدأ بمشروع صغير قبل الالتزام بمشروع أكبر؟',
          a: 'نعم. يمكن أن تبدأ بخدمة واحدة أو بمرحلة واحدة لها نطاق وتسليم واضحان، فترى طريقة عملنا ونتيجتها قبل أن تقرر ما بعدها.',
        },
        {
          q: 'ماذا يحدث إن تعطل شيء بعد الإطلاق؟',
          a: 'تتواصل مع الفريق نفسه الذي بناه، لا مع مورد جديد يحتاج أن يفهم المنظومة من الصفر. للمواقع خطط شهرية للتعديلات والدعم، ولنظام ERP ثلاثة مستويات دعم شهري، أعلاها مستوى الأولوية دون حد للساعات واستجابة خلال ٤ ساعات.',
        },
        {
          q: 'كيف أتحقق من أعمالكم قبل التواصل؟',
          a: 'صفحة الأعمال تعرض مشاريع سلّمناها لعملاء في المملكة وهولندا، بشاشات حقيقية من العمل نفسه. ولا ننشر أرقام أي مشروع قبل موافقة صاحبه.',
        },
        {
          q: 'بأي لغة نتواصل معكم؟',
          a: 'بالعربية أو الإنجليزية، كما تفضّل. نعمل بالعربية أولاً مع عملائنا في المملكة، ونخدم عملاءنا في هولندا بالإنجليزية.',
        },
      ],
    },
    close: {
      h2: { text: 'تحدث مع الفريق الذي سيبني منظومتك', acc: 'الفريق' },
      text: 'اكتب لنا على واتساب ما الذي يعطّل عمل منشأتك اليوم. نرد خلال ٤ ساعات عمل، ونجلس معك في جلسة تخطيط خلال ٤٨ ساعة.',
    },
  },
  en: {
    meta: {
      title: 'About LUBB: one digital team in Riyadh | LUBB Integrated',
      description:
        'LUBB Integrated is a Saudi company in Riyadh that builds your website, systems, automation and brand with one team and one contract, then runs them with you.',
    },
    hero: {
      h1: { text: 'LUBB: we go to the core of your business', acc: 'core' },
      lead: 'Most businesses spread their digital work across several vendors, so accountability falls between them and the owner pays for every gap. LUBB is a Saudi company based in Riyadh: one team that builds the website, systems, automation, infrastructure, brand and content, and runs them with you under one point of accountability.',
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
      text: 'We do not spread your project across vendors who have never met, or leave your team copying data between them. One team designs the brand, builds the website, the system and the automation, sets up the infrastructure, then runs it all with you after launch. You deal with one party, under one contract, that knows every part of your system and how it connects.',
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
          text: 'We serve clients in the Netherlands in English through a LUBB partner who lives and works there, not through an office.',
        },
      ],
    },
    guide: {
      h2: { text: 'How we work at LUBB', acc: 'How we work' },
      items: [
        {
          title: 'What does “Integrated” mean in LUBB Integrated?',
          text: [
            'The word “Integrated” in LUBB Integrated describes how we work, not how many services we offer. In practice it means the website sends the order to the ERP, the ERP issues the invoice and updates stock, automation moves data between tools without copy and paste, and the same brand appears on the website, in the system and in the ads. Each part is designed knowing what comes before and after it.',
            'Integration does not mean taking all eight services. You can start with LUBB on a single service, and the team builds it so it connects later to whatever you add, so you do not have to rebuild when your business grows.',
          ],
        },
        {
          title: 'How does a project run, from first message to monthly support?',
          text: [
            'A project with LUBB starts with a WhatsApp message describing what is slowing your business down, and we reply within 4 business hours. Then comes a remote planning session within 48 hours, where we learn your current systems and where the links between them break, without asking for your budget first. Within 5 working days you receive a written proposal with scope, schedule and cost, and work does not start until you approve it.',
            'Once approved, the LUBB team builds in phases, each with a scope and deliverable you see before moving on, and connects and tests the parts as part of the build itself. After launch you choose to run it yourself, or take a monthly plan where the same team handles changes and support, with monthly support levels for systems depending on what you need.',
          ],
        },
        {
          title: 'How do you work with businesses in different Saudi cities?',
          text: [
            'LUBB is based in Riyadh, and the way we work is built to serve businesses in any city in the Kingdom. The planning session is held remotely, day-to-day contact runs on WhatsApp, and delivery comes in phases that you and your team review wherever you are. So a project runs the same way for a business in Riyadh as for one in any other city.',
            'Some services need someone on site, such as photography, video production and network work. The details and dates for those services are agreed in the written proposal before work starts.',
          ],
        },
        {
          title: 'What does the LUBB partner in the Netherlands do?',
          text: [
            'LUBB serves clients in the Netherlands in English through a LUBB partner who lives and works there, not through an office. The work shown on our case studies page includes a bilingual website for Atlas Holland. Clients in Saudi Arabia deal directly with the team in Riyadh, in Arabic first.',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'Questions about LUBB', acc: 'LUBB' },
      items: [
        {
          q: 'Where is LUBB Integrated based?',
          a: 'In Riyadh, Saudi Arabia. We serve businesses across the Kingdom, and clients in the Netherlands through a LUBB partner who lives and works there.',
        },
        {
          q: 'Who actually builds my project?',
          a: 'The same team you talk to: it designs the brand, builds the website, the system and the automation, sets up the infrastructure, then runs it with you after launch. We never pass you to another vendor when something goes wrong.',
        },
        {
          q: 'Why do you write and design in Arabic first?',
          a: 'Because a Saudi business’s customers read Arabic first, and a website or system translated from an English template shows it: broken direction, type that does not suit Arabic, phrases nobody actually says. We write the Arabic as the original, not a translation, build interfaces right-to-left from the start, then add English when you need it.',
        },
        {
          q: 'Do you work with small companies or only large ones?',
          a: 'Both. The solutions page covers three cases: scale-ups run between Excel and WhatsApp, online stores, and established companies on legacy systems. We propose a scope at your size, not beyond it.',
        },
        {
          q: 'Can we start with a small project before committing to a larger one?',
          a: 'Yes. You can start with one service, or one phase with a clear scope and deliverable, and see how we work and what it produces before you decide on the next step.',
        },
        {
          q: 'What happens if something breaks after launch?',
          a: 'You contact the same team that built it, not a new vendor who has to learn the system from scratch. Websites have monthly plans for changes and support, and the ERP has three monthly support levels, the highest being Priority with no hour cap and a response within 4 hours.',
        },
        {
          q: 'How can I check your work before getting in touch?',
          a: 'The case studies page shows projects we delivered for clients in Saudi Arabia and the Netherlands, with real screens from the work itself. We do not publish any project’s figures before its owner approves.',
        },
        {
          q: 'Which language do we work in?',
          a: 'Arabic or English, as you prefer. We work in Arabic first with clients in Saudi Arabia, and serve our clients in the Netherlands in English.',
        },
      ],
    },
    close: {
      h2: { text: 'Talk to the team that will build your system', acc: 'team' },
      text: 'Tell us on WhatsApp what is slowing your business down today. We reply within 4 business hours and hold a planning session with you within 48 hours.',
    },
  },
};

/* ------------------------------------------------------------------ contact */

export const CONTACT: Record<Lang, ContactPage> = {
  ar: {
    meta: {
      title: 'تواصل معنا على واتساب | لُبّ المتكاملة',
      description:
        'اكتب لنا على واتساب ما الذي يعطّل عمل منشأتك. نرد خلال ٤ ساعات عمل، ونعقد معك جلسة تخطيط خلال ٤٨ ساعة، وتستلم عرضاً مكتوباً لمشروعك خلال ٥ أيام عمل.',
    },
    h1: { text: 'أخبرنا ما الذي يعطّل عملك', acc: 'يعطّل' },
    lead: 'واتساب أسهل طريق إلينا: اكتب لنا ما الذي يبطئ منشأتك اليوم، ونرد خلال ٤ ساعات عمل. وإن كنت تفضّل النموذج، اترك بياناتك ونتواصل معك على واتساب أو البريد في المدة نفسها.',
    next: {
      h2: { text: 'ما يحدث بعد رسالتك', acc: 'رسالتك' },
      steps: [
        { title: 'رد خلال ٤ ساعات عمل', text: 'نقرأ رسالتك على واتساب أو طلبك من النموذج، ونرد عليك لنحدد موعد جلسة التخطيط.' },
        { title: 'جلسة تخطيط خلال ٤٨ ساعة', text: 'نفهم أنظمتك الحالية وأين ينقطع الربط بينها، ونرسم معك المنظومة التي تحتاجها.' },
        { title: 'عرض مكتوب خلال ٥ أيام عمل', text: 'خطة بأجزاء المنظومة ومراحلها وتكلفتها، ثم تقرر.' },
      ],
    },
    faq: {
      h2: { text: 'أسئلة قبل التواصل', acc: 'التواصل' },
      items: [
        {
          q: 'كيف أبدأ التواصل معكم؟',
          a: 'واتساب. اكتب لنا ما الذي يعطّل عملك، ونرد خلال ٤ ساعات عمل لنحدد جلسة التخطيط. وإن كنت تفضّل النموذج، نتواصل معك على واتساب أو البريد في المدة نفسها.',
        },
        {
          q: 'هل يلزمني أن أعرف الخدمة التي أحتاجها قبل التواصل؟',
          a: 'لا. صف المشكلة كما تراها، ويمكنك اختيار «لست متأكداً بعد» في النموذج. في جلسة التخطيط نحدد معك الخدمات التي تحتاجها ومن أين تبدأ.',
        },
        {
          q: 'هل تعرضون أسعاركم على الموقع؟',
          a: 'لا. نبني لكل منشأة ما تحتاجه، فالتكلفة تُحسب بعد أن نفهم النطاق في جلسة التخطيط. لهذا لا نسأل عن الميزانية في النموذج، وتجد التكلفة مفصلة في العرض المكتوب.',
        },
        {
          q: 'في أي مدن ودول تعملون؟',
          a: 'مقرنا الرياض، ونخدم الشركات في مختلف مدن المملكة، ويمكن أن تتم الجلسة عن بُعد. ونخدم عملاء في هولندا عبر شريك من لُبّ يعيش ويعمل هناك.',
        },
        {
          q: 'ماذا أجهّز للجلسة؟',
          a: 'لا يلزمك مستند جاهز. يكفي أن تعرف كيف تعمل منشأتك اليوم: الأنظمة والأدوات التي تستخدمونها، وأين يضيع الوقت، وما الذي تريد أن يتغير. وإن كانت لديك ملفات أو شاشات توضح ذلك فأحضرها.',
        },
        {
          q: 'هل الجلسة الأولى مجانية؟',
          a: 'جلسة التخطيط الأولى لا تُلزمك بشيء. هدفها أن نفهم وضعك ونرسم المنظومة، ثم تقرر بعد استلام العرض المكتوب.',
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
      title: 'Contact us on WhatsApp | LUBB Integrated',
      description:
        'Tell us on WhatsApp what is slowing your business down. We reply within 4 business hours, hold a planning session within 48 hours and send a proposal in 5 days.',
    },
    h1: { text: 'Tell us what is slowing you down', acc: 'slowing you down' },
    lead: 'WhatsApp is the easiest way to reach us: tell us what is holding your business back today, and we reply within 4 business hours. If you prefer the form, leave your details and we contact you on WhatsApp or email within the same time.',
    next: {
      h2: { text: 'What happens after your message', acc: 'your message' },
      steps: [
        { title: 'A reply within 4 business hours', text: 'We read your WhatsApp message or form request and reply to set the planning session.' },
        { title: 'A planning session within 48 hours', text: 'We learn your current systems and where the links between them break, and map the system you need with you.' },
        { title: 'A written proposal within 5 working days', text: 'A plan with the parts of your system, its phases and its cost. Then you decide.' },
      ],
    },
    faq: {
      h2: { text: 'Questions before you get in touch', acc: 'get in touch' },
      items: [
        {
          q: 'How do I get started?',
          a: 'WhatsApp. Tell us what is slowing your business down and we reply within 4 business hours to set the planning session. If you prefer the form, we contact you on WhatsApp or email within the same time.',
        },
        {
          q: 'Do I need to know which service I need before I get in touch?',
          a: 'No. Describe the problem as you see it; the form even lets you choose “Not sure yet”. In the planning session we work out with you which services you need and where to start.',
        },
        {
          q: 'Do you publish your prices?',
          a: 'No. We build what each business needs, so cost is set once we understand the scope in the planning session. That is why the form does not ask for a budget, and why the written proposal spells out the cost.',
        },
        {
          q: 'Which cities and countries do you work in?',
          a: 'We are based in Riyadh and serve companies across Saudi Arabia, and sessions can take place remotely. We serve clients in the Netherlands through a LUBB partner who lives and works there.',
        },
        {
          q: 'What should I prepare for the session?',
          a: 'No document is needed. It is enough to know how your business runs today: the systems and tools you use, where time gets lost, and what you want to change. If you have files or screens that show this, bring them.',
        },
        {
          q: 'Is the first session free?',
          a: 'The first planning session carries no commitment. Its purpose is to understand your situation and map the system; you decide after you receive the written proposal.',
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
        'متجر ودفع وشحن ومحاسبة على منصات لا تتصل ببعض؟ هذه المنصات التي يبني عليها فريقنا في الرياض ويربطها: سلة وزد والدفع والسحابة وأنظمة ERP والتسويق والأتمتة.',
    },
    hero: {
      h1: { text: 'المنصات والتقنيات التي نبني عليها', acc: 'التقنيات' },
      lead: 'كل منصة تعمل وحدها، وفريقك يربط بينها بالنسخ واللصق. هذه الأدوات التي نبني عليها ونربطها ببعض لعملائنا في المتاجر والدفع والسحابة والشبكات وأنظمة ERP والتسويق والأتمتة، وهي قائمة خبرة عملية لا قائمة شهادات أو اعتمادات.',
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
    faq: {
      h2: { text: 'أسئلة عن التقنيات', acc: 'التقنيات' },
      items: [
        {
          q: 'هل تعملون بهذه الأدوات فقط؟',
          a: 'لا. القائمة تعرض الأدوات التي بنينا عليها وربطناها لعملائنا، لا حدود ما نعمل به. إن كانت منشأتك تستخدم أداة أخرى، نراجعها في جلسة التخطيط ونخبرك بوضوح إن كان الربط بها ممكناً وما الذي يتطلبه.',
        },
        {
          q: 'هل تستطيعون العمل على نظامنا الحالي بدل استبداله؟',
          a: 'نبدأ دائماً بمراجعة ما لديك. قد يكون الأنسب تطوير النظام الحالي أو ربطه بالموقع والمتجر وواتساب عبر خدمة الأتمتة، وقد يكون الاستبدال أوفر على المدى البعيد. نقترح ما يبقى وما يتغير، ونشرح السبب قبل أن تقرر.',
        },
        {
          q: 'هل أنتم شركاء معتمدون لهذه المنصات؟',
          a: 'هذه قائمة خبرة عملية، لا قائمة شهادات أو اعتمادات. نذكر المنصات التي نبني عليها ونربطها، ولا نصف أنفسنا بشريك معتمد لأي منها.',
        },
        {
          q: 'لماذا WhatsApp Business API وليس أدوات واتساب غير الرسمية؟',
          a: 'لأن الأدوات غير الرسمية التي تشغّل رقماً عادياً آلياً تخالف شروط واتساب، وقد يُحظر الرقم بسببها فتخسر محادثات عملائك. WhatsApp Business API هي الطريقة الرسمية لربط واتساب بالأنظمة، وتعمل وفق قواعد واتساب للقوالب والموافقات، وعليها نبني الربط في خدمة الأتمتة.',
        },
        {
          q: 'هل تساعدوننا في اختيار بوابة الدفع؟',
          a: 'نعم. نشرح الفرق بين خيارات الدفع المتاحة، مثل مدى وApple Pay وSTC Pay، وخدمات الدفع بالتقسيط مثل تمارا وتابي، وما يناسب متجرك ونوع عملائك، ثم نربط البوابة التي تختارها بالمتجر والمحاسبة.',
        },
        {
          q: 'هل لهذه المنصات رسوم منفصلة؟',
          a: 'بعض المنصات لها رسوم أو اشتراكات تُدفع لها مباشرة، مثل رسوم منصة المتجر أو ميزانية الإعلانات. نوضح هذه التكاليف في جلسة التخطيط قبل أن تقرر، ويحدد العرض المكتوب ما يشمله عملنا.',
        },
      ],
    },
    close: {
      h2: { text: 'اختر التقنية المناسبة لمشروعك', acc: 'التقنية المناسبة' },
      text: 'أخبرنا على واتساب بالأدوات التي تعمل عليها اليوم وأين تتعطل. نرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط نراجع فيها أدواتك، ونقترح ما يبقى وما يتغير ولماذا.',
    },
  },
  en: {
    meta: {
      title: 'Platforms and technologies we build on | LUBB Integrated',
      description:
        'Store, payments, shipping and accounting on platforms that do not talk to each other? The platforms our Riyadh team builds on and connects, from Salla to ERP.',
    },
    hero: {
      h1: { text: 'The platforms and technologies we build on', acc: 'technologies' },
      lead: 'Each platform works on its own, and your team links them by copy and paste. These are the tools we build on and connect for clients across commerce, payments, cloud, networks, ERP, marketing and automation: a list of hands-on experience, not a list of certifications.',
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
    faq: {
      h2: { text: 'Questions about the technologies', acc: 'technologies' },
      items: [
        {
          q: 'Do you only work with these tools?',
          a: 'No. The list shows tools we have built on and connected for clients, not the limit of what we work with. If your business uses another tool, we review it in the planning session and tell you plainly whether connecting to it is possible and what it takes.',
        },
        {
          q: 'Can you work with our existing system instead of replacing it?',
          a: 'We always start by reviewing what you have. The better path may be to develop your current system or connect it to the website, store and WhatsApp through our automation service, or replacing it may cost less over time. We propose what stays and what changes, and explain why before you decide.',
        },
        {
          q: 'Are you a certified partner of these platforms?',
          a: 'This is a list of hands-on experience, not of certifications. We name the platforms we build on and connect, and we do not describe ourselves as a certified partner of any of them.',
        },
        {
          q: 'Why the WhatsApp Business API and not unofficial WhatsApp tools?',
          a: 'Because unofficial tools that automate an ordinary number break WhatsApp’s terms, and the number can be banned, taking your customer conversations with it. The WhatsApp Business API is the official way to connect WhatsApp to your systems, works within WhatsApp’s rules for templates and approvals, and is what our automation service builds on.',
        },
        {
          q: 'Can you help us choose a payment gateway?',
          a: 'Yes. We explain the difference between the payment options available, such as mada, Apple Pay and STC Pay, and instalment services such as Tamara and Tabby, and what suits your store and your customers, then connect the gateway you choose to the store and accounting.',
        },
        {
          q: 'Do these platforms charge their own fees?',
          a: 'Some platforms have fees or subscriptions paid to them directly, such as the store platform’s fees or the ad budget. We explain those costs in the planning session before you decide, and the written proposal sets what our work covers.',
        },
      ],
    },
    close: {
      h2: { text: 'Choose the right technology for your project', acc: 'right technology' },
      text: 'Tell us on WhatsApp which tools you run on today and where they break down. We reply within 4 business hours to set a planning session where we review your tools and propose what stays, what changes and why.',
    },
  },
};
