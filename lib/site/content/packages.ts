// /packages: every named package in one place. The packages themselves are NOT written here: the page reads them from
// each service file (services/web.ts, erp.ts, marketing.ts, brand.ts), so a package is edited in one place only.
// This file holds the page's own words: why the page exists, how pricing works, what sets the cost, and its FAQ.
//
// PRICES: none are published (owner decision pending). Prices belong to a market, not a language: set them in
// lib/site/markets.ts under the market's `prices` ('<serviceId>.<tier index>': 'From SAR …'). The card shows the
// line, and nothing renders while it is absent.
import type { Faq, Heading, Hero, Item, Lang, Meta, ServiceId } from '../types';

export type PackagesPage = {
  meta: Meta;
  hero: Hero;
  pain: { h2: Heading; text: string };
  how: { h2: Heading; lead: string; steps: Item[] };
  /** the order the package families appear in, and the words that introduce each */
  families: { id: ServiceId; h2: Heading; lead: string }[];
  /** services priced per project, with no named packages */
  custom: { h2: Heading; lead: string; ids: ServiceId[] };
  cost: { h2: Heading; lead: string; items: Item[] };
  labels: { ask: string; details: string; plans: string; price: string };
  faq: { h2: Heading; items: Faq[] };
  close: { h2: Heading; text: string };
};

export const PACKAGES: Record<Lang, PackagesPage> = {
  ar: {
    meta: {
      title: 'باقات تصميم المواقع وERP والتسويق والهوية | لُبّ المتكاملة',
      description:
        'باقات تصميم المواقع والمتاجر، ونظام ERP، والتسويق الإلكتروني، والهوية البصرية في السعودية: ما تشمله كل باقة ومدة تسليمها، وعرض مكتوب بالتكلفة خلال ٥ أيام.',
    },
    hero: {
      h1: { text: 'باقات واضحة لكل ما تحتاجه منشأتك', acc: 'باقات واضحة' },
      lead: 'تطلب عرض سعر فيصلك رقم واحد لا تعرف ما يشمله، وتكتشف الإضافات بعد التوقيع. هنا كل باقاتنا في المواقع وأنظمة ERP والتسويق والهوية، بما تشمله ومدة تسليمها، لتختار عن معرفة قبل أن تتحدث معنا.',
      secondary: { label: 'كيف نحدد السعر', href: '#how' },
    },
    pain: {
      h2: { text: 'عروض أسعار لا تقارن ببعضها', acc: 'لا تقارن' },
      text: 'عرض يذكر عدد الصفحات، وآخر يذكر الساعات، وثالث رقماً إجمالياً بلا تفاصيل. ثم تظهر تكلفة الربط بالمخزون، والمحتوى، والدعم بعد الإطلاق، كل واحدة في فاتورة منفصلة. لذلك نسمّي كل باقة ونكتب ما فيها ومدتها، ونسلّمك عرضاً مكتوباً يحدد النطاق والجدول والتكلفة قبل أن نبدأ.',
    },
    how: {
      h2: { text: 'كيف نحدد السعر', acc: 'السعر' },
      lead: 'لا ننشر الأسعار لأن كل مشروع يختلف في نطاقه والأنظمة التي يرتبط بها. لكن الطريق إلى السعر واضح وقصير.',
      steps: [
        { title: 'اختر الباقة الأقرب', text: 'تصفّح الباقات هنا وأرسل لنا اسم الباقة على واتساب، أو صف مشكلتك إن لم تكن متأكداً.' },
        { title: 'جلسة تخطيط خلال ٤٨ ساعة', text: 'نرد خلال ٤ ساعات عمل ونحدد جلسة عن بُعد نفهم فيها عملك والأنظمة التي لديك اليوم. لا نسألك عن ميزانيتك قبلها.' },
        { title: 'عرض مكتوب خلال ٥ أيام', text: 'يحدد ما سنبنيه، وجدول التسليم، والتكلفة. لا يبدأ العمل قبل موافقتك عليه.' },
        { title: 'نبني ونسلّم', text: 'فريق واحد يبني ويربط ويختبر، وتتابع التقدم في كل مرحلة.' },
        { title: 'خطة شهرية إن أردت', text: 'بعد الإطلاق تختار أن تدير بنفسك، أو تأخذ خطة شهرية يتولى فيها الفريق نفسه التعديلات والدعم.' },
      ],
    },
    families: [
      { id: 'web', h2: { text: 'باقات المواقع والمتاجر', acc: 'المواقع والمتاجر' }, lead: 'أربع باقات بناء بمدة تسليم محددة، ثم خطط شهرية لمن يريد أن نتولى موقعه بعد الإطلاق.' },
      { id: 'erp', h2: { text: 'نظام ERP: الوحدات والتنفيذ والدعم', acc: 'نظام ERP' }, lead: 'تبدأ بالوحدات التي تحتاجها الآن وتضيف الباقي مع نموك، ثم تختار مستوى الدعم بعد التشغيل.' },
      { id: 'marketing', h2: { text: 'باقات التسويق الإلكتروني', acc: 'التسويق الإلكتروني' }, lead: 'إدارة الحسابات، والحملات الإعلانية، أو الاثنان معاً بفريق واحد، باشتراك أسبوعي أو شهري أو أطول.' },
      { id: 'brand', h2: { text: 'باقات الهوية البصرية', acc: 'الهوية البصرية' }, lead: 'لمن يريد أن يبدأ بهوية مكتملة، أو بنظام بصري لمحتواه، أو بهوية وموقع معاً.' },
    ],
    custom: {
      h2: { text: 'خدمات نسعّرها حسب المشروع', acc: 'حسب المشروع' },
      lead: 'هذه الخدمات تختلف كثيراً من منشأة لأخرى، فنحدد نطاقها وتكلفتها في جلسة التخطيط بدل باقة ثابتة.',
      ids: ['automation', 'cloud', 'video', 'photo'],
    },
    cost: {
      h2: { text: 'ما الذي يحدد التكلفة', acc: 'التكلفة' },
      lead: 'حين تقارن عروض الأسعار، قارن هذه البنود، فهي ما يرفع التكلفة أو يخفضها فعلاً.',
      items: [
        { title: 'النطاق', text: 'عدد الصفحات أو الوحدات أو المنصات، وما الذي يُبنى من الصفر وما الذي يُعدَّل.' },
        { title: 'الربط بأنظمتك', text: 'ربط الموقع أو النظام بالمخزون والمحاسبة وسلة أو زد وبوابات الدفع والشحن.' },
        { title: 'نقل البيانات', text: 'حجم البيانات الحالية في Excel أو في نظام قديم، وكم تحتاج من مراجعة قبل النقل.' },
        { title: 'اللغات والمحتوى', text: 'موقع بالعربية فقط أو بالعربية والإنجليزية، ومن يكتب المحتوى ويصوّره.' },
        { title: 'عدد المستخدمين', text: 'في أنظمة ERP يتغير النطاق بين منشأة حتى ١٠ مستخدمين وأخرى بأكثر من ٥٠.' },
        { title: 'ما بعد الإطلاق', text: 'هل تدير بنفسك، أم تحتاج خطة شهرية للتعديلات والدعم، وبأي مستوى استجابة.' },
      ],
    },
    labels: { ask: 'اسأل عن هذه الباقة', details: 'تفاصيل الخدمة كاملة', plans: 'خطط وخدمات إضافية', price: 'السعر' },
    faq: {
      h2: { text: 'أسئلة عن الباقات والأسعار', acc: 'الباقات والأسعار' },
      items: [
        {
          q: 'كم تكلفة تصميم موقع إلكتروني في السعودية؟',
          a: 'تعتمد على الباقة والنطاق: صفحة هبوط واحدة تختلف عن موقع من ١٥ صفحة أو متجر مربوط بالمخزون والدفع والشحن. لا ننشر أرقاماً ثابتة، ونرسل لك التكلفة في عرض مكتوب خلال ٥ أيام من جلسة التخطيط.',
        },
        {
          q: 'لماذا لا تنشرون الأسعار؟',
          a: 'لأن رقماً منشوراً بلا نطاق يضلل أكثر مما يفيد: الربط بأنظمتك ونقل بياناتك والمحتوى تغيّر التكلفة كثيراً. بدلاً من ذلك نسمّي كل باقة ونكتب ما فيها ومدتها، وتصلك التكلفة مكتوبة في العرض قبل أي التزام.',
        },
        {
          q: 'هل يمكن تعديل الباقة لتناسبنا؟',
          a: 'نعم. الباقات نقطة بداية، ونعدّل ما فيها بعد جلسة التخطيط ليطابق ما تحتاجه فعلاً، ويُكتب ذلك في العرض.',
        },
        {
          q: 'هل يمكن الجمع بين أكثر من باقة؟',
          a: 'نعم، وهذا أساس عملنا: موقع وهوية، أو متجر ونظام ERP، أو تسويق ومحتوى. الفريق نفسه يبني الأجزاء ويربطها، فلا تتنقل بين موردين.',
        },
        {
          q: 'هل هناك تكاليف خارج العرض؟',
          a: 'العرض المكتوب يحدد ما يشمله. ما تدفعه لجهات أخرى مباشرة، مثل ميزانية الإعلانات للمنصات أو رسوم منصة المتجر، نوضحه في الجلسة نفسها قبل أن تقرر.',
        },
        {
          q: 'هل تشمل الباقات الدعم بعد الإطلاق؟',
          a: 'باقات البناء تنتهي بالتسليم. بعدها تختار خطة شهرية للموقع أو مستوى دعم لنظام ERP، أو تدير بنفسك من لوحة التحكم.',
        },
        {
          q: 'هل تعملون مع منشآت خارج الرياض؟',
          a: 'نعم. مقرنا الرياض ونعمل مع منشآت في مختلف مناطق المملكة، وجلسة التخطيط تُعقد عن بُعد.',
        },
        {
          q: 'كيف أبدأ؟',
          a: 'أرسل لنا على واتساب اسم الباقة التي تهمك، أو صف ما يعطّلك إن لم تكن متأكداً. نرد خلال ٤ ساعات عمل ونحدد جلسة التخطيط خلال ٤٨ ساعة.',
        },
      ],
    },
    close: {
      h2: { text: 'لم تجد الباقة المناسبة؟', acc: 'الباقة المناسبة' },
      text: 'أخبرنا على واتساب ما الذي تحتاجه منشأتك، وسنقترح عليك الباقة الأقرب أو نطاقاً خاصاً بك. نرد خلال ٤ ساعات عمل.',
    },
  },
  en: {
    meta: {
      title: 'Website, ERP, marketing and brand packages | LUBB Integrated',
      description:
        'Website and e-commerce, ERP, digital marketing and brand identity packages in Saudi Arabia: what each includes, its delivery window, and a written cost within 5 days.',
    },
    hero: {
      h1: { text: 'Clear packages for everything your business needs', acc: 'Clear packages' },
      lead: 'You ask for a quote, get one number with no idea what it covers, and find the extras after you sign. Here are all our website, ERP, marketing and brand packages, with what each includes and how long it takes, so you choose knowingly before you talk to us.',
      secondary: { label: 'How we set the price', href: '#how' },
    },
    pain: {
      h2: { text: 'Quotes you cannot compare', acc: 'cannot compare' },
      text: 'One quote counts pages, another counts hours, a third gives a total with no detail. Then the stock integration, the content and the support after launch each arrive on a separate invoice. So we name every package, write down what it holds and how long it takes, and give you a written proposal with scope, timeline and cost before we start.',
    },
    how: {
      h2: { text: 'How we set the price', acc: 'the price' },
      lead: 'We do not publish prices, because every project differs in scope and in the systems it connects to. But the path to a price is clear and short.',
      steps: [
        { title: 'Pick the closest package', text: 'Browse the packages here and send us its name on WhatsApp, or describe your problem if you are not sure.' },
        { title: 'A planning session within 48 hours', text: 'We reply within 4 business hours and set a remote session to understand your business and the systems you run today. We do not ask for your budget before it.' },
        { title: 'A written proposal within 5 days', text: 'It sets what we will build, the delivery schedule and the cost. Work does not start until you approve it.' },
        { title: 'We build and deliver', text: 'One team builds, connects and tests, and you follow progress at every stage.' },
        { title: 'A monthly plan if you want one', text: 'After launch you run it yourself, or take a monthly plan where the same team handles changes and support.' },
      ],
    },
    families: [
      { id: 'web', h2: { text: 'Website and online store packages', acc: 'online store' }, lead: 'Four build packages with fixed delivery windows, then monthly plans if you want us to run the site after launch.' },
      { id: 'erp', h2: { text: 'ERP: modules, implementation and support', acc: 'ERP' }, lead: 'Start with the modules you need now and add the rest as you grow, then choose a support level after go-live.' },
      { id: 'marketing', h2: { text: 'Digital marketing packages', acc: 'Digital marketing' }, lead: 'Social media management, paid campaigns, or both run by one team, on a weekly, monthly or longer subscription.' },
      { id: 'brand', h2: { text: 'Brand identity packages', acc: 'Brand identity' }, lead: 'For companies that want to start with a complete identity, a visual system for their content, or an identity and website together.' },
    ],
    custom: {
      h2: { text: 'Services we price per project', acc: 'per project' },
      lead: 'These services vary a lot from one business to the next, so we set their scope and cost in the planning session instead of a fixed package.',
      ids: ['automation', 'cloud', 'video', 'photo'],
    },
    cost: {
      h2: { text: 'What sets the cost', acc: 'the cost' },
      lead: 'When you compare quotes, compare these items: they are what actually moves the cost up or down.',
      items: [
        { title: 'Scope', text: 'How many pages, modules or platforms, and what is built from scratch versus adapted.' },
        { title: 'Links to your systems', text: 'Connecting the site or system to stock, accounting, Salla or Zid, payment gateways and shipping.' },
        { title: 'Data migration', text: 'How much data sits in Excel or an old system today, and how much review it needs before the move.' },
        { title: 'Languages and content', text: 'Arabic only or Arabic and English, and who writes and shoots the content.' },
        { title: 'Number of users', text: 'For an ERP, scope changes between a company of up to 10 users and one with more than 50.' },
        { title: 'After launch', text: 'Whether you run it yourself or need a monthly plan for changes and support, and at what response level.' },
      ],
    },
    labels: { ask: 'Ask about this package', details: 'Full service details', plans: 'Plans and add-ons', price: 'Price' },
    faq: {
      h2: { text: 'Questions about packages and prices', acc: 'packages and prices' },
      items: [
        {
          q: 'How much does a website cost in Saudi Arabia?',
          a: 'It depends on the package and scope: a single landing page is not the same as a 15-page site or a store connected to stock, payment and shipping. We do not publish fixed numbers, and you receive the cost in a written proposal within 5 days of the planning session.',
        },
        {
          q: 'Why do you not publish prices?',
          a: 'Because a published number with no scope misleads more than it helps: links to your systems, data migration and content change the cost a lot. Instead we name every package, write down what it holds and how long it takes, and you get the cost in writing before you commit to anything.',
        },
        {
          q: 'Can a package be adjusted to fit us?',
          a: 'Yes. Packages are a starting point. We adjust them after the planning session to match what you actually need, and write that into the proposal.',
        },
        {
          q: 'Can we combine more than one package?',
          a: 'Yes, and that is the core of our work: a website and identity, a store and an ERP, or marketing and content. The same team builds the parts and connects them, so you do not move between vendors.',
        },
        {
          q: 'Are there costs outside the proposal?',
          a: 'The written proposal sets what it covers. What you pay other parties directly, such as the ad budget paid to the platforms or the store platform’s fees, we explain in the same session before you decide.',
        },
        {
          q: 'Do packages include support after launch?',
          a: 'Build packages end at handover. After that you choose a monthly plan for the site or a support level for the ERP, or run it yourself from the dashboard.',
        },
        {
          q: 'Do you work with companies outside Riyadh?',
          a: 'Yes. We are based in Riyadh and work with businesses across Saudi Arabia, and the planning session is held remotely.',
        },
        {
          q: 'How do I start?',
          a: 'Send us the name of the package you are interested in on WhatsApp, or describe what is slowing you down if you are not sure. We reply within 4 business hours and set the planning session within 48 hours.',
        },
      ],
    },
    close: {
      h2: { text: 'No package fits?', acc: 'fits' },
      text: 'Tell us on WhatsApp what your business needs, and we will suggest the closest package or a scope of your own. We reply within 4 business hours.',
    },
  },
};
