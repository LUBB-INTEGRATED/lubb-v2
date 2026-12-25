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
        { id: 'brand-launch', code: 'BRAND LAUNCH', title: 'باقة إطلاق الهوية', text: 'شعار ودليل هوية وحزمة السوشيال ميديا، لتبدأ بهوية مكتملة من اليوم الأول.' },
        { id: 'content-starter', code: 'CONTENT STARTER', title: 'باقة محتوى البداية', text: 'مجموعة أولى من تصاميم المنشورات والكاروسيلات على هويتك، لتبدأ النشر بنظام بصري ثابت.' },
        { id: 'brand-digital', code: 'BRAND + DIGITAL', title: 'باقة الهوية والحضور الرقمي', text: 'هوية كاملة وموقع إلكتروني وحزمة السوشيال ميديا، يبنيها فريق واحد بعقد واحد.' },
      ],
    },
    guide: {
      h2: { text: 'ما تحتاج معرفته قبل طلب هوية بصرية', acc: 'هوية بصرية' },
      lead: 'إجابات مفصّلة عن الأسئلة التي يطرحها أصحاب المنشآت قبل أن يطلبوا شعاراً أو هوية كاملة.',
      items: [
        {
          title: 'شعار فقط أم هوية بصرية كاملة: ما الفرق؟',
          text: [
            'الشعار علامة واحدة، أما الهوية البصرية فهي النظام الذي يحيط بالشعار: الألوان، والخطوط العربية والإنجليزية، وأسلوب الصور، والمساحات حول الشعار، وقوالب المنشورات والعروض والمطبوعات. المنشأة التي تملك شعاراً دون هوية تترك كل مصمم يقرر الألوان والخطوط بنفسه، فيظهر الشعار نفسه بأشكال مختلفة في الموقع والحسابات والمطبوعات، ويلاحظ العميل هذا التباين قبل أن يقرأ العرض.',
            'الشعار وحده يكفي غالباً لمشروع صغير في بدايته ينشر قليلاً ويطبع أقل. أما المنشأة التي تعمل مع أكثر من مورد، أو تنشر بانتظام، أو تقدّم عروضاً لعملاء من الشركات، فتحتاج هوية كاملة بدليل استخدام، لأن كل قطعة جديدة تُبنى على القواعد نفسها بدل أن تبدأ من الصفر. وفي لُبّ نقدّم الاثنين، ونقترح النطاق المناسب لمنشأتك في جلسة التخطيط.',
          ],
        },
        {
          title: 'كيف يُصمَّم شعار بالعربية والإنجليزية دون أن تضعف إحدى اللغتين؟',
          text: [
            'الشعار ثنائي اللغة يحتاج تصميم اللغتين معاً من البداية، لا ترجمة لاحقة. الحرف العربي يُكتب من اليمين ويتصل ويختلف ارتفاعه وامتداده عن الحرف اللاتيني، لذلك يبدو الشعار غير متوازن حين يُرسم بالإنجليزية أولاً ثم يُضاف إليه نص عربي بخط جاهز. التوازن يأتي من ضبط الوزن والارتفاع والمسافات في النسختين حتى تبدوا من عائلة واحدة.',
            'الأمر نفسه ينطبق على الخطوط داخل الهوية. دليل الهوية الجيد يحدد خطاً عربياً وخطاً إنجليزياً متناسقين، وأحجام العناوين والنصوص في كل لغة، وطريقة وضع اللغتين معاً في تصميم واحد مثل بطاقة العمل أو اللوحة أو الغلاف. في لُبّ نصمم الشعار باللغتين بكل إصداراته، ونكتب قواعد الخطوط للغتين داخل الدليل.',
          ],
        },
        {
          title: 'متى يكفي تحديث الهوية، ومتى تحتاج إعادة بنائها؟',
          text: [
            'تحديث الهوية يناسب المنشأة التي يعرفها عملاؤها بشعارها، لكن الشعار يبدو قديماً، أو لا يُقرأ في المقاسات الصغيرة مثل صورة الحساب، أو يُستخدم بلا قواعد. في هذه الحالة يُضبط الشكل وتُوحَّد الألوان وتُكتب قواعد الاستخدام، ويبقى ما يتعرف عليه العميل. التحديث يحافظ على السمعة البصرية التي بنتها المنشأة، ويقلل ما يجب تغييره في المطبوعات واللوحات القائمة.',
            'إعادة بناء الهوية تكون منطقية حين تغيّر المنشأة نشاطها أو جمهورها، أو تندمج مع جهة أخرى، أو حين لا يعبّر الشعار الحالي عنها ولا يمكن إصلاحه بالتعديل. في جلسة التخطيط نراجع شعارك الحالي وطريقة استخدامه في قنواتك، ونوصي بالتحديث أو بإعادة البناء قبل أن يبدأ أي تصميم.',
          ],
        },
        {
          title: 'ماذا يحتوي دليل الهوية البصرية؟',
          text: [
            'دليل الهوية البصرية مرجع مكتوب يعمل منه فريقك ومورّدوك. يحتوي عادة على إصدارات الشعار ومتى يُستخدم كل منها، والمساحة الفارغة حوله وأصغر مقاس يظهر به، والألوان بأكوادها للشاشة والطباعة، والخطوط العربية والإنجليزية وأحجامها، وأمثلة لما لا يجوز فعله بالشعار، ونماذج تطبيق على المنشورات والعروض والمطبوعات.',
            'في لُبّ نقدّم دليلاً كاملاً بهذه العناصر، أو دليلاً مختصراً من صفحتين للمنشأة التي تبدأ وتحتاج القواعد الأساسية فقط. والغرض من الدليل أن يعمل أي مصمم أو مطبعة أو موظف تسويق من القواعد نفسها، فلا تعتمد صورة منشأتك على ذاكرة شخص واحد.',
          ],
        },
        {
          title: 'كيف تُطبَّق الهوية على الموقع والحسابات والتغليف؟',
          text: [
            'الهوية لا تكتمل عند تسليم الدليل، بل حين تظهر بالشكل نفسه في كل مكان يراه العميل: واجهات الموقع والمتجر، وصور الحسابات وأغلفتها، والعروض التقديمية، والتغليف والملصقات وقوائم الطعام. كثير من الهويات تضيع في هذه المرحلة، لأن المصمم يسلّم ملفات ثم يتولى التطبيق مبرمج أو مطبعة لا يعرفان القواعد.',
            'في لُبّ يبني الفريق نفسه المواقع والمتاجر في خدمة المنصات الرقمية، ويدير الحسابات في خدمة التسويق والمحتوى، ويصوّر المنتجات في استوديو التصوير، فتنتقل الهوية إلى كل قناة دون أن تمر بمورد آخر. وإن كانت لديك هوية قائمة صممتها جهة أخرى، نبني التصاميم المنفردة على دليلك الحالي.',
          ],
        },
        {
          title: 'كيف تُختار ألوان الهوية وخطوطها؟',
          text: [
            'ألوان الهوية تُختار على أساس ما يجب أن يشعر به العميل وما يميزك عن منافسيك، لا على الذوق الشخصي وحده. يبدأ الاختيار بلون أساسي واحد يتعرف عليه العميل، ثم لونين أو ثلاثة مساعدة، وألوان محايدة للخلفيات والنصوص. ويُختبر كل لون على الشاشة وفي الطباعة، لأن اللون الذي يبدو جميلاً على الجوال قد يخرج باهتاً على الورق أو الكرتون.',
            'خطوط الهوية تُختار للقراءة قبل الشكل. الخط العربي يجب أن يكون واضحاً في النصوص الطويلة وفي المقاسات الصغيرة على الجوال، وأن يملك أوزاناً كافية للعناوين والنصوص. وحين يُستخدم الخط في الموقع، يُراجَع ترخيصه للاستخدام على الويب. نضع هذه القرارات في دليل الهوية، حتى لا يختار كل مصمم لوناً قريباً أو خطاً بديلاً.',
          ],
        },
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
        {
          q: 'هل نحتاج استراتيجية علامة قبل تصميم الشعار؟',
          a: 'تساعد كثيراً، خصوصاً إذا كان لديك أكثر من جمهور أو تدخل سوقاً جديداً. وثيقة الاستراتيجية تحدد موقع علامتك وجمهورها ونبرة صوتها، فيُبنى الشعار على قرار واضح لا على ذوق شخصي. ويمكن البدء بالشعار مباشرة إذا كانت هذه القرارات واضحة لديك.',
        },
        {
          q: 'هل تصممون العروض التقديمية للمستثمرين؟',
          a: 'نعم. نصمم العروض التقديمية للمستثمرين (Pitch Deck) على هويتك ضمن خدمات الهوية التجارية، لتظهر منشأتك أمام المستثمر أو العميل بالصورة نفسها التي تظهر بها في موقعك وحساباتك.',
        },
        {
          q: 'هل تصممون التغليف وقوائم الطعام؟',
          a: 'نعم. نصمم الملصقات والصناديق والأغلفة وقوائم الطعام على نظامك البصري، ويمكن بعدها تصوير المنتج في استوديو التصوير لاستخدام صوره في متجرك وحملاتك.',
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
        { id: 'brand-launch', code: 'BRAND LAUNCH', title: 'Brand launch bundle', text: 'Logo, brand guide and social media kit, so you start with a complete identity from day one.' },
        { id: 'content-starter', code: 'CONTENT STARTER', title: 'Content starter bundle', text: 'A first set of post and carousel designs on your identity, so you start publishing on a steady visual system.' },
        { id: 'brand-digital', code: 'BRAND + DIGITAL', title: 'Brand and digital bundle', text: 'A full identity, a website and a social media kit, built by one team under one contract.' },
      ],
    },
    guide: {
      h2: { text: 'What to know before you order a brand identity', acc: 'brand identity' },
      lead: 'Detailed answers to the questions business owners ask before they commission a logo or a full identity.',
      items: [
        {
          title: 'A logo or a full visual identity: what is the difference?',
          text: [
            'A logo is one mark. A visual identity is the system around it: colours, Arabic and English typefaces, photo style, clear space around the logo, and templates for posts, decks and print. A company with a logo but no identity leaves every designer to choose colours and fonts on their own, so the same logo appears in different forms on the website, the social accounts and the print, and customers notice the mismatch before they read the offer.',
            'A logo on its own is often enough for a small business at the start that posts little and prints less. A company that works with several suppliers, publishes regularly or pitches to corporate clients needs a full identity with a usage guide, because every new piece is built on the same rules instead of starting from scratch. At LUBB we offer both, and recommend the right scope in the planning session.',
          ],
        },
        {
          title: 'How do you design a logo in Arabic and English without weakening either?',
          text: [
            'A bilingual logo needs both languages designed together from the start, not a translation added later. Arabic script runs right to left, connects its letters and has different heights and extensions from Latin letters, so a logo drawn in English first and then given Arabic text in an off-the-shelf font tends to look unbalanced. Balance comes from matching the weight, height and spacing of both versions until they look like one family.',
            'The same applies to typefaces across the identity. A good brand guide names a matching Arabic and English typeface, sets heading and body sizes for each language, and shows how both languages sit together on one piece, such as a business card, a sign or a cover. At LUBB we design the logo in both languages with every version, and write the type rules for both languages in the guide.',
          ],
        },
        {
          title: 'When is a brand refresh enough, and when do you need a rebuild?',
          text: [
            'A brand refresh suits a company whose customers already know its logo, but where the logo looks dated, does not read at small sizes such as a profile image, or is used without rules. The shape is tightened, the colours are unified and usage rules are written down, while what customers recognise stays. A refresh protects the visual reputation the company has built and limits how much existing print and signage has to change.',
            'A rebuild makes sense when the company changes its activity or audience, merges with another business, or when the current logo no longer represents it and cannot be fixed by adjustment. In the planning session we review your current logo and how it is used across your channels, and recommend a refresh or a rebuild before any design work begins.',
          ],
        },
        {
          title: 'What does a brand guide contain?',
          text: [
            'A brand guide is a written reference that your team and suppliers work from. It usually covers the logo versions and when to use each, the clear space around the logo and its smallest size, colours with their codes for screen and print, Arabic and English typefaces and sizes, examples of what not to do with the logo, and sample applications on posts, decks and print.',
            'At LUBB we provide a full guide with these elements, or a two-page short guide for companies starting out that need only the basic rules. The point of a brand guide is that any designer, printer or marketing employee works from the same rules, so the way your company looks does not depend on one person’s memory.',
          ],
        },
        {
          title: 'How is the identity applied to the website, social accounts and packaging?',
          text: [
            'An identity is not finished when the guide is delivered. It is finished when it looks the same everywhere a customer sees it: website and store interfaces, profile images and covers, sales decks, packaging, labels and menus. Many identities fall apart at this stage, because the designer hands over files and the application is left to a developer or printer who does not know the rules.',
            'At LUBB the same team builds websites and stores in our web platforms service, runs social accounts in our marketing and content service, and shoots products in our photo studio, so the identity reaches every channel without passing through another supplier. If you already have an identity designed by someone else, we build single designs on your current guide.',
          ],
        },
        {
          title: 'How are brand colours and typefaces chosen?',
          text: [
            'Brand colours are chosen for what the customer should feel and what sets you apart from competitors, not on personal taste alone. The choice starts with one primary colour customers will recognise, then two or three supporting colours, and neutrals for backgrounds and text. Each colour is tested on screen and in print, because a colour that looks good on a phone can come out dull on paper or cardboard.',
            'Brand typefaces are chosen for reading before looks. An Arabic typeface needs to stay clear in long text and at small sizes on mobile, with enough weights for headings and body text. When a typeface is used on a website, its licence for web use is checked. We record these decisions in the brand guide, so no designer picks a near-match colour or a substitute font.',
          ],
        },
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
        {
          q: 'Do we need a brand strategy before the logo?',
          a: 'It helps a great deal, especially if you serve more than one audience or are entering a new market. The strategy document sets your position, audience and tone of voice, so the logo is built on a clear decision rather than personal taste. You can start with the logo directly if those decisions are already clear to you.',
        },
        {
          q: 'Do you design pitch decks for investors?',
          a: 'Yes. We design pitch decks on your identity as part of our brand identity services, so your company looks the same in front of an investor or client as it does on your website and social accounts.',
        },
        {
          q: 'Do you design packaging and menus?',
          a: 'Yes. We design labels, boxes, sleeves and menus on your visual system, and the product can then be shot in our photo studio for use in your store and campaigns.',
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
