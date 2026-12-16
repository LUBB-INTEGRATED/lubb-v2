// Brand & creative service page. Sources: IA v2 §4.6, Content V4 "Brand & Creative". Proof or silence (PRODUCT.md).
import type { Lang, ServicePage } from '@/lib/site/types';

export const brand: Record<Lang, ServicePage> = {
  ar: {
    id: 'brand',
    slug: 'brand-creative',
    meta: {
      title: 'تصميم شعار وهوية بصرية في الرياض | لُبّ المتكاملة',
      description:
        'شعارك يتغيّر بين الموقع والمنشورات والمطبوعات؟ نصمم في الرياض شعاراً وهوية بصرية ودليل استخدام، ونطبّقها على موقعك ومنصاتك لتظهر منشأتك بصورة واحدة.',
    },
    name: 'الهوية والتصميم',
    hero: {
      h1: { text: 'شعار وهوية بصرية تُظهر منشأتك بصورة واحدة', acc: 'هوية بصرية' },
      lead: 'الشعار بلون في الموقع وبلون آخر في العرض التقديمي، وكل مصمم أو مطبعة يعمل بنسخته، فتبدو منشأتك أصغر من حجمها. نصمم شعارك وهويتك ودليل استخدامها، ثم يطبّقها الفريق نفسه على موقعك ومنصاتك ومطبوعاتك.',
      secondary: { label: 'تصفح خدمات الهوية', href: '#offer' },
    },
    pain: {
      h2: { text: 'الهوية المتفرقة تُضعف ثقة المشتري', acc: 'المتفرقة' },
      text: 'ألوان الموقع غير ألوان العرض التقديمي، والشعار يتغيّر من منشور لآخر، لأن كل جهة تعمل بملف مختلف ولا أحد يملك الصورة كاملة. عميلك يلاحظ هذا التباين قبل أن يقرأ عرضك، فتبدو منشأتك أصغر من حجمها. نجمع كل عنصر بصري في دليل واحد يضبط الاستخدام في كل القنوات، لفريقك ولمورديك.',
    },
    offer: {
      h2: { text: 'ما نصممه لعلامتك', acc: 'علامتك' },
      items: [
        { title: 'استراتيجية العلامة', text: 'وثيقة تحدد موقع علامتك وجمهورها ونبرة صوتها، قبل أن نرسم أي خط.' },
        { title: 'الشعار', text: 'شعار أساسي بالعربية والإنجليزية بكل إصداراته، أو تحديث لشعار قائم يحافظ على ما يعرفه عملاؤك.' },
        { title: 'دليل الهوية البصرية', text: 'الألوان والخطوط وقواعد الاستخدام في دليل كامل، أو دليل مختصر من صفحتين لمن يبدأ.' },
        { title: 'التصميم الجرافيكي', text: 'منشورات وكاروسيلات وإنفوغرافيك وبانرات ومطبوعات، كلها على النظام البصري نفسه.' },
        { title: 'التغليف وقوائم الطعام', text: 'ملصقات وصناديق وأغلفة لمنتجاتك، وقوائم طعام للمطاعم.' },
        { title: 'الهوية على الشاشة', text: 'ننقل الهوية إلى واجهات موقعك ونظامك، لأن فريقنا نفسه يبنيها، فلا تضيع بين المصمم والمبرمج.' },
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
      lead: 'لمن يريد البدء بحزمة واضحة. نعدّل كل باقة على نطاقك بعد جلسة التخطيط.',
      note: 'لا نعرض الأسعار هنا. تستلم عرضاً مكتوباً بالأجزاء والتكلفة بعد جلسة التخطيط.',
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
          a: 'نحدد السعر بعد جلسة التخطيط، لأنه يعتمد على النطاق: شعار فقط، أو هوية كاملة بدليلها، أو هوية مع موقع. تستلم عرضاً مكتوباً بالأجزاء والتكلفة خلال ٥ أيام من الجلسة.',
        },
        {
          q: 'كم يستغرق تصميم الشعار والهوية؟',
          a: 'يعتمد على النطاق وعدد جولات المراجعة. نضع الجدول الزمني في العرض المكتوب، فتعرفه قبل أن نبدأ.',
        },
        {
          q: 'لدينا شعار قائم، هل يجب أن نغيّره؟',
          a: 'ليس بالضرورة. نقيّم شعارك الحالي في جلسة التخطيط، وأحياناً يكفي تحديثه وضبط استخدامه في دليل بدل تغييره بالكامل.',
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
        {
          q: 'كيف نبدأ؟',
          a: 'اكتب لنا على واتساب ما الذي لا يعجبك في هويتك اليوم. نرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط خلال ٤٨ ساعة، ثم تستلم عرضاً مكتوباً بالأجزاء والجدول الزمني والتكلفة خلال ٥ أيام.',
        },
        {
          q: 'هل تعملون مع منشآت خارج الرياض؟',
          a: 'نعم. مقرنا الرياض ونعمل مع منشآت في أنحاء المملكة، وتُعقد جلسة التخطيط عن بُعد.',
        },
      ],
    },
    related: ['web', 'marketing', 'photo'],
    close: {
      h2: { text: 'أخبرنا أين تتشتت هويتك', acc: 'هويتك' },
      text: 'اكتب لنا على واتساب أين تبدو هويتك مختلفة اليوم: الموقع، أو الحسابات، أو المطبوعات. نرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط نراجع فيها هويتك الحالية، ونقرر معك ما نحتفظ به وما نبنيه من جديد.',
    },
  },
  en: {
    id: 'brand',
    slug: 'brand-creative',
    meta: {
      title: 'Logo and brand identity design in Riyadh | LUBB Integrated',
      description:
        'Logo looks different on your website, posts and print? We design a logo, visual identity and brand guide in Riyadh, then apply them to your website and platforms.',
    },
    name: 'Brand and design',
    hero: {
      h1: { text: 'A logo and visual identity that make you look like one company', acc: 'visual identity' },
      lead: 'One colour on the website, another in the sales deck, and every designer or printer working from their own file, so your company looks smaller than it is. We design your logo, identity and brand guide, then the same team applies them to your website, platforms and print.',
      secondary: { label: 'See brand services', href: '#offer' },
    },
    pain: {
      h2: { text: 'A scattered identity costs you the buyer’s trust', acc: 'scattered' },
      text: 'The website uses one set of colours, the sales deck another, and the logo shifts from post to post, because every supplier works from a different file and nobody owns the whole picture. Customers notice before they read your offer, and your company looks smaller than it is. We bring every visual element into one guide that sets the rules across every channel, for your team and your suppliers.',
    },
    offer: {
      h2: { text: 'What we design for your brand', acc: 'your brand' },
      items: [
        { title: 'Brand strategy', text: 'A document that sets your position, audience and tone of voice before we draw a single line.' },
        { title: 'Logo', text: 'A primary logo in Arabic and English with every version, or a refresh of an existing logo that keeps what your customers already know.' },
        { title: 'Brand guidelines', text: 'Colours, type and usage rules in a full guide, or a two-page short guide for companies just starting out.' },
        { title: 'Graphic design', text: 'Posts, carousels, infographics, banners and print, all on the same visual system.' },
        { title: 'Packaging and menus', text: 'Labels, boxes and sleeves for your products, and menus for restaurants.' },
        { title: 'The brand on screen', text: 'We carry the identity into the interfaces of your website and systems, because our own team builds them, so nothing gets lost between designer and developer.' },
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
      lead: 'For companies that want to start with a clear package. We adjust each bundle to your scope after the planning session.',
      note: 'Prices are not listed here. You receive a written proposal with the parts and cost after the planning session.',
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
          a: 'We set the price after the planning session, because it depends on scope: a logo only, a full identity with its guide, or an identity with a website. You receive a written proposal with the parts and cost within 5 days of the session.',
        },
        {
          q: 'How long does a logo and identity take?',
          a: 'It depends on the scope and the number of review rounds. The timeline is in the written proposal, so you know it before we start.',
        },
        {
          q: 'We already have a logo. Do we need a new one?',
          a: 'Not necessarily. We assess your current logo in the planning session. Often a refresh and clear usage rules in a guide are enough, rather than a full redesign.',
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
        {
          q: 'How do we start?',
          a: 'Message us on WhatsApp with what bothers you about your brand today. We reply within 4 business hours to set a planning session within 48 hours, and you receive a written proposal with the parts, timeline and cost within 5 days.',
        },
        {
          q: 'Do you work with companies outside Riyadh?',
          a: 'Yes. We are based in Riyadh and work with businesses across Saudi Arabia, and the planning session is held remotely.',
        },
      ],
    },
    related: ['web', 'marketing', 'photo'],
    close: {
      h2: { text: 'Tell us where your brand falls apart', acc: 'your brand' },
      text: 'Message us on WhatsApp with where your brand looks different today: the website, the social accounts or the print. We reply within 4 business hours to set a planning session where we review your current identity and decide with you what to keep and what to build new.',
    },
  },
};
