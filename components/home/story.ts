// Homepage chapters added for search, answer engines and the story spine (IA v2 §8, §12):
// a direct definition of LUBB, the three business types, links into the inner pages, and the homepage FAQ.
// Proof or silence: every fact below is in PRODUCT.md; nothing is invented.
import type { Faq, Heading, Lang } from '@/lib/site/types';

export type HomeStory = {
  about: { h2: Heading; answer: string[]; facts: { k: string; v: string }[] };
  solutions: { h2: Heading; lead: string };
  allServices: string;
  allWork: string;
  workLead: string;
  assistantMore: string;
  faq: { h2: Heading; items: Faq[] };
};

export const HOME_STORY: Record<Lang, HomeStory> = {
  ar: {
    about: {
      h2: { text: 'ما هي لُبّ المتكاملة؟', acc: 'لُبّ' },
      answer: [
        'لُبّ المتكاملة شركة سعودية مقرها الرياض، تبني التشغيل الرقمي الكامل للمنشآت وتشغّله معها: الموقع والمتجر، ونظام ERP، والأتمتة وربط المنصات، والبنية السحابية، والهوية، والتسويق، والإنتاج المرئي والتصوير.',
        'تعمل الخدمات الثماني كمنظومة واحدة يبنيها فريق واحد، بعقد واحد ونقطة مسؤولية واحدة، بدل خمس جهات منفصلة. نبني بالعربية والإنجليزية، ومع مراعاة متطلبات الفوترة الإلكترونية (زاتكا) ونظام حماية البيانات الشخصية.',
      ],
      facts: [
        { k: 'المقر', v: 'الرياض، المملكة العربية السعودية' },
        { k: 'الأسواق', v: 'السعودية، وهولندا عبر شريك مقيم هناك' },
        { k: 'الخدمات', v: 'ثماني خدمات بفريق واحد' },
        { k: 'اللغات', v: 'العربية والإنجليزية' },
        { k: 'الرد', v: 'خلال ٤ ساعات عمل' },
      ],
    },
    solutions: {
      h2: { text: 'حلول حسب نوع منشأتك', acc: 'منشأتك' },
      lead: 'لكل مرحلة احتياج مختلف. اختر ما يشبه شركتك، ونريك الخدمات التي تبدأ بها.',
    },
    allServices: 'كل الخدمات',
    allWork: 'كل دراسات الحالة',
    workLead: 'شاشات حقيقية من مشاريع سلّمناها. افتح أي مشروع لترى ما بنيناه.',
    assistantMore: 'كيف يعمل داخل نظام ERP',
    faq: {
      h2: { text: 'أسئلة يطرحها عملاؤنا', acc: 'أسئلة' },
      items: [
        {
          q: 'ماذا تقدم لُبّ المتكاملة؟',
          a: 'ثماني خدمات بفريق واحد: تطوير المواقع والمتاجر، وأنظمة ERP، والأتمتة وربط المنصات، والبنية التحتية والسحابة، والهوية والتصميم، والتسويق والمحتوى، والإنتاج المرئي، والتصوير. يمكنك البدء بخدمة واحدة وإضافة الباقي حين تحتاجه.',
        },
        {
          q: 'لماذا جهة واحدة بدل عدة موردين؟',
          a: 'لأن الفجوات بين الموقع والنظام المحاسبي والتسويق هي حيث تضيع البيانات والوقت. فريق واحد يبني الأجزاء ويربطها ببعض، ويتحمل مسؤولية النتيجة كاملة.',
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
          a: 'لا. نحدد التكلفة بعد الجلسة المعمارية، حين نفهم أنظمتك الحالية وما تحتاجه. تستلم عرضاً مكتوباً خلال ٥ أيام عمل، ولا نسألك عن الميزانية قبل ذلك.',
        },
        {
          q: 'ماذا يحدث بعد أن أتواصل معكم؟',
          a: 'نرد خلال ٤ ساعات عمل، ونعقد جلسة معمارية خلال ٤٨ ساعة، ثم ترسل لك خطة مكتوبة بالأجزاء والمراحل والتكلفة خلال ٥ أيام عمل.',
        },
        {
          q: 'هل تعملون مع شركات خارج الرياض؟',
          a: 'نعم. مقرنا الرياض ونعمل مع منشآت في أنحاء المملكة، وتُعقد الجلسات عن بُعد. ونخدم عملاء في هولندا عبر شريك مقيم هناك.',
        },
      ],
    },
  },
  en: {
    about: {
      h2: { text: 'What is LUBB Integrated?', acc: 'LUBB Integrated' },
      answer: [
        'LUBB Integrated is a Saudi company based in Riyadh that builds and runs a business’s whole digital operation: website and store, ERP system, automation and platform integration, cloud infrastructure, brand identity, marketing, video and photography.',
        'The eight services work as one system, built by one team under one contract and one point of accountability, instead of five separate vendors. We build in Arabic and English, with ZATCA e-invoicing and PDPL requirements in mind.',
      ],
      facts: [
        { k: 'Headquarters', v: 'Riyadh, Saudi Arabia' },
        { k: 'Markets', v: 'Saudi Arabia, and the Netherlands through a partner based there' },
        { k: 'Services', v: 'Eight services, one team' },
        { k: 'Languages', v: 'Arabic and English' },
        { k: 'Reply', v: 'Within 4 business hours' },
      ],
    },
    solutions: {
      h2: { text: 'Solutions by type of business', acc: 'business' },
      lead: 'Each stage needs something different. Pick the one that looks like your company, and see where to start.',
    },
    allServices: 'All services',
    allWork: 'All case studies',
    workLead: 'Real screens from projects we delivered. Open any project to see what we built.',
    assistantMore: 'How it works inside the ERP',
    faq: {
      h2: { text: 'Questions our clients ask', acc: 'Questions' },
      items: [
        {
          q: 'What does LUBB Integrated do?',
          a: 'Eight services with one team: websites and online stores, ERP systems, automation and platform integration, IT infrastructure and cloud, brand and design, marketing and content, visual production, and photography. You can start with one service and add the rest when you need them.',
        },
        {
          q: 'Why one company instead of several vendors?',
          a: 'Because the gaps between the website, the accounting system and marketing are where data and time get lost. One team builds the parts, connects them, and is accountable for the whole result.',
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
          a: 'No. We set the cost after the architecture session, once we understand your current systems and what you need. You receive a written proposal within 5 working days, and we do not ask for a budget before that.',
        },
        {
          q: 'What happens after I get in touch?',
          a: 'We reply within 4 business hours, hold an architecture session within 48 hours, and send you a written plan with the parts, phases and cost within 5 working days.',
        },
        {
          q: 'Do you work with companies outside Riyadh?',
          a: 'Yes. We are based in Riyadh and work with businesses across Saudi Arabia, with sessions held remotely. We also serve clients in the Netherlands through a partner based there.',
        },
      ],
    },
  },
};
