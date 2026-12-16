// Visual production service page. Sources: IA v2 §4.7, Content V4 "Visual Production". Proof or silence (PRODUCT.md).
import type { Lang, ServicePage } from '@/lib/site/types';

export const video: Record<Lang, ServicePage> = {
  ar: {
    id: 'video',
    slug: 'visual-production',
    meta: {
      title: 'إنتاج فيديو وموشن جرافيك في الرياض | لُبّ المتكاملة',
      description:
        'خدمتك تحتاج صفحات لتُشرح وعميلك لا يقرأها؟ ننتج في الرياض فيديو وموشن جرافيك عربي ورندر ثلاثي الأبعاد ومونتاج لحملاتك وموقعك ومنصاتك، بفريق واحد مع هويتك.',
    },
    name: 'الإنتاج المرئي',
    hero: {
      h1: { text: 'رسالتك المعقدة في فيديو يفهمه عميلك', acc: 'فيديو' },
      lead: 'تشرح خدمتك في صفحات طويلة وعروض مزدحمة، ومحتواك يمر أمام عميلك دون أن يتوقف عنده. ننتج موشن جرافيك ورندر ثلاثي الأبعاد ومونتاج وفيديو بالذكاء الاصطناعي، بالعربية والإنجليزية، لحملاتك وموقعك وعروضك، ويصوّر فريق التصوير الداخلي ما تحتاجه من لقطات حقيقية.',
      secondary: { label: 'تصفح أنواع الإنتاج', href: '#offer' },
    },
    pain: {
      h2: { text: 'الخدمات المعقدة لا تُباع بالنصوص الطويلة', acc: 'النصوص الطويلة' },
      text: 'متخذ القرار لا يقرأ صفحتين ليفهم نظاماً تقنياً أو خدمة مؤسسية، والفيديو الذي يصنعه مورد منفصل كثيراً ما يخرج بألوان غير ألوانك وبمقاس لا يناسب منصتك. الفيديو القصير يختصر الشرح، ويعمل في الإعلان والموقع والعرض التقديمي معاً. وننتجه بالفريق نفسه الذي يصمم هويتك ويبني منصاتك ويدير حملاتك.',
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
    guide: {
      h2: { text: 'ما تحتاج معرفته قبل طلب فيديو لمنشأتك', acc: 'فيديو' },
      lead: 'إجابات مفصّلة عن الأسئلة التي يطرحها أصحاب المنشآت قبل أن يطلبوا موشن جرافيك أو فيديو مصوّراً.',
      items: [
        {
          title: 'موشن جرافيك أم فيديو مصوّر: أيهما يناسب رسالتك؟',
          text: [
            'الموشن جرافيك يناسب ما لا تلتقطه الكاميرا: نظام تقني، أو مسار عمل، أو خدمة غير ملموسة، أو أرقام تحتاج تبسيطاً. يمكن تعديله لاحقاً بتغيير نص أو مشهد دون إعادة تصوير، ويبقى متسقاً مع ألوان هويتك وخطوطها. لذلك يُختار كثيراً لشرح منصات البرمجيات والخدمات المالية والإجراءات التي يصعب وصفها بالكلام.',
            'الفيديو المصوّر يناسب ما يجب أن يراه العميل كما هو: المصنع، والمطعم، والفريق، والمنتج في يد المستخدم، والفعالية. يبني الثقة لأنه يُظهر منشأة حقيقية، لكنه يحتاج يوم تصوير وتجهيز موقع وأشخاصاً أمام الكاميرا. وكثير من المشاريع تجمع الاثنين: لقطات حقيقية يصوّرها فريق التصوير الداخلي، مع عناوين ورسوم متحركة تشرح الفكرة.',
          ],
        },
        {
          title: 'كم يجب أن تكون مدة الفيديو التعريفي؟',
          text: [
            'مدة الفيديو تتبع المكان الذي سيُعرض فيه. إعلانات المنصات والريلز تعمل غالباً بين ١٥ و٣٠ ثانية، لأن المستخدم يقرر في الثواني الأولى هل يكمل المشاهدة. فيديو شرح الخدمة في الصفحة الرئيسية أو صفحة المنتج يحتمل من ٦٠ إلى ٩٠ ثانية. أما الفيديو التعريفي للشركة الذي يُعرض في اجتماع أو معرض فقد يصل إلى دقيقتين أو ثلاث.',
            'القاعدة العملية رسالة واحدة لكل فيديو. الفيديو الذي يحاول شرح كل خدمات المنشأة يطول ولا يتذكر المشاهد منه شيئاً، والأنفع غالباً فيديو رئيسي قصير ثم مقاطع أقصر لكل خدمة. ومدد الموشن جرافيك في لُبّ مقسّمة على هذا الأساس: ١٥ ثانية، و٣٠ ثانية، ومن ٦٠ إلى ٩٠ ثانية، ومونتاج الفيديو التعريفي للشركة من دقيقتين إلى ثلاث.',
          ],
        },
        {
          title: 'أين يُستخدم الفيديو بعد إنتاجه؟',
          text: [
            'الفيديو الواحد يعمل في أكثر من قناة إذا خُطط له من البداية. النسخة الأفقية توضع في الموقع والعروض التقديمية وقناة يوتيوب، والنسخة الطولية للريلز والستوريز وإعلانات سناب شات وتيك توك، ومقاطع قصيرة منه تصلح إعلانات مستقلة. وفريق المبيعات يستخدم الفيديو نفسه في الاجتماعات، أو يرسله بعد المكالمة بدل ملف طويل لا يُقرأ.',
            'لذلك تُحدَّد القنوات والمقاسات قبل الإنتاج لا بعده. التصوير الأفقي وحده يجعل قص النسخة الطولية صعباً، والنص المكتوب على الشاشة يحتاج مكاناً مختلفاً في كل مقاس. وحين يُدار الفيديو مع حملاتك في خدمة التسويق والمحتوى، يُنتج بالمقاسات والمدد التي تحتاجها الحملة من البداية.',
          ],
        },
        {
          title: 'ماذا تجهّز قبل إنتاج الفيديو؟',
          text: [
            'أهم ما تجهّزه قبل إنتاج الفيديو هو الرسالة: ما الذي تريد أن يفهمه المشاهد أو يفعله بعد المشاهدة، ومن هو هذا المشاهد. بعدها تأتي المواد المساعدة: ملفات الهوية والشعار، وصور المنتج أو لقطات سابقة إن وُجدت، وأي عرض أو صفحة تشرح الخدمة، وأمثلة لفيديوهات أعجبتك أو لم تعجبك. هذه المواد تختصر جولات المراجعة وتقرّب النسخة الأولى مما تريد.',
            'في الفيديو المصوّر يُضاف التجهيز الميداني: موقع التصوير وتصريحه إن لزم، والأشخاص الذين سيظهرون أمام الكاميرا وموافقتهم، وموعد لا يعطل العمل. ونكتب النص والسيناريو بالعربية أو الإنجليزية، ونراجعه معك قبل بدء التحريك أو التصوير، فلا يُصرف وقت الإنتاج على رسالة لم تُعتمد.',
          ],
        },
        {
          title: 'متى تحتاج رندر ثلاثي الأبعاد بدل التصوير؟',
          text: [
            'الرندر ثلاثي الأبعاد يفيد حين لا يوجد المنتج بعد أو لا يمكن تصويره كما تريد: مشروع عقاري قبل البناء، أو آلة صناعية كبيرة، أو منتج في مرحلة التصنيع، أو تغليف لم يُطبع. يمكن عرض المنتج من أي زاوية، وتدويره ٣٦٠ درجة، ووضعه في بيئة مصممة، قبل أن يكون جاهزاً للتصوير.',
            'أما حين يكون المنتج متاحاً والغرض إظهار ملمسه الحقيقي واستخدامه اليومي، فالتصوير في استوديو التصوير يكون غالباً أصدق وأسرع. ويفيد الرندر أيضاً في الإنتاج المتكرر، مثل عرض المنتج نفسه بألوان أو أحجام مختلفة دون تصوير كل نسخة على حدة.',
          ],
        },
        {
          title: 'هل يحتاج الفيديو ترجمة نصية وتعليقاً صوتياً باللغتين؟',
          text: [
            'كثير من مستخدمي الجوال يشاهدون الفيديو في المنصات دون صوت، خصوصاً في أماكن العمل والأماكن العامة. لذلك يحتاج الفيديو المخصص للحسابات والإعلانات نصاً مكتوباً على الشاشة أو ترجمة نصية تنقل الرسالة حتى لو لم يُشغَّل الصوت. ويُكتب النص العربي على الشاشة بخط واضح ومساحة كافية، لأن الترجمة المضغوطة في أسفل الشاشة تُقرأ بصعوبة على الجوال.',
            'حين يخاطب الفيديو جمهوراً عربياً وإنجليزياً، تكون النتيجة أوضح غالباً بنسختين منفصلتين، لكل منهما تعليقها الصوتي ونصوصها، بدل نسخة واحدة تجمع اللغتين. النصوص والتعليق الصوتي والترجمة متاحة في لُبّ بالعربية والإنجليزية، ونحدد مع الرسالة في جلسة التخطيط هل تحتاج نسخة واحدة أم نسختين.',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'أسئلة شائعة عن الإنتاج المرئي', acc: 'الإنتاج المرئي' },
      items: [
        {
          q: 'كم تكلفة فيديو الموشن جرافيك؟',
          a: 'تعتمد على المدة والأسلوب والتعليق الصوتي ومستوى الرسوم. نحدد السعر بعد جلسة التخطيط في عرض مكتوب.',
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
          a: 'حين تحتاج مقاطع قصيرة كثيرة بسرعة، أو مشهداً يصعب تصويره. أما حين يجب أن يرى عميلك منتجك ومكانك وفريقك كما هم، فالتصوير الحقيقي أصدق. نوصيك بالأنسب في جلسة التخطيط.',
        },
        {
          q: 'هل تنتجون بالعربية والإنجليزية؟',
          a: 'نعم. النصوص والتعليق الصوتي والترجمة متاحة باللغتين.',
        },
        {
          q: 'بأي مقاسات تسلّمون الفيديو؟',
          a: 'بالمقاسات التي تحتاجها منصاتك: الطولي للريلز والستوريز، والأفقي للموقع والعروض. نحددها معك قبل الإنتاج.',
        },
        {
          q: 'كيف نبدأ؟',
          a: 'اكتب لنا على واتساب ما الذي تريد أن يفهمه عميلك ومن هو. نرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط خلال ٤٨ ساعة، ثم تستلم عرضاً مكتوباً بمراحل الإنتاج والتكلفة خلال ٥ أيام.',
        },
        {
          q: 'هل تنتجون فيديو لمنتج أو مشروع لم يُنفَّذ بعد؟',
          a: 'نعم، بالرندر ثلاثي الأبعاد. نصمم المنتج أو المشروع في Cinema 4D ونعرضه من زاوية أو عدة زوايا أو بدوران ٣٦٠°، ويناسب ذلك القطاع الصناعي والعقاري والتغليف قبل الطباعة.',
        },
        {
          q: 'هل يمكن استخدام لقطات صوّرناها بأنفسنا؟',
          a: 'نعم. نحرر لقطاتك في ريلز أو فيديو تعريفي أو هايلايت لفعالية، ونضيف الترجمة بالعربية والإنجليزية. وإن لم تكن اللقطات كافية، يصوّر فريقنا نصف يوم أو يوماً كاملاً في موقعك.',
        },
        {
          q: 'هل تحرّكون الشعار؟',
          a: 'نعم. نقدّم تحريك الشعار أو إنترو من ٥ ثوانٍ، وأنيميشن شعار ثلاثي الأبعاد، لاستخدامه في بداية الفيديوهات ونهايتها وفي العروض التقديمية.',
        },
        {
          q: 'هل تنتجون فيديو للفعاليات؟',
          a: 'نعم. نغطي الفعالية بالتصوير، ثم نحرر هايلايت قصيراً للنشر في حساباتك، ويمكن إضافة الترجمة بالعربية والإنجليزية. وتغطية الصور الثابتة للفعالية متاحة في استوديو التصوير.',
        },
      ],
    },
    related: ['photo', 'marketing', 'brand'],
    close: {
      h2: { text: 'اختصر شرح خدمتك في فيديو واحد', acc: 'فيديو واحد' },
      text: 'اكتب لنا على واتساب ما الذي يصعب شرحه في خدمتك اليوم. نرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط نختار فيها الرسالة والجمهور والأسلوب المناسب: موشن أو ثلاثي الأبعاد أو تصوير أو ذكاء اصطناعي.',
    },
  },
  en: {
    id: 'video',
    slug: 'visual-production',
    meta: {
      title: 'Video production and motion graphics in Riyadh | LUBB Integrated',
      description:
        'Your service takes pages to explain and nobody reads them? We produce Arabic motion graphics, 3D renders, edits and AI video in Riyadh for campaigns and your site.',
    },
    name: 'Visual production',
    hero: {
      h1: { text: 'Your complex message, in a video customers understand', acc: 'video' },
      lead: 'Your service is explained in long pages and crowded decks, and your content scrolls past without anyone stopping. We produce motion graphics, 3D renders, edits and AI video, in Arabic and English, for your campaigns, website and presentations, and our in-house photography team shoots the real footage you need.',
      secondary: { label: 'See production types', href: '#offer' },
    },
    pain: {
      h2: { text: 'Complex services don’t sell through long text', acc: 'long text' },
      text: 'A decision maker will not read two pages to understand a technical system or an enterprise service, and a video from a separate vendor often comes back in the wrong colours and the wrong format for your platform. A short video does the explaining, and works in the ad, on the website and in the sales deck alike. We produce it with the same team that designs your brand, builds your platforms and runs your campaigns.',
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
    guide: {
      h2: { text: 'What to know before you order a video', acc: 'a video' },
      lead: 'Detailed answers to the questions business owners ask before they commission motion graphics or a filmed video.',
      items: [
        {
          title: 'Motion graphics or filmed video: which suits your message?',
          text: [
            'Motion graphics suit what a camera cannot capture: a technical system, a workflow, an intangible service, or numbers that need simplifying. A motion graphics video can be changed later by swapping a line or a scene without reshooting, and it stays consistent with your brand colours and type. That is why it is often chosen to explain software platforms, financial services and processes that are hard to describe in words.',
            'Filmed video suits what the customer needs to see as it is: the factory, the restaurant, the team, the product in someone’s hand, the event. Filmed video builds trust because it shows a real business, but it needs a shoot day, a prepared location and people in front of the camera. Many projects combine both: real footage shot by our in-house photography team, with titles and animation that explain the idea.',
          ],
        },
        {
          title: 'How long should an explainer or company video be?',
          text: [
            'Video length follows where the video will be shown. Platform ads and reels usually work at 15 to 30 seconds, because viewers decide in the first few seconds whether to keep watching. A service explainer on a homepage or product page can run 60 to 90 seconds. A company introduction video shown in a meeting or at an exhibition can run two to three minutes.',
            'The working rule is one message per video. A video that tries to explain every service a company offers runs long and leaves viewers remembering nothing, so a short main video followed by shorter clips for each service is usually more useful. LUBB motion graphics lengths follow this logic: 15 seconds, 30 seconds, and 60 to 90 seconds, with company introduction edits of two to three minutes.',
          ],
        },
        {
          title: 'Where is a video used once it is made?',
          text: [
            'One video can work across several channels if it is planned that way from the start. The horizontal version goes on the website, in presentations and on YouTube; the vertical version goes into reels, stories and Snapchat and TikTok ads; and short cuts from it work as standalone ads. Sales teams use the same video in meetings, or send it after a call instead of a long document nobody reads.',
            'That is why channels and formats are set before production, not after. Shooting only in horizontal makes a vertical cut difficult, and on-screen text needs a different position in each format. When the video is run alongside your campaigns in our marketing and content service, it is produced in the formats and lengths the campaign needs from the start.',
          ],
        },
        {
          title: 'What should you prepare before a video is produced?',
          text: [
            'The most important thing to prepare before video production is the message: what you want viewers to understand or do after watching, and who those viewers are. Then come the supporting materials: brand and logo files, product photos or earlier footage if you have any, any deck or page that explains the service, and examples of videos you liked or disliked. These materials cut down review rounds and bring the first version closer to what you want.',
            'A filmed video adds field preparation: the location and any permit it needs, the people who will appear on camera and their consent, and a time that does not disrupt work. We write the script in Arabic or English and review it with you before animation or filming starts, so production time is not spent on a message that has not been approved.',
          ],
        },
        {
          title: 'When do you need a 3D render instead of a shoot?',
          text: [
            'A 3D render helps when the product does not exist yet or cannot be shot the way you want: a property before it is built, a large industrial machine, a product still in manufacturing, or packaging not yet printed. The product can be shown from any angle, rotated 360 degrees and placed in a designed setting before it is ready to be photographed.',
            'When the product is available and the goal is to show its real texture and everyday use, a shoot in our photo studio is usually more honest and faster. 3D rendering also helps with repeated production, such as showing the same product in different colours or sizes without shooting each version separately.',
          ],
        },
        {
          title: 'Does a video need subtitles and voice-over in both languages?',
          text: [
            'Many mobile users watch video on social platforms with the sound off, especially at work and in public places. That is why a video made for social accounts and ads needs on-screen text or subtitles that carry the message even when the sound is not on. Arabic on-screen text needs a clear typeface and enough room, because subtitles squeezed into the bottom of the frame are hard to read on a phone.',
            'When a video speaks to both Arabic and English audiences, two separate versions, each with its own voice-over and text, are usually clearer than one version that mixes both languages. Scripts, voice-over and subtitles are available at LUBB in Arabic and English, and in the planning session we decide with you whether the message needs one version or two.',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'Common questions about video production', acc: 'video production' },
      items: [
        {
          q: 'How much does a motion graphics video cost?',
          a: 'It depends on length, style, voice-over and the level of animation. We set the price after the planning session, in a written proposal.',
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
          a: 'When you need many short clips quickly, or a scene that is hard to film. When your customer needs to see your product, place and team as they are, a real shoot is more honest. We recommend the right fit in the planning session.',
        },
        {
          q: 'Do you produce in Arabic and English?',
          a: 'Yes. Scripts, voice-over and subtitles are available in both languages.',
        },
        {
          q: 'In which formats do you deliver?',
          a: 'In the formats your platforms need: vertical for reels and stories, horizontal for the website and presentations. We set them with you before production.',
        },
        {
          q: 'How do we start?',
          a: 'Message us on WhatsApp with what you want your customer to understand, and who that customer is. We reply within 4 business hours to set a planning session within 48 hours, and you receive a written proposal with the production stages and cost within 5 days.',
        },
        {
          q: 'Can you make a video of a product or project that does not exist yet?',
          a: 'Yes, with 3D rendering. We model the product or project in Cinema 4D and show it from one angle, several angles or in a 360° rotation, which suits industrial and real estate projects and packaging before it is printed.',
        },
        {
          q: 'Can you use footage we shot ourselves?',
          a: 'Yes. We edit your footage into reels, a company video or an event highlight, and add Arabic and English subtitles. If the footage is not enough, our team shoots for half a day or a full day at your site.',
        },
        {
          q: 'Do you animate logos?',
          a: 'Yes. We offer a 5-second logo animation or intro, and 3D logo animation, for use at the start and end of videos and in presentations.',
        },
        {
          q: 'Do you produce event videos?',
          a: 'Yes. We film the event and edit a short highlight for your social accounts, with Arabic and English subtitles if needed. Still photo coverage of the event is available in our photo studio.',
        },
      ],
    },
    related: ['photo', 'marketing', 'brand'],
    close: {
      h2: { text: 'Explain your service in one video', acc: 'one video' },
      text: 'Message us on WhatsApp with what is hard to explain about your service today. We reply within 4 business hours to set a planning session where we choose the message, the audience and the right approach: motion, 3D, a real shoot or AI.',
    },
  },
};
