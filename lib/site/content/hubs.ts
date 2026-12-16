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
    close: {
      h2: { text: 'مشروعك التالي يبدأ بجلسة تخطيط', acc: 'جلسة تخطيط' },
      text: 'أخبرنا على واتساب بما تبنيه منشأتك أو بما يعطّلها اليوم. نرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط نرسم فيها معك المنظومة التي تحتاجها.',
    },
  },
  en: {
    meta: {
      title: 'Our work: websites, systems and brands | LUBB Integrated',
      description:
        'Websites, systems, brands and content we built for clients in Saudi Arabia, the Netherlands and beyond. We show what we delivered and publish details once clients approve.',
    },
    hero: {
      h1: { text: 'Work we built for real clients', acc: 'Work' },
      lead: 'Want to see what we build before you talk to us? These are websites, systems, brands and content delivered for clients in Saudi Arabia, the Netherlands and beyond, with project details added once the client approves: start with the project closest to your business.',
      secondary: { label: 'Browse the work', href: '#list' },
    },
    close: {
      h2: { text: 'Your next project starts with a planning session', acc: 'planning session' },
      text: 'Tell us on WhatsApp what your business is building, or what is holding it back today. We reply within 4 business hours to set a planning session where we map the system you need with you.',
    },
  },
};
