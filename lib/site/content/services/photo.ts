// Photography studio service page. Sources: IA v2 §4.7أ, Content V4 "Photography Studio". Proof or silence (PRODUCT.md):
// the in-house team and equipment are confirmed by the owner; no gear list, team names or "95% of agencies" claim.
import type { Lang, ServicePage } from '@/lib/site/types';

export const photo: Record<Lang, ServicePage> = {
  ar: {
    id: 'photo',
    slug: 'photography-studio',
    meta: {
      title: 'استوديو تصوير احترافي في الرياض | لُبّ المتكاملة',
      description:
        'صور جاهزة لا تشبه منتجك ولا مكانك؟ استوديو تصوير في الرياض بفريق ومعدات داخلية: منتجات وشركات وفعاليات وتصوير جوي، تدخل صوره مباشرة في موقعك وحملاتك.',
    },
    name: 'استوديو التصوير',
    hero: {
      h1: { text: 'استوديو تصوير داخلي، بفريقنا ومعداتنا', acc: 'استوديو تصوير' },
      lead: 'صور من الإنترنت يستخدمها منافسوك أيضاً، أو لقطات جوال لا تليق بمنتجك، ومصور مستقل يسلّم ملفات لا يعرف أين ستُستخدم. نصوّر منتجاتك وفريقك ومكانك وفعالياتك بفريق تصوير داخلي ومعدات نملكها، فتدخل الصور مباشرة في موقعك ومتجرك وحملاتك وهويتك.',
      secondary: { label: 'تصفح خدمات التصوير', href: '#offer' },
    },
    pain: {
      h2: { text: 'الصور الجاهزة تُفقد علامتك مصداقيتها', acc: 'الصور الجاهزة' },
      text: 'المشتري السعودي يثق بما يراه. حين تعرض منتجك بصور الإنترنت نفسها التي يستخدمها منافسوك، أو بلقطات لا تُظهر تفاصيله، تبدو منشأتك بلا كيان حقيقي. نوثّق بيئة عملك ومنتجاتك كما هي، بصور حصرية لك جاهزة لكل قناة.',
    },
    offer: {
      h2: { text: 'خدمات التصوير والإنتاج', acc: 'التصوير' },
      items: [
        { title: 'تصوير المنتجات', text: 'للمتاجر الإلكترونية والكتالوجات: خلفيات نظيفة، وزوايا متعددة، ولقطات ماكرو للتفاصيل.' },
        { title: 'تصوير الشركات', text: 'صور رسمية للقيادات، وصور الفريق وبيئة العمل، ولقطات لموقعك وعروضك التقديمية.' },
        { title: 'تغطية الفعاليات', text: 'المؤتمرات والمعارض وإطلاق المنتجات وتوقيع الاتفاقيات، مع موعد تسليم نتفق عليه قبل الفعالية.' },
        { title: 'التصوير الإعلاني', text: 'حملات بصرية كاملة بسيناريوهات تصوير مصممة لمنتجك.' },
        { title: 'العقارات والتصوير الجوي', text: 'تصوير داخلي للمساحات، ولقطات بانورامية، وتصوير جوي بالدرون للعقارات والمشاريع.' },
        { title: 'الإنتاج الإعلامي', text: 'فيديو إعلاني وتعريفي ومقابلات وريلز وتسجيل بودكاست، من السيناريو إلى التسليم.' },
      ],
    },
    groups: {
      h2: { text: 'مجالات التصوير بالتفصيل', acc: 'بالتفصيل' },
      items: [
        {
          title: 'تصوير المنتجات',
          items: ['خلفيات نظيفة للمتاجر الإلكترونية', 'لقطات بزوايا متعددة', 'لقطات ماكرو للتفاصيل', 'صور الكتالوجات'],
        },
        {
          title: 'تصوير الفعاليات',
          items: ['المؤتمرات والمعارض', 'إطلاق المنتجات', 'حفلات الشركات', 'توقيع الاتفاقيات'],
        },
        {
          title: 'تصوير الشركات',
          items: ['صور رسمية للقيادات', 'صور الفريق', 'صور بيئة العمل', 'لقطات للموقع الإلكتروني'],
        },
        {
          title: 'التصوير الإعلاني',
          items: ['حملات بصرية كاملة', 'سيناريوهات تصوير مصممة', 'لقطات للإعلانات المدفوعة'],
        },
        {
          title: 'المطاعم والأطعمة',
          items: ['صور قوائم الطعام', 'محتوى حملات تيك توك وإنستقرام', 'تصوير من داخل المطبخ'],
        },
        {
          title: 'العقارات والتصوير الجوي',
          items: ['تصوير داخلي للمساحات', 'لقطات بانورامية و٣٦٠°', 'تصوير جوي بالدرون للعقارات والمشاريع والفعاليات'],
        },
        {
          title: 'الإنتاج الإعلامي',
          items: [
            'فيديو إعلاني للسوشيال والتلفزيون',
            'فيديو تعريفي للشركة',
            'مقابلات القيادات',
            'ريلز تيك توك وإنستقرام',
            'تسجيل البودكاست بالصوت والصورة',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'أسئلة شائعة عن التصوير', acc: 'التصوير' },
      items: [
        {
          q: 'هل التصوير في الاستوديو أم في موقعنا؟',
          a: 'الاثنان. نصوّر المنتجات في الاستوديو، ونأتي إلى مكتبك أو مصنعك أو فعاليتك حين يتطلب التصوير ذلك.',
        },
        {
          q: 'هل فريق التصوير تابع للُبّ أم مصورون مستقلون؟',
          a: 'فريق التصوير جزء من فريق لُبّ، والمعدات ملكنا. لذلك يتابع العمل الفريق نفسه من التصوير إلى استخدام الصور في موقعك وحملاتك.',
        },
        {
          q: 'كم تكلفة جلسة التصوير؟',
          a: 'تعتمد على نوع التصوير وعدد اللقطات والمواقع والمدة. نحدد السعر بعد جلسة التخطيط في عرض مكتوب.',
        },
        {
          q: 'متى نستلم الصور؟',
          a: 'يعتمد على حجم العمل والمعالجة المطلوبة. في الفعاليات نتفق مسبقاً على تسليم سريع لصور النشر الأولى، ونسلّم بقية المجموعة بعد المعالجة.',
        },
        {
          q: 'هل تصوّرون بالدرون؟',
          a: 'نعم، للعقارات والمشاريع الكبيرة والفعاليات، بحسب ما يسمح به الموقع وتصاريح التصوير الجوي.',
        },
        {
          q: 'هل يمكن ربط التصوير بالتسويق والهوية؟',
          a: 'نعم. الصور التي ننتجها تدخل مباشرة في حملاتك ودليل هويتك وموقعك، لأن الفريق نفسه يدير هذه الخدمات.',
        },
        {
          q: 'كيف نبدأ؟',
          a: 'اكتب لنا على واتساب ما تحتاج تصويره ولأي قناة. نرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط خلال ٤٨ ساعة، ثم تستلم عرضاً مكتوباً بالتكلفة خلال ٥ أيام.',
        },
      ],
    },
    related: ['marketing', 'brand', 'video'],
    close: {
      h2: { text: 'صوّر منشأتك كما هي فعلاً', acc: 'كما هي' },
      text: 'اكتب لنا على واتساب ما تحتاج تصويره: منتجات، أو فريق، أو مكان، أو فعالية. نرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط نتفق فيها على ما نصوّره، وأين، ولأي قناة.',
    },
  },
  en: {
    id: 'photo',
    slug: 'photography-studio',
    meta: {
      title: 'Photography studio in Riyadh | LUBB Integrated',
      description:
        'Stock photos that look nothing like your product? A Riyadh photo studio with its own team and equipment: products, people, events and drone, ready for your website.',
    },
    name: 'Photo studio',
    hero: {
      h1: { text: 'An in-house photography studio, with our own team', acc: 'photography studio' },
      lead: 'Stock images your competitors also use, phone shots that undersell your product, and a freelancer who hands over files without knowing where they will be used. We photograph your products, team, space and events with an in-house team and equipment we own, so real images go straight into your website, store, campaigns and brand.',
      secondary: { label: 'See photography services', href: '#offer' },
    },
    pain: {
      h2: { text: 'Stock photos cost your brand its credibility', acc: 'Stock photos' },
      text: 'Buyers trust what they can see. When you show your product in the same stock images your competitors use, or in shots that hide its details, your company looks like it has no real presence. We document your workplace and products as they are, in images that belong only to you and are ready for every channel.',
    },
    offer: {
      h2: { text: 'Photography and production services', acc: 'Photography' },
      items: [
        { title: 'Product photography', text: 'For online stores and catalogues: clean backgrounds, multiple angles and macro shots of the details.' },
        { title: 'Corporate photography', text: 'Leadership portraits, team and workplace photos, and images for your website and presentations.' },
        { title: 'Event coverage', text: 'Conferences, exhibitions, product launches and signings, with a delivery time agreed before the event.' },
        { title: 'Advertising photography', text: 'Complete visual campaigns with shoot scenarios designed for your product.' },
        { title: 'Real estate and aerial', text: 'Interior photography, panoramic shots, and drone photography for properties and projects.' },
        { title: 'Media production', text: 'Ad films, company videos, interviews, reels and podcast recording, from script to delivery.' },
      ],
    },
    groups: {
      h2: { text: 'Photography services in detail', acc: 'in detail' },
      items: [
        {
          title: 'Product photography',
          items: ['Clean backgrounds for online stores', 'Multiple angles', 'Macro shots of details', 'Catalogue photography'],
        },
        {
          title: 'Event coverage',
          items: ['Conferences and exhibitions', 'Product launches', 'Company celebrations', 'Agreement signings'],
        },
        {
          title: 'Corporate photography',
          items: ['Leadership portraits', 'Team photos', 'Workplace and culture photos', 'Website imagery'],
        },
        {
          title: 'Advertising photography',
          items: ['Complete visual campaigns', 'Designed shoot scenarios', 'Images for paid ads'],
        },
        {
          title: 'Restaurants and food',
          items: ['Menu photography', 'Content for TikTok and Instagram campaigns', 'Behind-the-kitchen shoots'],
        },
        {
          title: 'Real estate and aerial',
          items: ['Interior photography', 'Panoramic and 360° shots', 'Drone photography for properties, projects and events'],
        },
        {
          title: 'Media production',
          items: ['Ad films for social and TV', 'Company introduction videos', 'Leadership interviews', 'TikTok and Instagram reels', 'Podcast recording, audio and video'],
        },
      ],
    },
    faq: {
      h2: { text: 'Common questions about photography', acc: 'photography' },
      items: [
        {
          q: 'Do you shoot in the studio or at our site?',
          a: 'Both. We shoot products in the studio, and come to your office, factory or event when the shoot calls for it.',
        },
        {
          q: 'Is the photography team part of LUBB or freelance?',
          a: 'The photography team is part of the LUBB team, and the equipment is ours. The same team follows the work from the shoot to the images in your website and campaigns.',
        },
        {
          q: 'How much does a photo shoot cost?',
          a: 'It depends on the type of shoot, the number of images, the locations and the duration. We set the price after the planning session, in a written proposal.',
        },
        {
          q: 'When do we receive the photos?',
          a: 'It depends on the volume and the editing required. For events we agree in advance on a fast delivery of the first images for publishing, and deliver the full set after editing.',
        },
        {
          q: 'Do you offer drone photography?',
          a: 'Yes, for properties, large projects and events, subject to what the location and aerial filming permits allow.',
        },
        {
          q: 'Can the shoot feed our marketing and brand?',
          a: 'Yes. The images we produce go straight into your campaigns, brand guide and website, because the same team runs those services.',
        },
        {
          q: 'How do we start?',
          a: 'Message us on WhatsApp with what you need photographed and for which channel. We reply within 4 business hours to set a planning session within 48 hours, and you receive a written proposal with the cost within 5 days.',
        },
      ],
    },
    related: ['marketing', 'brand', 'video'],
    close: {
      h2: { text: 'Show your company as it really is', acc: 'as it really is' },
      text: 'Message us on WhatsApp with what you need photographed: products, people, a space or an event. We reply within 4 business hours to set a planning session where we agree what to shoot, where, and for which channel.',
    },
  },
};
