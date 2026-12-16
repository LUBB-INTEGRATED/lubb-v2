// Brand & creative service page. Sources: IA v2 §4.6, Content V4 "Brand & Creative". Proof or silence (PRODUCT.md).
import type { Lang, ServicePage } from '@/lib/site/types';

export const brand: Record<Lang, ServicePage> = {
  ar: {
    id: 'brand',
    slug: 'brand-creative',
    meta: {
      title: 'تصميم الشعار والهوية البصرية | لُبّ المتكاملة',
      description:
        'تصميم شعار شركة سعودية وهوية بصرية ودليل استخدام كامل، من فريق في الرياض يطبّق الهوية على موقعك ومنصاتك ومطبوعاتك. احجز جلسة ونرد عليك خلال ٤ ساعات عمل.',
    },
    name: 'الهوية والتصميم',
    hero: {
      h1: { text: 'هوية بصرية واحدة في كل ما يراه عميلك', acc: 'هوية بصرية' },
      lead: 'نصمم شعارك وهويتك ودليل استخدامها، ثم نطبّقها على موقعك ومنصاتك ومطبوعاتك. الفريق الذي يصمم الهوية هو نفسه الذي يبني ما تعيش عليه.',
      primary: 'احجز جلسة معمارية لمشروعك',
      secondary: { label: 'تصفح خدمات الهوية', href: '#offer' },
    },
    pain: {
      h2: { text: 'الهوية المتفرقة تُضعف ثقة المشتري', acc: 'المتفرقة' },
      text: 'ألوان الموقع غير ألوان العرض التقديمي، والشعار يتغير من منشور لآخر. هذا التباين يربك العميل ويجعل منشأتك تبدو أصغر من حجمها. نجمع كل عنصر بصري في دليل واحد يضبط الاستخدام في كل القنوات، لفريقك ولمورديك.',
    },
    offer: {
      h2: { text: 'ما نصممه لعلامتك', acc: 'علامتك' },
      items: [
        { title: 'استراتيجية العلامة', text: 'وثيقة تحدد موقع علامتك وجمهورها ونبرة صوتها، قبل أن نرسم أي خط.' },
        { title: 'الشعار', text: 'شعار أساسي بالعربية والإنجليزية بكل إصداراته، أو تحديث لشعار قائم يحافظ على ما يعرفه عملاؤك.' },
        { title: 'دليل الهوية البصرية', text: 'الألوان والخطوط وقواعد الاستخدام في دليل كامل، أو دليل مختصر من صفحتين لمن يبدأ.' },
        { title: 'التصميم الجرافيكي', text: 'منشورات وكاروسيلات وإنفوغرافيك وبانرات ومطبوعات، كلها على النظام البصري نفسه.' },
        { title: 'التغليف وقوائم الطعام', text: 'ملصقات وصناديق وأغلفة لمنتجاتك، وقوائم طعام للمطاعم.' },
        { title: 'الهوية على الشاشة', text: 'ننقل الهوية إلى واجهات موقعك ونظامك، لأن فريقنا نفسه يبنيها.' },
      ],
    },
    groups: {
      h2: { text: 'خدمات الهوية والتصميم بالتفصيل', acc: 'بالتفصيل' },
      items: [
        {
          title: 'الهوية التجارية',
          items: [
            'وثيقة استراتيجية العلامة',
            'تصميم الشعار الأساسي بالعربية والإنجليزية وكل إصداراته',
            'تحديث شعار قائم أو تجديده',
            'دليل الهوية البصرية الكامل',
            'دليل هوية مختصر من صفحتين',
            'توقيع البريد الإلكتروني',
            'بطاقات العمل',
            'حزمة السوشيال ميديا: صورة الحساب والغلاف والهايلايت',
            'العروض التقديمية للمستثمرين (Pitch Deck)',
            'جلسة استشارة هوية',
          ],
        },
        {
          title: 'التصميم الجرافيكي',
          items: [
            'منشورات سوشيال بمقاس واحد أو عدة مقاسات',
            'كاروسيل من ٥ أو ١٠ شرائح',
            'إنفوغرافيك بسيط أو مفصّل',
            'بانرات وإعلانات رقمية',
            'قوائم طعام للمطاعم',
            'فلايرات وبوسترات',
            'تصميم التغليف: ملصقات وصناديق وأغلفة',
            'تنقية الصور وتصحيح الألوان',
          ],
        },
      ],
    },
    tiers: {
      h2: { text: 'باقات الهوية المجمّعة', acc: 'المجمّعة' },
      lead: 'لمن يريد البدء بحزمة واضحة. نعدّل كل باقة على نطاقك بعد الجلسة.',
      note: 'لا نعرض الأسعار هنا. تستلم عرضاً مكتوباً بالأجزاء والتكلفة بعد الجلسة.',
      items: [
        { code: 'BRAND LAUNCH', title: 'باقة إطلاق الهوية', text: 'شعار ودليل هوية وحزمة السوشيال ميديا، لتبدأ بهوية مكتملة من اليوم الأول.' },
        { code: 'CONTENT STARTER', title: 'باقة محتوى البداية', text: 'مجموعة أولى من تصاميم المنشورات والكاروسيلات على هويتك، لتبدأ النشر بنظام بصري ثابت.' },
        { code: 'BRAND + DIGITAL', title: 'باقة الهوية والحضور الرقمي', text: 'هوية كاملة وموقع إلكتروني وحزمة السوشيال ميديا، يبنيها فريق واحد بعقد واحد.' },
      ],
    },
    faq: {
      h2: { text: 'أسئلة شائعة عن الهوية', acc: 'الهوية' },
      items: [
        {
          q: 'كم تكلفة تصميم الهوية؟',
          a: 'نحدد السعر بعد الجلسة، لأنه يعتمد على النطاق: شعار فقط، أو هوية كاملة بدليلها، أو هوية مع موقع. تستلم عرضاً مكتوباً بالأجزاء والتكلفة خلال ٥ أيام من الجلسة.',
        },
        {
          q: 'كم يستغرق تصميم الشعار والهوية؟',
          a: 'يعتمد على النطاق وعدد جولات المراجعة. نضع الجدول الزمني في العرض المكتوب، فتعرفه قبل أن نبدأ.',
        },
        {
          q: 'لدينا شعار قائم، هل يجب أن نغيّره؟',
          a: 'ليس بالضرورة. نقيّم شعارك الحالي في الجلسة، وأحياناً يكفي تحديثه وضبط استخدامه في دليل بدل تغييره بالكامل.',
        },
        {
          q: 'هل تصممون الهوية بالعربية والإنجليزية؟',
          a: 'نعم. نصمم الشعار باللغتين بكل إصداراته، ونضبط الخطوط وقواعد استخدامها في اللغتين داخل الدليل.',
        },
        {
          q: 'هل تطبّقون الهوية على الموقع والمطبوعات؟',
          a: 'نعم. الفريق نفسه يبني المواقع والأنظمة وينتج المحتوى، فتنتقل الهوية إلى موقعك وحساباتك وتغليفك دون أن تمر بمورد آخر.',
        },
        {
          q: 'هل يمكن طلب تصاميم منفردة دون هوية كاملة؟',
          a: 'نعم. تصاميم السوشيال والبانرات والمطبوعات والتغليف متاحة كطلبات منفردة، ونبنيها على هويتك الحالية.',
        },
      ],
    },
    related: ['web', 'marketing', 'photo'],
    close: {
      h2: { text: 'ابدأ بتقييم هويتك الحالية', acc: 'هويتك' },
      text: 'في الجلسة نراجع هويتك الحالية، ونحدد ما نحتفظ به وما نبنيه من جديد. نرد على طلبك خلال ٤ ساعات عمل.',
    },
  },
  en: {
    id: 'brand',
    slug: 'brand-creative',
    meta: {
      title: 'Logo and brand identity design | LUBB Integrated',
      description:
        'Branding agency in Saudi Arabia: logo, visual identity and brand guide, applied by one Riyadh team to your website, platforms and print, and kept consistent.',
    },
    name: 'Brand and design',
    hero: {
      h1: { text: 'One visual identity in everything your customer sees', acc: 'visual identity' },
      lead: 'We design your logo, your identity and the guide for using it, then apply it to your website, platforms and print. The team that designs the brand also builds what it lives on.',
      primary: 'Book an architecture session',
      secondary: { label: 'See brand services', href: '#offer' },
    },
    pain: {
      h2: { text: 'A scattered identity costs you the buyer’s trust', acc: 'scattered' },
      text: 'The website uses one set of colours, the sales deck another, and the logo shifts from post to post. That inconsistency confuses customers and makes your company look smaller than it is. We bring every visual element into one guide that sets the rules across every channel, for your team and your suppliers.',
    },
    offer: {
      h2: { text: 'What we design for your brand', acc: 'your brand' },
      items: [
        { title: 'Brand strategy', text: 'A document that sets your position, audience and tone of voice before we draw a single line.' },
        { title: 'Logo', text: 'A primary logo in Arabic and English with every version, or a refresh of an existing logo that keeps what your customers already know.' },
        { title: 'Brand guidelines', text: 'Colours, type and usage rules in a full guide, or a two-page short guide for companies just starting out.' },
        { title: 'Graphic design', text: 'Posts, carousels, infographics, banners and print, all on the same visual system.' },
        { title: 'Packaging and menus', text: 'Labels, boxes and sleeves for your products, and menus for restaurants.' },
        { title: 'The brand on screen', text: 'We carry the identity into the interfaces of your website and systems, because our own team builds them.' },
      ],
    },
    groups: {
      h2: { text: 'Brand and design services in detail', acc: 'in detail' },
      items: [
        {
          title: 'Brand identity',
          items: [
            'Brand strategy document',
            'Primary logo in Arabic and English, all versions',
            'Logo refresh or redesign',
            'Full brand guidelines',
            'Two-page short brand guide',
            'Email signature',
            'Business cards',
            'Social media kit: profile image, cover and highlights',
            'Pitch decks',
            'Brand consultation session',
          ],
        },
        {
          title: 'Graphic design',
          items: [
            'Social posts in one size or several',
            'Carousels of 5 or 10 slides',
            'Simple or detailed infographics',
            'Banners and digital ads',
            'Restaurant menus',
            'Flyers and posters',
            'Packaging design: labels, boxes and sleeves',
            'Photo retouching and colour correction',
          ],
        },
      ],
    },
    tiers: {
      h2: { text: 'Brand bundles', acc: 'bundles' },
      lead: 'For companies that want to start with a clear package. We adjust each bundle to your scope after the session.',
      note: 'Prices are not listed here. You receive a written proposal with the parts and cost after the session.',
      items: [
        { code: 'BRAND LAUNCH', title: 'Brand launch bundle', text: 'Logo, brand guide and social media kit, so you start with a complete identity from day one.' },
        { code: 'CONTENT STARTER', title: 'Content starter bundle', text: 'A first set of post and carousel designs on your identity, so you start publishing on a steady visual system.' },
        { code: 'BRAND + DIGITAL', title: 'Brand and digital bundle', text: 'A full identity, a website and a social media kit, built by one team under one contract.' },
      ],
    },
    faq: {
      h2: { text: 'Common questions about brand design', acc: 'brand design' },
      items: [
        {
          q: 'How much does a brand identity cost?',
          a: 'We set the price after the session, because it depends on scope: a logo only, a full identity with its guide, or an identity with a website. You receive a written proposal with the parts and cost within 5 days of the session.',
        },
        {
          q: 'How long does a logo and identity take?',
          a: 'It depends on the scope and the number of review rounds. The timeline is in the written proposal, so you know it before we start.',
        },
        {
          q: 'We already have a logo. Do we need a new one?',
          a: 'Not necessarily. We assess your current logo in the session. Often a refresh and clear usage rules in a guide are enough, rather than a full redesign.',
        },
        {
          q: 'Do you design identities in Arabic and English?',
          a: 'Yes. We design the logo in both languages with every version, and set the type and its usage rules for both languages in the guide.',
        },
        {
          q: 'Do you apply the identity to the website and print?',
          a: 'Yes. The same team builds websites and systems and produces content, so the identity moves into your website, accounts and packaging without passing through another supplier.',
        },
        {
          q: 'Can we order single designs without a full identity?',
          a: 'Yes. Social designs, banners, print and packaging are available as single orders, built on your current identity.',
        },
      ],
    },
    related: ['web', 'marketing', 'photo'],
    close: {
      h2: { text: 'Start with a review of your current brand', acc: 'current brand' },
      text: 'In the session we review your current identity and decide what to keep and what to build new. We reply to your request within 4 business hours.',
    },
  },
};
