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
    guide: {
      h2: { text: 'ما تحتاج معرفته قبل حجز جلسة تصوير', acc: 'جلسة تصوير' },
      lead: 'إجابات مفصّلة عن الأسئلة التي يطرحها أصحاب المتاجر والمنشآت قبل أن يحجزوا تصوير منتجاتهم أو مكانهم.',
      items: [
        {
          title: 'كيف تُصوَّر المنتجات لمتجر على سلة أو زد أو للأسواق الإلكترونية؟',
          text: [
            'صور المتجر الإلكتروني تقوم بدور البائع، لأن العميل لا يلمس المنتج فيحكم عليه من الصور. لذلك تحتاج كل صفحة منتج عادة صورة رئيسية على خلفية نظيفة تُظهر المنتج كاملاً، ثم زوايا أخرى، ولقطات قريبة للتفاصيل مثل الخامة والملصق، وصورة تُظهر الحجم أو طريقة الاستخدام. توحيد الخلفية والإضاءة والمسافة بين كل المنتجات يجعل المتجر مرتباً ويسهّل المقارنة.',
            'منصات المتاجر مثل سلة وزد، والأسواق الإلكترونية الكبيرة، لكل منها مقاسات ونسب وشروط للصورة الرئيسية تنشرها في صفحات المساعدة، وبعض الأسواق تشترط خلفية بيضاء. لذلك يُحدَّد قبل التصوير أين ستُعرض الصور، حتى تُصوَّر وتُقص على شروط تلك المنصة. وحين يبني فريقنا متجرك في خدمة المنصات الرقمية، تدخل الصور إليه مباشرة دون وسيط.',
          ],
        },
        {
          title: 'الاستوديو أم التصوير في موقعك: متى تختار كلاً منهما؟',
          text: [
            'تصوير الاستوديو يناسب المنتجات التي تحتاج خلفية نظيفة وإضاءة ثابتة، مثل منتجات المتاجر الإلكترونية والكتالوجات ومستحضرات التجميل والأطعمة المعبأة. التحكم الكامل في الضوء يجعل الصور متطابقة بين منتج وآخر، ويسمح بلقطات ماكرو دقيقة للتفاصيل الصغيرة.',
            'التصوير في موقعك يناسب ما لا يُنقل إلى استوديو: المصنع وخط الإنتاج، والمكتب والفريق، والمطعم من داخل المطبخ، والعقار، والفعالية. هذه الصور تُظهر أن خلف العلامة منشأة حقيقية، وهو ما يبحث عنه المشتري قبل أن يتواصل. وكثير من الجلسات تجمع الاثنين: المنتجات في الاستوديو، والمكان والفريق في الموقع.',
          ],
        },
        {
          title: 'ماذا تجهّز قبل جلسة التصوير؟',
          text: [
            'جلسة التصوير تنجح حين تُجهَّز قبلها قائمة واضحة: المنتجات أو اللقطات المطلوبة، وأين ستُستخدم كل صورة، وعدد الزوايا لكل منتج. المنتجات تحتاج أن تكون نظيفة وبلا خدوش أو ملصقات أسعار، ومعها نسخ إضافية إن أمكن، لأن العبوة المجعدة أو الملصق المائل يظهر بوضوح في اللقطات القريبة.',
            'في تصوير الشركات والفريق يُتفق مسبقاً على الأشخاص الذين سيظهرون، والملابس المناسبة، والأماكن المرتبة في المكتب، وموعد لا يعطل العمل. وفي الفعاليات يُرسَل جدول الفعالية وأسماء من يجب تصويرهم. نتفق على هذه التفاصيل في جلسة التخطيط، فيصل الفريق يوم التصوير وهو يعرف ما الذي سيصوّره ولأي قناة.',
          ],
        },
        {
          title: 'كيف تُجهَّز الصور للموقع والمنصات، وبأي مقاسات؟',
          text: [
            'الصورة الواحدة تحتاج عادة أكثر من نسخة: ملف عالي الدقة للطباعة والكتالوجات، ونسخة مضغوطة للموقع والمتجر، ونسخ مقصوصة على نسب المنصات، مثل المربع للمنشورات والطولي للريلز والستوريز والأفقي لأغلفة الموقع. رفع ملف ضخم كما هو إلى الموقع يبطئ تحميل الصفحة، وسرعة الصفحة تؤثر في تجربة الزائر وفي ظهور الموقع في Google.',
            'لذلك تُحدَّد القنوات قبل التصوير، فتُلتقط الصور بمساحة كافية حول المنتج تسمح بقصها على أكثر من نسبة. وتسمية الملفات بأسماء واضحة، وكتابة نص بديل يصف الصورة في الموقع، يساعدان محركات البحث على فهمها. وحين يبني فريقنا موقعك أو يدير حملاتك، يعرف من البداية أين ستُستخدم كل صورة.',
          ],
        },
        {
          title: 'ماذا تحتاج المطاعم من التصوير؟',
          text: [
            'المطاعم تحتاج نوعين من الصور: صور قائمة الطعام التي تُظهر الطبق كما سيصل إلى العميل، ومحتوى الحسابات الذي يُظهر الحركة داخل المطبخ وأجواء المكان. الطبق يُصوَّر بعد تحضيره مباشرة لأن شكله يتغير خلال دقائق، لذلك يُرتَّب التصوير مع المطبخ طبقاً بعد طبق في وقت لا يزدحم فيه المطعم.',
            'محتوى تيك توك وإنستقرام للمطاعم يعتمد على لقطات قصيرة حية أكثر من الصور الثابتة: التحضير، والتقديم، وأجواء الصالة. يمكن تصوير الاثنين في جلسة واحدة، ثم تُستخدم الصور في قائمة الطعام التي نصممها في خدمة الهوية والتصميم، والمقاطع في حملاتك في خدمة التسويق والمحتوى.',
          ],
        },
        {
          title: 'لماذا لا تكفي صور الإنترنت أو صور المورّد؟',
          text: [
            'صور المورّد وصور مواقع الصور الجاهزة متاحة لكل من يبيع المنتج نفسه أو يبحث بالكلمات نفسها، فيرى العميل الصورة ذاتها في متجرك ومتجر منافسك والسوق الإلكتروني. هذا التكرار يجعل منشأتك بلا ملامح، ويدفع العميل إلى المقارنة بالسعر وحده لأنه لا يرى فرقاً. وصور المورّد كثيراً ما لا تطابق العبوة أو اللون الذي يصل إلى العميل فعلاً.',
            'الصور الحصرية تُظهر منتجك كما يستلمه العميل، وفريقك ومكانك كما هم، فتبني الثقة قبل أول تواصل. ولا يعني ذلك تصوير كل شيء دفعة واحدة؛ يمكن البدء بالمنتجات الأكثر مبيعاً وصفحة من نحن، ثم التوسع. وفي خدمة التسويق والمحتوى يمكن أيضاً توليد موكأب لمنتجاتك بالذكاء الاصطناعي للإعلانات، مع بقاء الصور الحقيقية لصفحات المنتج.',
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
        {
          q: 'هل تعالجون الصور وتصحّحون ألوانها؟',
          a: 'نعم. نعالج الصور وننقّيها ونصحّح ألوانها بعد التصوير، حتى تظهر ألوان المنتج كما هي وتتطابق الصور بين منتج وآخر في متجرك وكتالوجك.',
        },
        {
          q: 'هل تصوّرون العقارات من الداخل؟',
          a: 'نعم. نصوّر المساحات الداخلية، ونلتقط صوراً بانورامية و٣٦٠°، ونضيف التصوير الجوي بالدرون للعقارات والمشاريع حين يسمح الموقع وتصاريح التصوير الجوي بذلك.',
        },
        {
          q: 'هل تسجّلون البودكاست؟',
          a: 'نعم. نسجّل البودكاست بالصوت والصورة ضمن خدمات الإنتاج الإعلامي، ويمكن تحويل مقاطع منه إلى ريلز لحساباتك في خدمة الإنتاج المرئي.',
        },
        {
          q: 'هل تصوّرون صوراً رسمية للقيادات والفريق؟',
          a: 'نعم. نصوّر صوراً رسمية للقيادات، وصور الفريق وبيئة العمل، في مكتبك أو في الاستوديو، لاستخدامها في موقعك وملفك التعريفي وعروضك التقديمية وحساب لينكدإن.',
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
    guide: {
      h2: { text: 'What to know before you book a photo shoot', acc: 'photo shoot' },
      lead: 'Detailed answers to the questions store owners and businesses ask before they book a shoot of their products or premises.',
      items: [
        {
          title: 'How should products be shot for a Salla or Zid store, or for marketplaces?',
          text: [
            'Online store photos do the selling, because customers cannot touch the product and judge it from the images. Each product page usually needs a main image on a clean background showing the whole product, then other angles, close-ups of details such as material and label, and an image that shows size or use. Keeping background, lighting and distance consistent across all products makes the store look orderly and makes comparison easier.',
            'Store platforms such as Salla and Zid, and the large online marketplaces, each publish sizes, ratios and rules for the main product image in their help pages, and some marketplaces require a white background. That is why it should be settled before the shoot where the images will appear, so they are shot and cropped to that platform’s rules. When our team builds your store in our web platforms service, the images go straight into it with no one in between.',
          ],
        },
        {
          title: 'Studio or on location: when do you choose each?',
          text: [
            'Studio photography suits products that need a clean background and steady lighting, such as e-commerce products, catalogues, cosmetics and packaged food. Full control over the light keeps images consistent from one product to the next and allows precise macro shots of small details.',
            'On-location photography suits what cannot be moved into a studio: the factory and production line, the office and team, the restaurant kitchen, a property, an event. These images show there is a real business behind the brand, which is what buyers look for before getting in touch. Many shoots combine both: products in the studio, and the place and people on location.',
          ],
        },
        {
          title: 'What should you prepare before a photo shoot?',
          text: [
            'A photo shoot goes well when a clear list is ready beforehand: the products or shots needed, where each image will be used, and how many angles each product needs. Products should be clean, free of scratches and price stickers, with spare units if possible, because a creased pack or a crooked label shows clearly in close-ups.',
            'For corporate and team photos, agree in advance on who will appear, suitable clothing, tidy areas in the office, and a time that does not disrupt work. For events, send the event schedule and the names of people who must be photographed. We agree these details in the planning session, so the team arrives on shoot day knowing what to shoot and for which channel.',
          ],
        },
        {
          title: 'How are photos prepared for the website and platforms, and in which sizes?',
          text: [
            'One photo usually needs more than one version: a high-resolution file for print and catalogues, a compressed version for the website and store, and versions cropped to platform ratios, such as square for posts, vertical for reels and stories, and horizontal for website banners. Uploading a large file as it is slows the page down, and page speed affects both the visitor’s experience and how the site appears on Google.',
            'That is why channels are set before the shoot, so images are taken with enough space around the product to be cropped to several ratios. Clear file names and alt text describing the image on the website help search engines understand it. When our team builds your website or runs your campaigns, it knows from the start where each image will be used.',
          ],
        },
        {
          title: 'What do restaurants need from a photo shoot?',
          text: [
            'Restaurants need two kinds of images: menu photos that show each dish as it will reach the customer, and social content that shows the kitchen in motion and the feel of the place. A dish is photographed right after it is prepared, because its look changes within minutes, so the shoot is arranged with the kitchen dish by dish at a time when the restaurant is not busy.',
            'TikTok and Instagram content for restaurants relies more on short live clips than on still photos: preparation, plating and the atmosphere of the dining room. Both can be shot in one session, then the photos go into the menu we design in our brand and design service, and the clips into your campaigns in our marketing and content service.',
          ],
        },
        {
          title: 'Why are stock photos or supplier images not enough?',
          text: [
            'Supplier images and stock photos are available to everyone who sells the same product or searches the same keywords, so customers see the same picture in your store, a competitor’s store and the marketplace. That repetition makes your business look faceless and pushes customers to compare on price alone, because they see no difference. Supplier images also often do not match the pack or colour the customer actually receives.',
            'Original photos show your product as the customer receives it, and your team and premises as they are, which builds trust before the first contact. That does not mean shooting everything at once: you can start with your best-selling products and your about page, then expand. In our marketing and content service we can also generate AI mockups of your products for ads, while real photos stay on the product pages.',
          ],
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
        {
          q: 'Do you retouch photos and correct colours?',
          a: 'Yes. We retouch and colour-correct images after the shoot, so product colours look true and images match from one product to the next in your store and catalogue.',
        },
        {
          q: 'Do you photograph property interiors?',
          a: 'Yes. We shoot interior spaces, panoramic and 360° images, and add drone photography for properties and projects where the location and aerial filming permits allow it.',
        },
        {
          q: 'Do you record podcasts?',
          a: 'Yes. We record podcasts in audio and video as part of our media production services, and clips from them can be cut into reels for your accounts in our visual production service.',
        },
        {
          q: 'Do you shoot leadership portraits and team photos?',
          a: 'Yes. We shoot formal leadership portraits, team photos and the workplace, at your office or in the studio, for your website, company profile, presentations and LinkedIn.',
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
