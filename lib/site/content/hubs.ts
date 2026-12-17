// Hub pages: /services (IA v2 §4.2), /solutions (§4.15) and /case-studies (§4.9 header and close).
// Proof or silence (PRODUCT.md): no clients, figures or claims that are not real and approved.

import type { Lang, HubPage, CaseHub } from '@/lib/site/types';

/* ------------------------------------------------------------------ services hub */

export const SERVICES_HUB: Record<Lang, HubPage> = {
  ar: {
    meta: {
      title: 'خدمات المواقع وأنظمة ERP والأتمتة والسحابة | لُبّ المتكاملة',
      description:
        'جهة للموقع وأخرى للنظام وثالثة للتسويق؟ ثماني خدمات يبنيها فريق واحد في الرياض ويربطها ويشغّلها معك: مواقع وERP وأتمتة وسحابة وهوية وتسويق وإنتاج مرئي وتصوير.',
    },
    hero: {
      h1: { text: 'ثماني خدمات تعمل كمنظومة واحدة', acc: 'منظومة واحدة' },
      lead: 'جهة للموقع، وأخرى للنظام، وثالثة للتسويق، ولا أحد يرى الصورة كاملة. هنا ثماني خدمات يبنيها فريق واحد ويربطها ببعض ويشغّلها معك: اختر الأقرب للمشكلة التي تعطّلك اليوم، أو ابدأ من نوع منشأتك في صفحة الحلول.',
      secondary: { label: 'تصفّح الخدمات', href: '#list' },
    },
    method: {
      h2: { text: 'منهجية واحدة لكل الخدمات', acc: 'منهجية واحدة' },
      steps: [
        { title: 'نشخّص قبل أن نبني', text: 'جلسة تخطيط نفهم فيها كيف تعمل منشأتك، وأنظمتك الحالية، وأين ينقطع الربط بينها، قبل أي اقتراح.' },
        { title: 'نرسم المنظومة', text: 'خطة مكتوبة تبيّن الأجزاء التي تحتاجها، وكيف يتصل كل جزء بالآخر، وبأي ترتيب نبنيها.' },
        { title: 'نبني على مراحل', text: 'كل مرحلة لها نطاق وتسليم واضحان، فترى النتيجة قبل أن ننتقل إلى ما بعدها.' },
        { title: 'نربط ونختبر', text: 'ربط الموقع بالنظام والأتمتة جزء من البناء نفسه، لا خطوة تُترك للنهاية أو لمورد آخر.' },
        { title: 'نشغّل معك بعد الإطلاق', text: 'الفريق الذي بنى المنظومة يبقى مسؤولاً عن تشغيلها وتطويرها، فلا تبحث عمّن يصلحها.' },
      ],
    },
    compare: {
      h2: { text: 'لُبّ مقابل تعدد الموردين', acc: 'تعدد الموردين' },
      cols: ['لُبّ', 'عدة موردين'],
      rows: [
        ['العقود', 'عقد واحد بنطاق واضح', 'عقد لكل مورد، وفجوات بين النطاقات'],
        ['المسؤولية', 'جهة واحدة مسؤولة عن النتيجة كاملة', 'كل مورد مسؤول عن جزئه، والخلل بينهم لا يملكه أحد'],
        ['ربط الأنظمة', 'يُصمم من البداية ويبنيه الفريق نفسه', 'يُترك للنهاية، أو ينسخه فريقك يدوياً، أو يحتاج مورداً إضافياً'],
        ['الهوية والمحتوى', 'نظام بصري واحد في الموقع والنظام والإعلانات', 'كل جهة تفسّر الهوية بطريقتها'],
        ['التنسيق', 'يتم داخل فريقنا', 'يقع على فريقك بين الموردين'],
        ['التخصص', 'فريق واحد يغطي الخدمات الثماني ويعرف كيف تتصل', 'قد تجد مورداً أعمق في تخصص واحد بعينه'],
      ],
    },
    guide: {
      h2: { text: 'كيف تختار الخدمة المناسبة لمنشأتك', acc: 'الخدمة المناسبة' },
      lead: 'إجابات مختصرة عن الأسئلة التي يطرحها أصحاب المنشآت قبل أن يقرروا من أين يبدؤون.',
      items: [
        {
          title: 'كيف أعرف أي خدمة أحتاجها أولاً؟',
          text: [
            'اختيار الخدمة الأولى يبدأ من المشكلة التي تكلّف منشأتك أكثر اليوم، لا من الخدمة الأكثر رواجاً. إن كان العملاء لا يجدونك أو لا يفهمون ما تقدمه، فالبداية غالباً من الموقع أو الهوية. وإن كان فريقك يضيع ساعات في نسخ الطلبات والفواتير بين الملفات، فالبداية من نظام ERP أو الأتمتة. وإن كانت الخوادم والشبكات تتعطل أو لا يعرف أحد أين تُحفظ البيانات، فالبداية من البنية التحتية والسحابة.',
            'لست مضطراً لأن تعرف الإجابة قبل التواصل مع لُبّ. في جلسة التخطيط نسأل عن طريقة البيع والتوريد والفوترة وأين يضيع الوقت، ثم نقترح نقطة بداية واحدة وترتيباً لما بعدها، ويصلك ذلك في عرض مكتوب خلال ٥ أيام عمل.',
          ],
        },
        {
          title: 'موقع أم نظام أم أتمتة: بماذا أبدأ؟',
          text: [
            'الموقع والنظام والأتمتة تحل ثلاث مشكلات مختلفة. الموقع يجلب العميل ويشرح له ما تقدمه ويحوّله إلى محادثة أو طلب. ونظام ERP يرتّب ما يحدث بعد الطلب: المبيعات والمخزون والفواتير والمالية في مكان واحد. والأتمتة تنقل البيانات بين الأدوات التي تستخدمها، فلا ينسخ فريقك الطلب نفسه ثلاث مرات.',
            'قاعدة عملية للاختيار بين الموقع والنظام والأتمتة: إذا كانت الطلبات قليلة والعمل الداخلي منظماً، فابدأ بالموقع. وإذا كانت الطلبات تصل لكنها تضيع بين واتساب وExcel، فابدأ بالنظام. وإذا كانت لديك أدوات جيدة لا تتصل ببعض، فقد تكفي خدمة الأتمتة دون نظام جديد. وفي الحالات الثلاث نصمم الجزء الأول بحيث يتصل لاحقاً بما يأتي بعده.',
          ],
        },
        {
          title: 'لماذا فريق واحد لكل الخدمات بدل مورد متخصص لكل خدمة؟',
          text: [
            'المورد المتخصص في خدمة واحدة قد يتعمق في مجاله أكثر، ونذكر ذلك بوضوح في المقارنة أعلاه. لكن أكثر المشكلات التي تعطّل المنشآت لا تقع داخل خدمة واحدة، بل بين خدمتين: موقع لا يرسل الطلبات إلى النظام، أو حملة إعلانية لا يُعرف أي طلب جاء منها، أو هوية تظهر بشكل مختلف في كل منصة.',
            'حين يبني فريق لُبّ الأجزاء كلها، يُصمَّم الربط بينها من البداية بدل أن يُضاف في النهاية، ويبقى طرف واحد مسؤولاً حين يتعطل شيء. وتتعامل منشأتك مع عقد واحد ونقطة تواصل واحدة، بدل أن يقع التنسيق بين الموردين على فريقك.',
          ],
        },
        {
          title: 'هل يمكن تنفيذ مشروع يجمع متجراً ونظام ERP وواتساب معاً؟',
          text: [
            'المشاريع المجمّعة أوضح مثال على العمل كمنظومة واحدة. مثال شائع: متجر على سلة أو زد أو متجر مخصص، يرسل كل طلب إلى نظام ERP فيُخصم من المخزون وتصدر الفاتورة الإلكترونية، ثم يصل العميل تحديث بحالة طلبه على واتساب عبر WhatsApp Business API الرسمية، دون أن ينسخ أحد من فريقك شيئاً بيده.',
            'مشروع المتجر والنظام وواتساب لا يُبنى دفعة واحدة. نقسمه إلى مراحل لكل منها نطاق وتسليم: نبدأ عادة بالجزء الذي يوقف العمل اليوم، ثم نضيف الربط والأتمتة. ويحدد العرض المكتوب ترتيب المراحل ومدة كل منها وتكلفتها قبل أن يبدأ العمل.',
          ],
        },
        {
          title: 'هل أستطيع أن أبدأ بخدمة واحدة وأضيف غيرها لاحقاً؟',
          text: [
            'البدء بخدمة واحدة طريق طبيعي، ولا يلزمك أخذ الخدمات الثماني. يمكن أن تبدأ بموقع أو بهوية أو بوحدات قليلة من نظام ERP، ثم تضيف الأتمتة أو التسويق حين يكون الأساس جاهزاً. الفرق مع لُبّ أن الفريق يعرف من اليوم الأول ما قد تحتاجه لاحقاً، فيبني الجزء الأول بطريقة لا تضطرك إلى هدمه حين تتوسع.',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'أسئلة عن الخدمات', acc: 'الخدمات' },
      items: [
        {
          q: 'ما الفرق بين الخدمات والباقات؟',
          a: 'الخدمات هي المجالات الثماني التي نعمل فيها. الباقات نطاقات مسمّاة داخل أربع منها: المواقع والمتاجر، ونظام ERP، والتسويق، والهوية، وتجدها كلها في صفحة «الباقات» بما تشمله ومدة تسليمها. أما الأتمتة والسحابة والإنتاج المرئي والتصوير فنحدد نطاقها وتكلفتها حسب المشروع بعد جلسة التخطيط.',
        },
        {
          q: 'كم يستغرق تنفيذ المشروع؟',
          a: 'يختلف حسب الخدمة والنطاق. في المواقع مثلاً تتراوح مدة التسليم من ٥–٧ أيام لصفحة الهبوط إلى ٣٥–٥٠ يوماً للمتجر الإلكتروني. والمشاريع التي تجمع أكثر من خدمة تُقسم إلى مراحل، ويحدد العرض المكتوب مدة كل مرحلة.',
        },
        {
          q: 'هل تعملون على أنظمتنا الحالية أم تبنون كل شيء من جديد؟',
          a: 'نبدأ بمراجعة ما لديك في جلسة التخطيط، ثم نقترح ما يبقى وما يتغير ولماذا. أحياناً يكفي ربط الأدوات الحالية ببعض عبر خدمة الأتمتة، وأحياناً يكون الاستبدال أوفر على المدى البعيد، ونشرح السبب في الحالتين.',
        },
        {
          q: 'هل تنقلون بياناتنا من Excel أو من نظام قديم؟',
          a: 'نعم، نقل البيانات جزء من بناء النظام. نرتّب البيانات الحالية ونراجعها معك قبل النقل، لأن نقل بيانات غير مرتبة ينقل المشكلة نفسها إلى النظام الجديد. وحجم البيانات ومقدار المراجعة من العوامل التي تحدد التكلفة.',
        },
        {
          q: 'هل تبنون بالعربية والإنجليزية؟',
          a: 'نعم. نكتب ونصمم بالعربية أولاً، بواجهات مبنية من اليمين إلى اليسار من البداية وخطوط تناسب العربية، ونضيف الإنجليزية حين تحتاجها. وينطبق ذلك على الموقع والنظام والهوية والمحتوى.',
        },
        {
          q: 'ماذا يحدث بعد الإطلاق؟',
          a: 'الفريق نفسه يبقى معك. للمواقع خطط شهرية للتعديلات والمحتوى وتحسين الظهور في محركات البحث، أو تدير موقعك بنفسك من لوحة التحكم. ولنظام ERP ثلاثة مستويات دعم: أساسي بـ٨ ساعات شهرياً، وقياسي بـ٢٠ ساعة، وأولوية دون حد للساعات واستجابة خلال ٤ ساعات.',
        },
        {
          q: 'هل تراعون متطلبات زاتكا ونظام حماية البيانات الشخصية؟',
          a: 'نبني أنظمة الفوترة مع مراعاة متطلبات المرحلة الثانية من الفوترة الإلكترونية، ونراعي نظام حماية البيانات الشخصية في طريقة جمع البيانات وحفظها وصلاحيات الوصول إليها. والتسجيل في منصة فاتورة خطوة خاصة بكل منشأة، ونرافقك فيها.',
        },
      ],
    },
    close: {
      h2: { text: 'لست متأكداً من أين تبدأ؟', acc: 'من أين تبدأ' },
      text: 'لست مضطراً لأخذ الخدمات كلها. اكتب لنا على واتساب ما الذي يبطئ عملك اليوم، ونرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط نختار فيها معك نقطة البداية، وكيف يتصل ما تبنيه اليوم بما تحتاجه لاحقاً.',
    },
  },
  en: {
    meta: {
      title: 'Websites, ERP, automation and cloud services | LUBB Integrated',
      description:
        'One vendor for the website, another for the system, a third for marketing? Eight services built, connected and run by one team in Riyadh, from ERP to photography.',
    },
    hero: {
      h1: { text: 'Eight services that work as one system', acc: 'one system' },
      lead: 'One vendor for the website, another for the system, a third for marketing, and nobody sees the whole picture. Here are the eight services one team builds, connects and runs with you: pick the one closest to the problem slowing you down today, or start from your type of business on the solutions page.',
      secondary: { label: 'Browse the services', href: '#list' },
    },
    method: {
      h2: { text: 'One method for every service', acc: 'One method' },
      steps: [
        { title: 'Diagnose before we build', text: 'A planning session to understand how your business runs, your current systems and where the links between them break, before any proposal.' },
        { title: 'Map the system', text: 'A written plan showing the parts you need, how each connects to the others, and the order we build them in.' },
        { title: 'Build in phases', text: 'Each phase has a clear scope and deliverable, so you see the result before we move on.' },
        { title: 'Connect and test', text: 'Connecting the website, the system and the automation is part of the build itself, not a step left for the end or for another vendor.' },
        { title: 'Run it with you after launch', text: 'The team that built the system stays responsible for running and developing it, so you are never hunting for someone to fix it.' },
      ],
    },
    compare: {
      h2: { text: 'LUBB versus juggling several vendors', acc: 'several vendors' },
      cols: ['LUBB', 'Several vendors'],
      rows: [
        ['Contracts', 'One contract with a clear scope', 'One contract per vendor, with gaps between scopes'],
        ['Accountability', 'One party answers for the whole result', 'Each vendor answers for its own part, and nobody owns the gaps between them'],
        ['System integration', 'Designed from the start and built by the same team', 'Left to the end, copied by hand by your team, or handed to yet another vendor'],
        ['Brand and content', 'One visual system across website, software and ads', 'Each vendor interprets the brand its own way'],
        ['Coordination', 'Handled inside our team', 'Falls on your team, between vendors'],
        ['Specialisation', 'One team covering all eight services and how they connect', 'You may find a vendor that goes deeper in one single field'],
      ],
    },
    guide: {
      h2: { text: 'How to choose the right service for your business', acc: 'right service' },
      lead: 'Short answers to the questions business owners ask before they decide where to start.',
      items: [
        {
          title: 'How do I know which service I need first?',
          text: [
            'Choosing the first service starts from the problem that costs your business most today, not from the most popular service. If customers cannot find you or do not understand what you offer, the start is usually the website or the brand. If your team loses hours copying orders and invoices between files, the start is an ERP system or automation. If servers and networks keep failing, or nobody knows where the data is kept, the start is infrastructure and cloud.',
            'You do not need the answer before you contact LUBB. In the planning session we ask how you sell, source and invoice, and where time gets lost, then propose one starting point and an order for what follows. You receive it in a written proposal within 5 working days.',
          ],
        },
        {
          title: 'Website, system or automation: which comes first?',
          text: [
            'A website, an ERP system and automation solve three different problems. The website brings the customer in, explains what you offer and turns the visit into a conversation or an order. The ERP system organises what happens after the order: sales, stock, invoices and finance in one place. Automation moves data between the tools you already use, so your team does not copy the same order three times.',
            'A practical rule for choosing between website, system and automation: if orders are few and the back office is in order, start with the website. If orders arrive but get lost between WhatsApp and Excel, start with the system. If you have good tools that do not talk to each other, our automation service may be enough without a new system. In all three cases we design the first part so it connects later to what comes next.',
          ],
        },
        {
          title: 'Why one team for every service instead of a specialist vendor for each?',
          text: [
            'A vendor that does one service may go deeper in that field, and we say so openly in the comparison above. But most of the problems that hold businesses back do not sit inside one service. They sit between two: a website that does not send orders to the system, an ad campaign nobody can link to an order, a brand that looks different on every platform.',
            'When the LUBB team builds every part, the links between them are designed from the start instead of bolted on at the end, and one party stays accountable when something breaks. Your business deals with one contract and one point of contact, instead of your team coordinating between vendors.',
          ],
        },
        {
          title: 'Can one project combine a store, an ERP and WhatsApp?',
          text: [
            'Combined projects are the clearest example of working as one system. A common case: a store on Salla, Zid or a custom build sends every order to the ERP, which takes it out of stock and issues the e-invoice, and the customer then gets an order update on WhatsApp through the official WhatsApp Business API, without anyone on your team copying anything by hand.',
            'A store, ERP and WhatsApp project is not built in one go. We split it into phases, each with its own scope and deliverable: we usually start with the part that is stopping work today, then add the integration and automation. The written proposal sets the order of the phases, the duration of each and its cost before any work starts.',
          ],
        },
        {
          title: 'Can I start with one service and add others later?',
          text: [
            'Starting with one service is a normal path, and you do not have to take all eight. You can begin with a website, a brand or a few ERP modules, then add automation or marketing once the foundation is ready. The difference with LUBB is that the team knows from day one what you may need later, so the first part is built in a way that does not have to be torn down when you grow.',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'Questions about our services', acc: 'our services' },
      items: [
        {
          q: 'What is the difference between services and packages?',
          a: 'Services are the eight fields we work in. Packages are named scopes inside four of them: websites and online stores, ERP, marketing and brand, all listed on the Packages page with what each includes and its delivery window. Automation, cloud, video and photography are scoped and priced per project after the planning session.',
        },
        {
          q: 'How long does a project take?',
          a: 'It depends on the service and the scope. For websites, delivery ranges from 5–7 days for a landing page to 35–50 days for an online store. Projects that combine several services are split into phases, and the written proposal sets the duration of each one.',
        },
        {
          q: 'Do you work on our current systems or build everything from scratch?',
          a: 'We start by reviewing what you have in the planning session, then propose what stays, what changes and why. Sometimes connecting your current tools through our automation service is enough; sometimes replacing them costs less over time. We explain the reason either way.',
        },
        {
          q: 'Do you move our data from Excel or an old system?',
          a: 'Yes, data migration is part of building the system. We clean up and review your current data with you before the move, because moving messy data moves the same problem into the new system. The volume of data and the review it needs are among the things that set the cost.',
        },
        {
          q: 'Do you build in Arabic and English?',
          a: 'Yes. We write and design in Arabic first, with right-to-left layouts built in from the start and type that suits Arabic, and add English when you need it. That applies to the website, the system, the brand and the content.',
        },
        {
          q: 'What happens after launch?',
          a: 'The same team stays with you. For websites there are monthly plans for changes, content and SEO, or you run the site yourself from the dashboard. For the ERP there are three support levels: Basic at 8 hours a month, Standard at 20 hours, and Priority with no hour cap and a response within 4 hours.',
        },
        {
          q: 'Do you take ZATCA and PDPL requirements into account?',
          a: 'We build invoicing systems with ZATCA e-invoicing Phase 2 requirements in mind, and take PDPL into account in how data is collected, stored and who can access it. Registering on the Fatoora platform is a step specific to each business, and we take you through it.',
        },
      ],
    },
    close: {
      h2: { text: 'Not sure where to start?', acc: 'where to start' },
      text: 'You do not have to take every service. Tell us on WhatsApp what is slowing your business down today, and we reply within 4 business hours to set a planning session where we choose your starting point with you, and how what you build today connects to what you will need later.',
    },
  },
};

/* ------------------------------------------------------------------ solutions hub */

export const SOLUTIONS_HUB: Record<Lang, HubPage> = {
  ar: {
    meta: {
      title: 'حلول رقمية حسب نوع منشأتك | لُبّ المتكاملة',
      description:
        'شركة ناهضة تدار بين Excel وواتساب، أو متجر على سلة أو زد، أو منشأة بأنظمة قديمة؟ نبدأ من وضع منشأتك في الرياض أو أي مدينة بالمملكة، ثم نختار الخدمات التي تحتاجها.',
    },
    hero: {
      h1: { text: 'ابدأ من نوع منشأتك، لا من قائمة الخدمات', acc: 'نوع منشأتك' },
      lead: 'لا تعرف أي خدمة تحتاج؟ اختر الحالة الأشبه بمنشأتك: شركة ناهضة تدار بين Excel وواتساب، أو متجر إلكتروني لا يتصل بالمخزون والمحاسبة، أو منشأة كبيرة تعمل على أنظمة قديمة، ونريك من أين تبدأ.',
      secondary: { label: 'اختر شريحتك', href: '#list' },
    },
    method: {
      h2: { text: 'منهجيتنا في اختيار الحل المناسب', acc: 'الحل المناسب' },
      steps: [
        { title: 'نبدأ بالعمليات لا بالأدوات', text: 'نفهم كيف تبيع وتورّد وتصدر فواتيرك اليوم، وأين يضيع الوقت، قبل أن نتحدث عن أي نظام.' },
        { title: 'نقرأ المرحلة والحجم', text: 'ما تحتاجه شركة من ٢٠ موظفاً يختلف عما تحتاجه منشأة بعدة أقسام. نقترح بحجمك، لا أكبر منه.' },
        { title: 'نرتّب الأولويات', text: 'نبدأ بما يؤثر أكثر على تشغيلك، ونؤجل ما يمكن أن ينتظر.' },
        { title: 'نختار التقنية دون انحياز', text: 'المنصة والنظام والسحابة تُختار لأنها تناسبك، ونشرح البدائل وسبب اختيارنا.' },
      ],
    },
    guide: {
      h2: { text: 'كيف تعرف أي حالة تشبه منشأتك', acc: 'أي حالة' },
      lead: 'علامات عملية تساعدك على اختيار الحالة الأقرب قبل أن تتحدث معنا.',
      items: [
        {
          title: 'كيف أعرف في أي حالة تقع منشأتي؟',
          text: [
            'الحالات الثلاث في صفحة الحلول لا تُقسَّم بحجم الإيراد أو عدد الموظفين وحده، بل بالمكان الذي يتعطل فيه العمل. الشركة الناهضة يتعطل عملها لأن الإدارة ما زالت يدوية بين Excel وواتساب. والمتجر الإلكتروني يتعطل لأن المتجر لا يتصل بما خلفه من مخزون ومحاسبة وشحن. والمنشأة الكبيرة يتعطل عملها لأن أنظمتها القديمة لا تتحدث مع بعضها ويصعب تطويرها.',
            'إن رأيت منشأتك في أكثر من حالة، فهذا متوقع: متجر إلكتروني ينمو بسرعة مثلاً يجمع مشكلات الحالتين الأوليين. ابدأ بالحالة التي تصف أكبر ما يكلّفك اليوم، وفي جلسة التخطيط نرتّب معك الباقي.',
          ],
        },
        {
          title: 'علامات أن شركتك الناهضة تجاوزت Excel وواتساب',
          text: [
            'من العلامات المتكررة في الشركات الناهضة: عميل يسأل عن طلبه فيبحث فريقك في المحادثات والملفات ليعرف أين وصل، وفواتير تُكتب يدوياً كل مرة، وتقرير مبيعات لا يتفق فيه رقمان، وعمل يدوي يزيد كلما زادت الطلبات فترتفع التكلفة قبل أن يرتفع الربح. وإن كان شخص واحد فقط يعرف أين تُحفظ الأرقام، فهذه علامة أخرى.',
            'الحل المعتاد لهذه الحالة نظام ERP أساسي يجمع المبيعات والمخزون والفواتير في مكان واحد مع مراعاة متطلبات الفوترة الإلكترونية، وأتمتة تربطه بواتساب والموقع. وحل الشركات الناهضة يشرح ترتيب البناء ومن أين نبدأ.',
          ],
        },
        {
          title: 'علامات أن متجرك الإلكتروني يحتاج ربطاً لا تصميماً جديداً',
          text: [
            'كثير من المتاجر على سلة أو زد شكلها جيد، لكن العمل خلفها يدوي: كل طلب يُنسخ إلى ملف المخزون وبرنامج المحاسبة وبوابة الشحن، ومنتج يُباع وهو نافد، وفاتورة إلكترونية تُجهّز في آخر الشهر بدل أن تخرج مع الطلب، وإعلانات لا يُعرف أيها جلب طلباً فعلياً.',
            'إن كانت هذه مشكلات متجرك، فالأولوية غالباً للربط والأتمتة لا لإعادة التصميم. وقرار البقاء على سلة أو زد أو الانتقال إلى متجر مخصص يُتخذ بعد مراجعة المتجر، ونشرح سببه في العرض المكتوب.',
          ],
        },
        {
          title: 'علامات أن أنظمة منشأتك الكبيرة تحتاج تحديثاً',
          text: [
            'في المنشآت الكبيرة تظهر المشكلة بشكل مختلف: المالية في نظام والمبيعات في آخر، والتقرير الشهري يُجمع يدوياً من ملفات متفرقة، وأنظمة قديمة يعرفها شخص واحد ويتعطل تشغيلها إذا غاب، وخوادم وشبكات وتراخيص أُضيفت على مر السنين ولكل منها مورد، دون خطة واحدة تجمعها.',
            'تحديث أنظمة المنشأة الكبيرة لا يعني استبدال كل شيء دفعة واحدة. نحدّث على مراحل دون إيقاف العمل اليومي، ونبدأ بالنظام الذي يكلّف أكثر أو يحمل الخطر الأكبر إن توقف.',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'أسئلة عن الحلول', acc: 'الحلول' },
      items: [
        {
          q: 'ما الفرق بين صفحة الحلول وصفحة الخدمات؟',
          a: 'صفحة الخدمات تبدأ مما نبنيه: ثماني خدمات من المواقع إلى التصوير. وصفحة الحلول تبدأ من وضع منشأتك، وتجمع لكل حالة الخدمات التي تحتاجها بالترتيب الذي نقترحه. إن كنت تعرف ما تريد فابدأ بالخدمات، وإن كنت تعرف المشكلة فقط فابدأ هنا.',
        },
        {
          q: 'هل يجب أن آخذ كل الخدمات المذكورة في الحل؟',
          a: 'لا. كل حل يعرض المنظومة كاملة لتلك الحالة، لكنك تبدأ بما يؤثر أكثر على تشغيلك اليوم، وتضيف الباقي حين تحتاجه. نقترح بحجم منشأتك، لا أكبر منه.',
        },
        {
          q: 'هل تناسب الحلول منشأة صغيرة؟',
          a: 'نعم. حل الشركات الناهضة مبني لشركة تدار اليوم بين Excel وواتساب، والنطاق يُحدد بحجمك في جلسة التخطيط. ففي نظام ERP مثلاً يختلف النطاق بين منشأة حتى ١٠ مستخدمين وأخرى بأكثر من ٥٠.',
        },
        {
          q: 'هل تعملون مع المنصات التي نستخدمها اليوم؟',
          a: 'نبدأ مما لديك، ونختار التقنية دون انحياز: قد يكون الأنسب أن نطوّر ما لديك ونربطه، وقد يكون الانتقال أوفر على المدى البعيد. صفحة التقنيات تعرض المنصات التي نبني عليها ونربطها، من سلة وزد إلى أنظمة ERP وبوابات الدفع.',
        },
        {
          q: 'كم يستغرق تنفيذ الحل؟',
          a: 'يعتمد على المراحل التي تبدأ بها. كل حل يُقسم إلى مراحل لكل منها نطاق وتسليم، ويحدد العرض المكتوب مدة كل مرحلة. وتستلم هذا العرض خلال ٥ أيام عمل من جلسة التخطيط.',
        },
        {
          q: 'هل تخدمون منشآت خارج الرياض؟',
          a: 'نعم. مقرنا الرياض ونخدم المنشآت في مختلف مدن المملكة، وتُعقد جلسة التخطيط عن بُعد.',
        },
      ],
    },
    close: {
      h2: { text: 'لا تشبه منشأتك أياً منها؟', acc: 'منشأتك' },
      text: 'أخبرنا على واتساب كيف تعمل منشأتك اليوم وما الذي يعطّلها. نرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط نفهم فيها وضعك ونقترح من أين تبدأ.',
    },
  },
  en: {
    meta: {
      title: 'Digital solutions by type of business | LUBB Integrated',
      description:
        'A scale-up run on Excel and WhatsApp, a Salla or Zid store, or a firm on legacy systems? Our Riyadh team starts from your situation and picks the services you need.',
    },
    hero: {
      h1: { text: 'Start from your type of business, not a list of services', acc: 'your type of business' },
      lead: 'Not sure which service you need? Pick the case closest to yours: a scale-up run between Excel and WhatsApp, an online store that is not connected to stock and accounting, or an established company on legacy systems, and we show you where to start.',
      secondary: { label: 'Find your segment', href: '#list' },
    },
    method: {
      h2: { text: 'How we choose the right solution', acc: 'right solution' },
      steps: [
        { title: 'Operations before tools', text: 'We learn how you sell, source and invoice today, and where time gets lost, before we talk about any system.' },
        { title: 'Read the stage and size', text: 'A 20-person company needs something different from an organisation with several departments. We propose at your size, not beyond it.' },
        { title: 'Set the priorities', text: 'We start with what affects your operations most and hold back what can wait.' },
        { title: 'Choose technology without bias', text: 'Platform, system and cloud are chosen because they fit you. We explain the alternatives and why we chose.' },
      ],
    },
    guide: {
      h2: { text: 'How to tell which situation you are in', acc: 'which situation' },
      lead: 'Practical signs that help you pick the closest case before you talk to us.',
      items: [
        {
          title: 'How do I know which situation my business is in?',
          text: [
            'The three cases on the solutions page are not split by revenue or headcount alone, but by where the work breaks down. A scale-up gets stuck because management is still manual, between Excel and WhatsApp. An online store gets stuck because the store does not connect to the stock, accounting and shipping behind it. An established company gets stuck because its legacy systems do not talk to each other and are hard to develop.',
            'If you see your business in more than one case, that is to be expected: a fast-growing online store, for example, has the problems of the first two. Start with the case that describes what costs you most today, and we order the rest with you in the planning session.',
          ],
        },
        {
          title: 'Signs your scale-up has outgrown Excel and WhatsApp',
          text: [
            'Common signs in a scale-up: a customer asks about an order and your team searches chats and files to find out where it is; invoices are typed by hand every time; two sales reports never agree; and manual work grows with every new order, so costs rise before profit does. If only one person knows where the figures are kept, that is another sign.',
            'The usual answer for a scale-up is a core ERP that brings sales, stock and invoices into one place, built with e-invoicing requirements in mind, plus automation that connects it to WhatsApp and the website. The scale-ups solution sets out the build order and where we start.',
          ],
        },
        {
          title: 'Signs your online store needs integration, not a redesign',
          text: [
            'Many stores on Salla or Zid look good, but the work behind them is manual: every order is copied into the stock file, the accounting software and the courier portal; products sell while out of stock; the e-invoice is put together at month end instead of going out with the order; and nobody can tell which ad brought in a real order.',
            'If these are your store’s problems, the priority is usually integration and automation, not a redesign. Whether to stay on Salla or Zid or move to a custom store is decided after a store review, and we explain the reason in the written proposal.',
          ],
        },
        {
          title: 'Signs your established company’s systems need modernising',
          text: [
            'In established companies the problem looks different: finance in one system and sales in another, a monthly report assembled by hand from scattered files, legacy systems that one person understands and that stall when that person is away, and servers, networks and licences added over the years, each with its own vendor and no single plan.',
            'Modernising an established company’s systems does not mean replacing everything at once. We update in phases without stopping day-to-day work, starting with the system that costs the most or carries the biggest risk if it fails.',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'Questions about our solutions', acc: 'our solutions' },
      items: [
        {
          q: 'What is the difference between the solutions page and the services page?',
          a: 'The services page starts from what we build: eight services from websites to photography. The solutions page starts from your situation, and groups for each case the services it needs in the order we suggest. If you know what you want, start with the services; if you only know the problem, start here.',
        },
        {
          q: 'Do I have to take every service listed in a solution?',
          a: 'No. Each solution shows the full system for that case, but you start with what affects your operations most today and add the rest when you need it. We propose at your size, not beyond it.',
        },
        {
          q: 'Do the solutions suit a small business?',
          a: 'Yes. The scale-ups solution is built for a company run today between Excel and WhatsApp, and the scope is set to your size in the planning session. For an ERP, for example, the scope differs between a company of up to 10 users and one with more than 50.',
        },
        {
          q: 'Do you work with the platforms we use today?',
          a: 'We start from what you have and choose technology without bias: the better path may be to develop and connect what you have, or moving may cost less over time. The technologies page lists the platforms we build on and connect, from Salla and Zid to ERP systems and payment gateways.',
        },
        {
          q: 'How long does a solution take to deliver?',
          a: 'It depends on the phases you start with. Each solution is split into phases with their own scope and deliverable, and the written proposal sets the duration of each. You receive that proposal within 5 working days of the planning session.',
        },
        {
          q: 'Do you serve businesses outside Riyadh?',
          a: 'Yes. We are based in Riyadh and serve businesses across Saudi Arabia, and the planning session is held remotely.',
        },
      ],
    },
    close: {
      h2: { text: 'Your business looks like none of these?', acc: 'none of these' },
      text: 'Tell us on WhatsApp how your business runs today and what is holding it back. We reply within 4 business hours to set a planning session where we understand your situation and suggest where to start.',
    },
  },
};

/* ------------------------------------------------------------------ case studies hub */

export const CASE_HUB: Record<Lang, CaseHub> = {
  ar: {
    meta: {
      title: 'أعمالنا: مواقع وأنظمة وهويات | لُبّ المتكاملة',
      description:
        'مواقع وأنظمة وهويات ومحتوى بنيناها لعملاء في المملكة وهولندا وخارجهما. نعرض ما سلّمناه فعلاً، وننشر تفاصيل كل مشروع بعد موافقة صاحبه، دون أرقام لم نتحقق منها.',
    },
    hero: {
      h1: { text: 'أعمال بنيناها لعملاء حقيقيين', acc: 'أعمال' },
      lead: 'تريد أن ترى ما نبنيه قبل أن تتحدث معنا؟ هذه مواقع وأنظمة وهويات ومحتوى سلّمناها لعملاء في المملكة وهولندا وخارجهما، ونضيف تفاصيل كل مشروع بعد موافقة صاحبه: ابدأ بالمشروع الأقرب لنشاطك.',
      secondary: { label: 'تصفّح الأعمال', href: '#list' },
    },
    guide: {
      h2: { text: 'كيف تقرأ أعمالنا', acc: 'أعمالنا' },
      items: [
        {
          title: 'ماذا تعرض صفحات أعمال لُبّ؟',
          text: [
            'كل صفحة في أعمال لُبّ تعرض مشروعاً سلّمناه فعلاً: ما كانت المنشأة تحتاجه، وما بنيناه لها، وشاشات حقيقية من النتيجة. تجد فيها نظام ERP عربياً لمكتب هندسي (أباك)، وموقعاً وحجزاً لتأجير السيارات (تيربو)، وموقعاً ولوحة إدارة لمطعم (بلقيس)، وموقعاً عربياً أولاً لتعليم اللغة (ناطقة)، وهويات ومواقع لعملاء في المملكة وهولندا.',
          ],
        },
        {
          title: 'كيف تختار المشروع الأقرب لنشاطك؟',
          text: [
            'لا تبحث بالضرورة عن مشروع من قطاعك نفسه، بل عن مشروع يحل مشكلة تشبه مشكلتك. إن كنت تحتاج نظام ERP بالعربية، فابدأ بأباك ولو لم تكن مكتباً هندسياً. وإن كنت تحتاج حجزاً أو طلباً عبر الموقع مع لوحة إدارة، فانظر إلى تيربو وبلقيس. وإن كنت تبدأ بهوية وموقع معاً، فانظر إلى فيلو وحول العالم. وإن كنت تحتاج موقعاً بلغتين، فانظر إلى أطلس هولندا.',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'أسئلة عن أعمالنا', acc: 'أعمالنا' },
      items: [
        {
          q: 'هل هذه مشاريع حقيقية؟',
          a: 'نعم. كل مشروع في هذه الصفحة سلّمناه لعميل حقيقي، والشاشات المعروضة من العمل نفسه، لا تصاميم تجريبية.',
        },
        {
          q: 'لماذا لا تنشرون أرقاماً ونتائج لكل مشروع؟',
          a: 'لأن أرقام أي مشروع، مثل المبيعات أو عدد الطلبات أو الوقت الذي وفّره، تخص صاحبه. لا ننشر رقماً قبل موافقة العميل عليه، ولا رقماً لم نتحقق منه. لذلك تعرض الصفحات ما بنيناه، وتُضاف التفاصيل حين يوافق صاحب المشروع.',
        },
        {
          q: 'هل تعرضون كل أعمالكم هنا؟',
          a: 'لا تظهر هنا إلا المشاريع التي يمكننا عرضها، ونضيف مشاريع وتفاصيل جديدة بعد موافقة أصحابها.',
        },
        {
          q: 'هل يمكنني التحدث مع أحد عملائكم؟',
          a: 'اسألنا في جلسة التخطيط عن المشروع الأقرب لما تحتاجه، ونشرح لك ما بنيناه فيه وكيف عملنا عليه. أما التواصل مع أي عميل فقرار يعود إليه هو، لذلك لا نَعِد به قبل أن نسأله.',
        },
        {
          q: 'هل عملتم مع منشآت خارج السعودية؟',
          a: 'نعم. من الأعمال المعروضة موقع ثنائي اللغة لأطلس هولندا، ونخدم عملاءنا في هولندا بالإنجليزية عبر شريك من لُبّ يعيش ويعمل هناك.',
        },
        {
          q: 'كيف أبدأ مشروعاً مشابهاً؟',
          a: 'أرسل لنا على واتساب اسم المشروع الأقرب لما تريد، وما الذي يختلف في منشأتك. نرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط، ثم تستلم عرضاً مكتوباً بالنطاق والمدة والتكلفة خلال ٥ أيام عمل.',
        },
      ],
    },
    close: {
      h2: { text: 'مشروعك التالي يبدأ بجلسة تخطيط', acc: 'جلسة تخطيط' },
      text: 'أخبرنا على واتساب بما تبنيه منشأتك أو بما يعطّلها اليوم. نرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط نرسم فيها معك المنظومة التي تحتاجها.',
    },
  },
  en: {
    meta: {
      title: 'Our work: websites, systems and brands | LUBB Integrated',
      description:
        'Websites, systems, brands and content we built for clients in Saudi Arabia, the Netherlands and beyond, with details published once each client approves.',
    },
    hero: {
      h1: { text: 'Work we built for real clients', acc: 'Work' },
      lead: 'Want to see what we build before you talk to us? These are websites, systems, brands and content delivered for clients in Saudi Arabia, the Netherlands and beyond, with project details added once the client approves: start with the project closest to your business.',
      secondary: { label: 'Browse the work', href: '#list' },
    },
    guide: {
      h2: { text: 'How to read our work', acc: 'our work' },
      items: [
        {
          title: 'What do the LUBB case studies show?',
          text: [
            'Each LUBB case study shows a project we actually delivered: what the business needed, what we built for it, and real screens from the result. You will find an Arabic-first ERP for an engineering office (Abak), a website and booking for a car rental company (Turbo), a website and admin panel for a restaurant (Belqees), an Arabic-first website for language learning (Natiqh), and brands and websites for clients in Saudi Arabia and the Netherlands.',
          ],
        },
        {
          title: 'How do I pick the project closest to my business?',
          text: [
            'Do not look only for a project in your own sector; look for one that solves a problem like yours. If you need an ERP in Arabic, start with Abak even if you are not an engineering office. If you need booking or ordering on your website with an admin panel, look at Turbo and Belqees. If you are starting with a brand and website together, look at Velo and Around Global. If you need a site in two languages, look at Atlas Holland.',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'Questions about our work', acc: 'our work' },
      items: [
        {
          q: 'Are these real projects?',
          a: 'Yes. Every project on this page was delivered for a real client, and the screens shown come from the work itself, not mock-ups.',
        },
        {
          q: 'Why do you not publish figures and results for each project?',
          a: 'Because a project’s figures, such as sales, order volume or time saved, belong to its owner. We do not publish a number before the client approves it, or one we have not verified. So the pages show what we built, and details are added once the project owner agrees.',
        },
        {
          q: 'Is all your work shown here?',
          a: 'Only projects we are able to show appear here, and we add new projects and details once their owners approve.',
        },
        {
          q: 'Can I talk to one of your clients?',
          a: 'Ask us in the planning session about the project closest to what you need, and we explain what we built and how we worked on it. Speaking with a client is that client’s decision, so we do not promise it before we have asked them.',
        },
        {
          q: 'Have you worked with businesses outside Saudi Arabia?',
          a: 'Yes. The work shown includes a bilingual website for Atlas Holland, and we serve clients in the Netherlands in English through a LUBB partner who lives and works there.',
        },
        {
          q: 'How do I start a similar project?',
          a: 'Send us on WhatsApp the name of the project closest to what you want, and what is different about your business. We reply within 4 business hours to set a planning session, then you receive a written proposal with scope, timeline and cost within 5 working days.',
        },
      ],
    },
    close: {
      h2: { text: 'Your next project starts with a planning session', acc: 'planning session' },
      text: 'Tell us on WhatsApp what your business is building, or what is holding it back today. We reply within 4 business hours to set a planning session where we map the system you need with you.',
    },
  },
};
