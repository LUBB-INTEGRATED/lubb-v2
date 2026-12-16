// Visual production service page. Sources: IA v2 §4.7, Content V4 "Visual Production". Proof or silence (PRODUCT.md).
import type { Lang, ServicePage } from '@/lib/site/types';

export const video: Record<Lang, ServicePage> = {
  ar: {
    id: 'video',
    slug: 'visual-production',
    meta: {
      title: 'إنتاج فيديو وموشن جرافيك في الرياض | لُبّ المتكاملة',
      description:
        'إنتاج فيديو في الرياض: موشن جرافيك عربي، ورندر ثلاثي الأبعاد، ومونتاج، وفيديو وأفاتار بالذكاء الاصطناعي لمنصاتك وحملاتك. احجز جلسة ونرد خلال ٤ ساعات عمل.',
    },
    name: 'الإنتاج المرئي',
    hero: {
      h1: { text: 'رسالتك المعقدة في فيديو يفهمه عميلك', acc: 'فيديو' },
      lead: 'ننتج موشن جرافيك ورندر ثلاثي الأبعاد ومونتاج وفيديو بالذكاء الاصطناعي، بالعربية والإنجليزية، لمنصاتك وحملاتك وعروضك. ويصوّر فريق التصوير الداخلي ما تحتاجه من لقطات حقيقية.',
      primary: 'احجز جلسة معمارية لمشروعك',
      secondary: { label: 'تصفح أنواع الإنتاج', href: '#offer' },
    },
    pain: {
      h2: { text: 'الخدمات المعقدة لا تُباع بالنصوص الطويلة', acc: 'النصوص الطويلة' },
      text: 'الأنظمة التقنية والخدمات المؤسسية تبدو جافة لمتخذ القرار حين تُشرح في صفحات. الفيديو القصير يختصر الشرح، ويعمل في الإعلان والموقع والعرض التقديمي معاً. وننتجه بالفريق نفسه الذي يبني منصاتك ويدير حملاتك.',
    },
    offer: {
      h2: { text: 'أنواع الإنتاج المرئي', acc: 'المرئي' },
      items: [
        { title: 'الموشن جرافيك', text: 'رسوم متحركة تشرح مسار عمل أو خدمة، بنصوص عربية وتعليق صوتي.' },
        { title: 'الثلاثي الأبعاد', text: 'رندر وأنيميشن لمنتجاتك ومشاريعك قبل تنفيذها، يناسب القطاع الصناعي والعقاري.' },
        { title: 'المونتاج', text: 'ريلز وفيديو تعريفي وهايلايت للفعاليات، مع ترجمة بالعربية والإنجليزية.' },
        { title: 'فيديو الذكاء الاصطناعي', text: 'تحويل الصور إلى فيديو، وأفاتارات ناطقة، ومشاهد وتعليق صوتي مولّد، حين يناسب ذلك الغرض.' },
        { title: 'التصوير الميداني', text: 'فريقنا يصوّر نصف يوم أو يوماً كاملاً في موقعك، ثم يحرر المادة ويسلّمها جاهزة للنشر.' },
      ],
    },
    groups: {
      h2: { text: 'تفاصيل خدمات الإنتاج', acc: 'تفاصيل' },
      items: [
        {
          title: 'الموشن جرافيك والأنيميشن',
          items: [
            'موشن قصير (١٥ ثانية)',
            'موشن متوسط (٣٠ ثانية)',
            'موشن طويل (٦٠ إلى ٩٠ ثانية)',
            'كينيتيك تايبوغرافي بالعربية والإنجليزية',
            'تحريك الشعار أو إنترو (٥ ثوانٍ)',
            'ستوريز متحركة',
            'إنفوغرافيك متحرك',
          ],
        },
        {
          title: 'الثلاثي الأبعاد (Cinema 4D)',
          items: [
            'رندر منتج ثابت من زاوية واحدة',
            'رندر منتج من ٣ زوايا',
            'أنيميشن منتج بدوران ٣٦٠°',
            'مشاهد وبيئات ثلاثية الأبعاد',
            'أنيميشن شعار ثلاثي الأبعاد',
            'موكأب تغليف ثلاثي الأبعاد',
          ],
        },
        {
          title: 'المونتاج والتحرير',
          items: [
            'ريلز سوشيال (١٥ إلى ٣٠ أو ٣٠ إلى ٦٠ ثانية)',
            'تصوير ومونتاج نصف يوم أو يوم كامل',
            'مونتاج فيديو تعريفي للشركة (٢ إلى ٣ دقائق)',
            'هايلايت الفعاليات',
            'ترجمة بالعربية والإنجليزية',
          ],
        },
        {
          title: 'فيديو الذكاء الاصطناعي',
          items: [
            'صورة إلى فيديو (٥ إلى ١٠ ثوانٍ)',
            'أفاتارات ناطقة بالعربية والإنجليزية',
            'استبدال الخلفية بمشهد مولّد',
            'فيديو ترويجي من نص',
            'تعليق صوتي بالذكاء الاصطناعي',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'أسئلة شائعة عن الإنتاج المرئي', acc: 'الإنتاج المرئي' },
      items: [
        {
          q: 'كم تكلفة فيديو الموشن جرافيك؟',
          a: 'تعتمد على المدة والأسلوب والتعليق الصوتي ومستوى الرسوم. نحدد السعر بعد الجلسة في عرض مكتوب.',
        },
        {
          q: 'كم يستغرق إنتاج الفيديو؟',
          a: 'يعتمد على النطاق وعدد جولات المراجعة. نتفق على مراحل الإنتاج ومواعيد التسليم في العرض المكتوب قبل أن نبدأ.',
        },
        {
          q: 'هل تكتبون النص والسيناريو؟',
          a: 'نعم. نكتب النص بالعربية أو الإنجليزية، ونراجعه معك قبل بدء التحريك أو التصوير.',
        },
        {
          q: 'متى أختار فيديو الذكاء الاصطناعي بدل التصوير؟',
          a: 'حين تحتاج مقاطع قصيرة كثيرة بسرعة، أو مشهداً يصعب تصويره. أما حين يجب أن يرى عميلك منتجك ومكانك وفريقك كما هم، فالتصوير الحقيقي أصدق. نوصيك بالأنسب في الجلسة.',
        },
        {
          q: 'هل تنتجون بالعربية والإنجليزية؟',
          a: 'نعم. النصوص والتعليق الصوتي والترجمة متاحة باللغتين.',
        },
        {
          q: 'بأي مقاسات تسلّمون الفيديو؟',
          a: 'بالمقاسات التي تحتاجها منصاتك: الطولي للريلز والستوريز، والأفقي للموقع والعروض. نحددها معك قبل الإنتاج.',
        },
      ],
    },
    related: ['photo', 'marketing', 'brand'],
    close: {
      h2: { text: 'اختصر شرح خدمتك في فيديو واحد', acc: 'فيديو واحد' },
      text: 'في الجلسة نحدد الرسالة والجمهور والأسلوب المناسب: موشن أو ثلاثي الأبعاد أو تصوير أو ذكاء اصطناعي. نرد على طلبك خلال ٤ ساعات عمل.',
    },
  },
  en: {
    id: 'video',
    slug: 'visual-production',
    meta: {
      title: 'Video production and motion graphics | LUBB Integrated',
      description:
        'Video production in Saudi Arabia: Arabic motion graphics, 3D renders, editing, AI video and avatars for your platforms and campaigns, from one team in Riyadh.',
    },
    name: 'Visual production',
    hero: {
      h1: { text: 'Your complex message, in a video customers understand', acc: 'video' },
      lead: 'We produce motion graphics, 3D renders, edits and AI video, in Arabic and English, for your platforms, campaigns and presentations. Our in-house photography team shoots the real footage you need.',
      primary: 'Book an architecture session',
      secondary: { label: 'See production types', href: '#offer' },
    },
    pain: {
      h2: { text: 'Complex services don’t sell through long text', acc: 'long text' },
      text: 'Technical systems and enterprise services feel dry to a decision maker when they are explained in pages. A short video does the explaining, and works in the ad, on the website and in the sales deck alike. We produce it with the same team that builds your platforms and runs your campaigns.',
    },
    offer: {
      h2: { text: 'Types of visual production', acc: 'visual production' },
      items: [
        { title: 'Motion graphics', text: 'Animation that explains a workflow or a service, with Arabic copy and voice-over.' },
        { title: '3D', text: 'Renders and animation of your products and projects before they exist, suited to industrial and real estate work.' },
        { title: 'Editing', text: 'Reels, company videos and event highlights, with Arabic and English subtitles.' },
        { title: 'AI video', text: 'Image-to-video, talking avatars, and generated scenes and voice-over, where they suit the purpose.' },
        { title: 'On-location shoots', text: 'Our team shoots for half a day or a full day at your site, then edits the footage and delivers it ready to publish.' },
      ],
    },
    groups: {
      h2: { text: 'Production services in detail', acc: 'in detail' },
      items: [
        {
          title: 'Motion graphics and animation',
          items: [
            'Short motion (15 seconds)',
            'Medium motion (30 seconds)',
            'Long motion (60 to 90 seconds)',
            'Kinetic typography in Arabic and English',
            'Logo animation or intro (5 seconds)',
            'Animated stories',
            'Animated infographics',
          ],
        },
        {
          title: '3D (Cinema 4D)',
          items: [
            'Static product render, one angle',
            'Product render from 3 angles',
            '360° product animation',
            '3D scenes and environments',
            '3D logo animation',
            '3D packaging mockup',
          ],
        },
        {
          title: 'Editing',
          items: [
            'Social reels (15 to 30 or 30 to 60 seconds)',
            'Half-day or full-day shoot and edit',
            'Company video edit (2 to 3 minutes)',
            'Event highlights',
            'Arabic and English subtitles',
          ],
        },
        {
          title: 'AI video',
          items: [
            'Image to video (5 to 10 seconds)',
            'Talking avatars in Arabic and English',
            'Background replacement with a generated scene',
            'Promotional video from text',
            'AI voice-over',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'Common questions about video production', acc: 'video production' },
      items: [
        {
          q: 'How much does a motion graphics video cost?',
          a: 'It depends on length, style, voice-over and the level of animation. We set the price after the session, in a written proposal.',
        },
        {
          q: 'How long does a video take?',
          a: 'It depends on the scope and the number of review rounds. We agree the production stages and delivery dates in the written proposal before we start.',
        },
        {
          q: 'Do you write the script?',
          a: 'Yes. We write the script in Arabic or English and review it with you before animation or filming starts.',
        },
        {
          q: 'When should we choose AI video over a real shoot?',
          a: 'When you need many short clips quickly, or a scene that is hard to film. When your customer needs to see your product, place and team as they are, a real shoot is more honest. We recommend the right fit in the session.',
        },
        {
          q: 'Do you produce in Arabic and English?',
          a: 'Yes. Scripts, voice-over and subtitles are available in both languages.',
        },
        {
          q: 'In which formats do you deliver?',
          a: 'In the formats your platforms need: vertical for reels and stories, horizontal for the website and presentations. We set them with you before production.',
        },
      ],
    },
    related: ['photo', 'marketing', 'brand'],
    close: {
      h2: { text: 'Explain your service in one video', acc: 'one video' },
      text: 'In the session we set the message, the audience and the right approach: motion, 3D, a real shoot or AI. We reply to your request within 4 business hours.',
    },
  },
};
