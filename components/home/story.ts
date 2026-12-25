// Homepage chapters added for search, answer engines and the story spine (IA v2 §8, §12):
// a direct definition of LUBB, the three business types, links into the inner pages, and the homepage FAQ.
// about.answer[0] is quoted on its own in /llms.txt, so it must stand alone as a complete answer.
// Proof or silence: every fact below is in PRODUCT.md; nothing is invented.
import type { Faq, Heading, Lang } from '@/lib/site/types';

export type HomeStory = {
  about: { h2: Heading; answer: string[]; facts: { k: string; v: string }[] };
  solutions: { h2: Heading; lead: string };
  aboutLink: string;
  allServices: string;
  packagesLink: string;
  allWork: string;
  assistantMore: string;
  faq: { h2: Heading; items: Faq[] };
};

export const HOME_STORY: Record<Lang, HomeStory> = {
  ar: {
    about: {
      h2: { text: 'ما هي لُبّ المتكاملة؟', acc: 'لُبّ' },
      answer: [
        'لُبّ المتكاملة شركة سعودية مقرها الرياض، يبني فريقها الواحد للمنشآت موقعها ونظام ERP والأتمتة والبنية السحابية والهوية والتسويق والإنتاج المرئي والتصوير، ثم يشغّلها معها بعد الإطلاق. بدل أن تدير المنشأة عملها بين Excel وواتساب وعدة موردين لا يتصل أحدهم بالآخر، تتعامل مع جهة واحدة بعقد واحد ونقطة مسؤولية واحدة.',
        'الخدمات الثماني تعمل كمنظومة واحدة: ما تبنيه في الموقع يصل إلى النظام، وما يصل إلى النظام تنقله الأتمتة دون نسخ يدوي. نبني بالعربية والإنجليزية، ومع مراعاة متطلبات الفوترة الإلكترونية (زاتكا) ونظام حماية البيانات الشخصية، ونخدم السعودية وعملاء في هولندا.',
      ],
      facts: [
        { k: 'المقر', v: 'الرياض، المملكة العربية السعودية' },
        { k: 'الأسواق', v: 'السعودية، وهولندا عبر شريك مقيم هناك' },
        { k: 'الخدمات', v: 'ثماني خدمات بفريق واحد وعقد واحد' },
        { k: 'اللغات', v: 'العربية والإنجليزية' },
        { k: 'التواصل', v: 'واتساب، والرد خلال ٤ ساعات عمل' },
      ],
    },
    solutions: {
      h2: { text: 'حلول حسب نوع منشأتك', acc: 'منشأتك' },
      lead: 'شركة ناهضة، أو متجر إلكتروني، أو منشأة كبيرة: لكل منها ما يعطّلها. اختر الأقرب لمنشأتك، ونريك الخدمات التي تبدأ بها.',
    },
    aboutLink: 'تعرّف على لُبّ',
    allServices: 'كل الخدمات',
    packagesLink: 'الباقات وكيف نحدد السعر',
    allWork: 'كل الأعمال',
    assistantMore: 'كيف يعمل داخل نظام ERP',
    faq: {
      h2: { text: 'أسئلة يطرحها عملاؤنا', acc: 'أسئلة' },
      items: [
        {
          q: 'ماذا تقدم لُبّ المتكاملة؟',
          a: 'ثماني خدمات بفريق واحد: تطوير المواقع والمتاجر، وأنظمة ERP، والأتمتة وربط المنصات، والبنية التحتية والسحابة، والهوية والتصميم، والتسويق والمحتوى، والإنتاج المرئي، والتصوير. يمكنك البدء بخدمة واحدة وإضافة الباقي حين تحتاجه.',
        },
        {
          q: 'كيف أبدأ مع لُبّ؟',
          a: 'راسلنا على واتساب. اكتب لنا ما الذي يعطّل عملك اليوم، ونرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط. وإن كنت تفضّل النموذج، اترك بياناتك ونتواصل معك في المدة نفسها.',
        },
        {
          q: 'لماذا جهة واحدة بدل عدة موردين؟',
          a: 'لأن الفجوات بين الموردين هي حيث تضيع البيانات والوقت. حين يكون الموقع عند جهة، والنظام المحاسبي عند أخرى، والتسويق عند ثالثة، لا أحد يملك الصورة كاملة. فريق واحد يبني الأجزاء ويربطها ببعض، ويتحمل مسؤولية النتيجة كاملة.',
        },
        {
          q: 'هل تعملون مع متاجر سلة وزد؟',
          a: 'نعم. نصمم واجهات مخصصة لمتاجر سلة وزد، ونربطها بالمخزون والمحاسبة ضمن ما تسمح به المنصة. وإذا تجاوز متجرك قيود المنصة، نبني متجراً مستقلاً.',
        },
        {
          q: 'هل أنظمتكم مهيأة لمتطلبات زاتكا؟',
          a: 'نبني أنظمة الفوترة مع مراعاة متطلبات المرحلة الثانية من الفوترة الإلكترونية (الربط والتكامل). الربط بمنصة فاتورة يتضمن خطوات تسجيل خاصة بكل منشأة، ونرافقك فيها.',
        },
        {
          q: 'هل تعرضون الأسعار على الموقع؟',
          a: 'لا. نحدد التكلفة بعد جلسة التخطيط، حين نفهم أنظمتك الحالية وما تحتاجه. تستلم عرضاً مكتوباً خلال ٥ أيام عمل، ولا نسألك عن الميزانية قبل ذلك.',
        },
        {
          q: 'ماذا يحدث بعد أن أتواصل معكم؟',
          a: 'ثلاث خطوات بمواعيد واضحة: نرد خلال ٤ ساعات عمل، ونعقد جلسة تخطيط خلال ٤٨ ساعة، ثم تستلم خطة مكتوبة بالأجزاء والمراحل والتكلفة خلال ٥ أيام عمل.',
        },
        {
          q: 'من يشغّل المنظومة بعد الإطلاق؟',
          a: 'الفريق نفسه الذي بناها. نبقى مسؤولين معك عن تشغيلها وتطويرها، فلا تبحث عن مورد جديد حين تحتاج تعديلاً أو يحدث خلل.',
        },
        {
          q: 'هل تعملون مع شركات خارج الرياض؟',
          a: 'نعم. مقرنا الرياض ونعمل مع منشآت في أنحاء المملكة، وتُعقد الجلسات عن بُعد. ونخدم عملاء في هولندا عبر شريك مقيم هناك.',
        },
        {
          q: 'هل لديكم باقات جاهزة؟ وكيف تُحسب التكلفة؟',
          a: 'نعم. في صفحة «الباقات» تجد باقات المواقع والمتاجر ونظام ERP والتسويق والهوية، بما تشمله كل باقة ومدة تسليمها. التكلفة تتغير بالنطاق والربط بأنظمتك ونقل البيانات واللغات والدعم بعد الإطلاق، لذلك تختار الباقة الأقرب، ثم تصلك التكلفة في العرض المكتوب بعد جلسة التخطيط.',
        },
        {
          q: 'كم يستغرق بناء موقع أو متجر؟',
          a: 'حسب الباقة: ٥–٧ أيام لصفحة الهبوط، و١٠–١٤ يوماً لموقع تعريفي حتى ٥ صفحات، و٢١–٣٠ يوماً لموقع أعمال حتى ١٥ صفحة، و٣٥–٥٠ يوماً للمتجر الإلكتروني. أما أنظمة ERP والأتمتة فتُحدد مدتها في العرض المكتوب.',
        },
        {
          q: 'هل تبنون المواقع بالعربية والإنجليزية؟',
          a: 'نعم. نكتب ونصمم بالعربية أولاً، بواجهات مبنية من اليمين إلى اليسار من البداية لا مقلوبة من قالب إنجليزي، ونضيف النسخة الإنجليزية حين تحتاجها.',
        },
        {
          q: 'ما خيارات الدعم بعد الإطلاق؟',
          a: 'للمواقع: تدير موقعك بنفسك من لوحة التحكم، أو تأخذ خطة شهرية نتولى فيها التعديلات والمحتوى وتحسين الظهور في محركات البحث. ولنظام ERP ثلاثة مستويات: أساسي بـ٨ ساعات شهرياً، وقياسي بـ٢٠ ساعة، وأولوية دون حد للساعات واستجابة خلال ٤ ساعات.',
        },
        {
          q: 'هل يمكن نقل بياناتنا من Excel إلى النظام الجديد؟',
          a: 'نعم. نرتّب بياناتك الحالية ونراجعها معك قبل نقلها إلى نظام ERP، حتى لا تنتقل الأخطاء نفسها إلى النظام الجديد.',
        },
      ],
    },
  },
  en: {
    about: {
      h2: { text: 'What is LUBB Integrated?', acc: 'LUBB Integrated' },
      answer: [
        'LUBB Integrated is a Saudi company based in Riyadh whose single team builds a business’s website, ERP system, automation, cloud infrastructure, brand, marketing, video and photography, then runs them with the business after launch. Instead of running operations across Excel, WhatsApp and several vendors that do not talk to each other, the business deals with one team under one contract and one point of accountability.',
        'The eight services work as one system: what comes in through the website reaches the ERP, and automation moves data between them without copy and paste. We build in Arabic and English, with ZATCA e-invoicing and PDPL requirements in mind, and serve Saudi Arabia and clients in the Netherlands.',
      ],
      facts: [
        { k: 'Headquarters', v: 'Riyadh, Saudi Arabia' },
        { k: 'Markets', v: 'Saudi Arabia, and the Netherlands through a partner based there' },
        { k: 'Services', v: 'Eight services, one team, one contract' },
        { k: 'Languages', v: 'Arabic and English' },
        { k: 'Contact', v: 'WhatsApp, with a reply within 4 business hours' },
      ],
    },
    solutions: {
      h2: { text: 'Solutions by type of business', acc: 'business' },
      lead: 'A scale-up, an online store or an established company: each gets stuck in a different place. Pick the one that looks like yours, and see which services to start with.',
    },
    aboutLink: 'About LUBB',
    allServices: 'All services',
    packagesLink: 'Packages and how we price',
    allWork: 'All work',
    assistantMore: 'How it works inside the ERP',
    faq: {
      h2: { text: 'Questions our clients ask', acc: 'Questions' },
      items: [
        {
          q: 'What does LUBB Integrated do?',
          a: 'Eight services with one team: websites and online stores, ERP systems, automation and platform integration, IT infrastructure and cloud, brand and design, marketing and content, visual production, and photography. You can start with one service and add the rest when you need them.',
        },
        {
          q: 'How do I start with LUBB?',
          a: 'Message us on WhatsApp. Tell us what is slowing your business down today, and we reply within 4 business hours to set a planning session. If you prefer the form, leave your details and we contact you within the same time.',
        },
        {
          q: 'Why one company instead of several vendors?',
          a: 'Because the gaps between vendors are where data and time get lost. When the website sits with one vendor, the accounting system with another and marketing with a third, nobody owns the whole picture. One team builds the parts, connects them, and is accountable for the whole result.',
        },
        {
          q: 'Do you work with Salla and Zid stores?',
          a: 'Yes. We design custom storefronts for Salla and Zid and connect them to stock and accounting within what the platform allows. When a store outgrows the platform, we build a standalone one.',
        },
        {
          q: 'Are your systems ready for ZATCA requirements?',
          a: 'We build invoicing systems with ZATCA e-invoicing Phase 2 (integration) requirements in mind. Connecting to the Fatoora platform involves registration steps specific to each business, and we take you through them.',
        },
        {
          q: 'Do you show prices on the website?',
          a: 'No. We set the cost after the planning session, once we understand your current systems and what you need. You receive a written proposal within 5 working days, and we do not ask for a budget before that.',
        },
        {
          q: 'What happens after I get in touch?',
          a: 'Three steps with clear timings: we reply within 4 business hours, hold a planning session within 48 hours, and send you a written plan with the parts, phases and cost within 5 working days.',
        },
        {
          q: 'Who runs the system after launch?',
          a: 'The same team that built it. We stay responsible with you for running and developing it, so you are not looking for a new vendor when you need a change or something breaks.',
        },
        {
          q: 'Do you work with companies outside Riyadh?',
          a: 'Yes. We are based in Riyadh and work with businesses across Saudi Arabia, with sessions held remotely. We also serve clients in the Netherlands through a partner based there.',
        },
        {
          q: 'Do you have set packages, and how is the cost worked out?',
          a: 'Yes. The Packages page lists our website and store, ERP, marketing and brand packages, with what each includes and its delivery window. The cost moves with scope, links to your systems, data migration, languages and support after launch, so you pick the closest package and receive the cost in the written proposal after the planning session.',
        },
        {
          q: 'How long does a website or store take to build?',
          a: 'It depends on the package: 5–7 days for a landing page, 10–14 days for a company site of up to 5 pages, 21–30 days for a business site of up to 15 pages, and 35–50 days for an online store. Timelines for ERP and automation are set in the written proposal.',
        },
        {
          q: 'Do you build websites in Arabic and English?',
          a: 'Yes. We write and design in Arabic first, with right-to-left layouts built in from the start rather than flipped from an English template, and add the English version when you need it.',
        },
        {
          q: 'What support options are there after launch?',
          a: 'For websites, you run the site yourself from the dashboard, or take a monthly plan where we handle changes, content and SEO. For the ERP there are three levels: Basic at 8 hours a month, Standard at 20 hours, and Priority with no hour cap and a response within 4 hours.',
        },
        {
          q: 'Can you move our data from Excel into the new system?',
          a: 'Yes. We clean up and review your current data with you before moving it into the ERP, so the same errors do not carry over into the new system.',
        },
      ],
    },
  },
};
