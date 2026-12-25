// Digital marketing & content service page. Sources: IA v2 §4.5, Content V4 "Digital Marketing". Proof or silence (PRODUCT.md).
import type { Lang, ServicePage } from '@/lib/site/types';

export const marketing: Record<Lang, ServicePage> = {
  ar: {
    id: 'marketing',
    slug: 'marketing-content',
    meta: {
      title: 'إدارة سوشيال ميديا وإعلانات في الرياض | لُبّ المتكاملة',
      description:
        'تصرف على الإعلانات ولا تعرف ما الذي يجلب العملاء؟ ندير حساباتك وإعلاناتك على Meta وGoogle من الرياض، بمحتوى عربي مربوط بموقعك ومبيعاتك لتعرف أين يذهب كل ريال.',
    },
    name: 'التسويق والمحتوى',
    hero: {
      h1: { text: 'محتوى عربي يبيع، وإعلانات مربوطة بمبيعاتك', acc: 'يبيع' },
      lead: 'تدفع للإعلانات كل شهر ولا أحد يقول لك أي حملة جاءت بعميل، ومنشوراتك تشبه ما ينشره منافسوك. ندير حساباتك وحملاتك بمحتوى عربي مكتوب لجمهورك، ونربط كل حملة بموقعك ونظام مبيعاتك، لتعرف ما الذي جاء بالعميل وما الذي استهلك الميزانية.',
      secondary: { label: 'تصفح الباقات', href: '#offer' },
    },
    pain: {
      h2: { text: 'التسويق المنفصل عن المبيعات يستهلك الميزانية', acc: 'المنفصل' },
      text: 'جهة تنشر منشورات مكررة لا تبني علامة، وأخرى تدير الإعلانات، وتقرير شهري مليء بالمشاهدات لا يقول لك من اشترى. الإعلانات التي لا ترتبط بنظام مبيعاتك تتركك تخمّن أين ذهب الريال، وأقوى حملة تخسر إذا وصلت إلى موقع بطيء. نصلح المسار أولاً، ثم نطلق المحتوى والحملات على أهداف واضحة.',
    },
    offer: {
      h2: { text: 'خدمات التسويق والمحتوى', acc: 'المحتوى' },
      items: [
        { title: 'إدارة حسابات التواصل', text: 'محتوى عربي أصيل لا يبدو مترجماً، بتقويم تحريري شهري يوازن بين التثقيف والتفاعل والبيع المباشر.' },
        { title: 'إدارة الإعلانات المدفوعة', text: 'حملات على منصات التواصل وGoogle باستهداف دقيق، وتحسين دوري يركز على تكلفة اكتساب العميل والعائد على الإنفاق.' },
        { title: 'موكأب المنتجات بالذكاء الاصطناعي', text: 'مشاهد واقعية لمنتجاتك تُستخدم في الإعلانات مباشرة. تناسب الأطعمة ومستحضرات التجميل والتجزئة والتغليف.' },
        { title: 'محتوى عند الطلب', text: 'منشور أو كاروسيل أو ريل أو مجموعة ستوريز، تطلبه منفرداً دون اشتراك.' },
        { title: 'ربط التسويق بأنظمتك', text: 'نربط الحملات بموقعك ونظام إدارة العملاء لديك، لتتابع العميل من الإعلان حتى الشراء بدل التخمين.' },
      ],
    },
    tiers: {
      h2: { text: 'باقات إدارة الحسابات والإعلانات', acc: 'باقات' },
      lead: 'كل باقات إدارة الحسابات تشمل الإعداد الأولي وجدول المحتوى الشهري والتقويم التحريري. ونعدّل التفاصيل على منصاتك وحجم المحتوى بعد جلسة التخطيط.',
      note: 'لا نعرض الأسعار هنا. تستلم عرضاً مكتوباً حسب المنصات وحجم المحتوى بعد جلسة التخطيط.',
      items: [
        { id: 'starter', code: 'STARTER', title: 'إدارة الحسابات: البداية', text: 'منصة واحدة، ١٢ منشوراً شهرياً، محتوى عربي، وتقرير شهري.' },
        { id: 'growth', code: 'GROWTH', title: 'إدارة الحسابات: النمو', text: 'منصتان، ٢٠ منشوراً و٤ ريلز شهرياً، محتوى بالعربية والإنجليزية، وتقرير كل أسبوعين، مع موكأب المنتجات بالذكاء الاصطناعي.' },
        { id: 'elite', code: 'ELITE', title: 'إدارة الحسابات: النخبة', text: 'ثلاث منصات، ٣٠ منشوراً و١٠ ريلز شهرياً، مدير حساب مخصص، وتقرير أسبوعي، مع موكأب المنتجات بالذكاء الاصطناعي.' },
        { id: 'launch', code: 'LAUNCH', title: 'الإعلانات: الإطلاق', text: 'منصة إعلانية واحدة، ٣ تصاميم إعلانية شهرياً، وتحسين شهري.' },
        { id: 'scale', code: 'SCALE', title: 'الإعلانات: التوسع', text: 'منصتان، ٦ تصاميم شهرياً، اختبارات A/B أساسية، وتحسين كل أسبوعين.' },
        { id: 'dominate', code: 'DOMINATE', title: 'الإعلانات: الصدارة', text: 'ثلاث منصات مع Google، ١٢ تصميماً شهرياً، اختبارات A/B متقدمة، ولوحة متابعة مباشرة.' },
        { id: 'starter-combo', code: 'STARTER COMBO', title: 'الباقة المدمجة: البداية', text: 'STARTER مع LAUNCH في اشتراك واحد يديره فريق واحد.' },
        { id: 'growth-combo', code: 'GROWTH COMBO', title: 'الباقة المدمجة: النمو', text: 'GROWTH مع SCALE في اشتراك واحد يديره فريق واحد.' },
        { id: 'full-power', code: 'FULL POWER', title: 'الباقة المدمجة: الشاملة', text: 'ELITE مع DOMINATE: المحتوى اليومي والحملات المدفوعة في خطة واحدة.' },
      ],
    },
    groups: {
      h2: { text: 'محتوى منفرد وشروط مرنة', acc: 'مرنة' },
      items: [
        {
          title: 'خدمات المحتوى المنفردة',
          items: [
            'منشور ثابت',
            'كاروسيل حتى ٥ شرائح',
            'ريل من لقطاتك',
            'ريل بتصوير ومونتاج كامل من فريقنا',
            'ريل بموكأب الذكاء الاصطناعي',
            'مجموعة ستوريز',
            'جدول محتوى شهري مستقل',
          ],
        },
        {
          title: 'مدد الاشتراك',
          text: 'للحملات الموسمية والتجارب القصيرة، وللشراكات الأطول.',
          items: ['اشتراك أسبوعي', 'اشتراك شهري', 'مدد قصيرة مرنة حسب الحاجة', 'التزام من ٣ إلى ٦ أشهر بشروط أفضل'],
        },
      ],
    },
    guide: {
      h2: { text: 'ما تحتاج معرفته قبل اختيار جهة تسويق', acc: 'جهة تسويق' },
      lead: 'إجابات مفصّلة عن الأسئلة التي يطرحها أصحاب المنشآت قبل أن يسلّموا حساباتهم وميزانيتهم الإعلانية لأحد.',
      items: [
        {
          title: 'ماذا تشمل باقة إدارة الحسابات، وكيف تختار الباقة المناسبة؟',
          text: [
            'باقة إدارة حسابات التواصل تشمل عادة كتابة المحتوى وتصميمه، وجدول النشر الشهري، والتقويم التحريري، والتقرير الدوري. الفرق بين باقة وأخرى في عدد المنصات، وعدد المنشورات والريلز، ولغة المحتوى، وتكرار التقرير. في لُبّ تبدأ باقة STARTER بمنصة واحدة و١٢ منشوراً شهرياً بمحتوى عربي، وتصل باقة ELITE إلى ثلاث منصات و٣٠ منشوراً و١٠ ريلز مع مدير حساب مخصص.',
            'اختيار الباقة يبدأ من سؤالين: أين يقضي عميلك وقته، وكم محتوى تستطيع منشأتك أن تقدّم مادته بجودة ثابتة. منشأة تبيع للشركات قد تكفيها منصة واحدة بمحتوى متقن، ومتجر يبيع للأفراد يحتاج غالباً ريلز ونشراً أكثر تكراراً. ومنصة واحدة تُدار جيداً أنفع من ثلاث منصات بمحتوى مكرر.',
          ],
        },
        {
          title: 'ما الفرق بين ميزانية الإعلانات ورسوم إدارتها؟',
          text: [
            'ميزانية الإعلانات هي المبلغ الذي يُدفع للمنصة الإعلانية نفسها، مثل Meta أو Google أو سناب شات أو تيك توك، مقابل عرض الإعلان على جمهورها. أما رسوم إدارة الإعلانات فهي مقابل عمل الفريق: بناء الحملات، وكتابة الإعلانات وتصميمها، والاستهداف، والاختبار، والتحسين، والتقرير. الخلط بين الرقمين يجعل المقارنة بين عروض جهات التسويق مضللة.',
            'عند مقارنة العروض اسأل عن كل رقم على حدة: كم يذهب للمنصة، وكم يذهب للعمل، وما الذي يشمله العمل بالضبط. في لُبّ نتفق معك على ميزانية الإعلان التي تُدفع للمنصات في جلسة التخطيط، ونحدد سعر الإدارة حسب عدد المنصات وحجم المحتوى في العرض المكتوب.',
          ],
        },
        {
          title: 'أي منصة تناسب منشأتك في السعودية: سناب شات أم تيك توك أم X أم لينكدإن أم Google؟',
          text: [
            'لكل منصة إعلانية طبيعة مختلفة. سناب شات وتيك توك وإنستقرام تناسب غالباً المنتجات الاستهلاكية والمطاعم والتجزئة، لأن قرار الشراء فيها أسرع والمحتوى المرئي القصير هو ما يوقف المستخدم. منصة X تفيد في المتابعة والنقاش والأخبار، ولينكدإن أقرب لاستهداف صناع القرار في الشركات حسب المسمى الوظيفي والقطاع. أما إعلانات Google فتصل إلى من يبحث عن خدمتك في تلك اللحظة.',
            'تسويق B2B في السعودية يمر بدورة أطول: محتوى يبني الثقة والخبرة، وحالات عملية، ومتابعة من فريق المبيعات. وتسويق B2C يعتمد على التكرار والعروض والمحتوى المرئي. المنصة تُختار بحسب الجمهور ونوع قرار الشراء لا بحسب شهرتها، والبدء بمنصة أو منصتين ثم التوسع على ما تُظهره النتائج أوضح من توزيع الميزانية على كل المنصات منذ اليوم الأول.',
          ],
        },
        {
          title: 'ماذا يجب أن يظهر في تقرير التسويق الشهري؟',
          text: [
            'تقرير التسويق المفيد يجيب عن سؤال واحد: ماذا جلب الإنفاق؟ لذلك يبدأ بالنتائج التي تهم المبيعات، مثل عدد العملاء المحتملين، وتكلفة العميل المحتمل، والطلبات أو المبيعات المرتبطة بالحملات، والعائد على الإنفاق الإعلاني حين يمكن قياسه. المشاهدات والإعجابات والوصول أرقام مساعدة تشرح ما حدث، لكنها لا تكفي وحدها للحكم على حملة.',
            'التقرير الجيد لا يكتفي بالأرقام، بل يقول ما الذي نجح، وما الذي سيتغير في الفترة القادمة، ولماذا. تكرار التقرير في باقات لُبّ يختلف حسب الباقة: شهري في STARTER، وكل أسبوعين في GROWTH، وأسبوعي في ELITE، مع لوحة متابعة مباشرة في باقة الإعلانات DOMINATE.',
          ],
        },
        {
          title: 'كيف تُربط الإعلانات بالموقع ونظام المبيعات؟',
          text: [
            'ربط الإعلانات بالمبيعات يعني أن كل عميل يصل من إعلان يُسجَّل مصدره، ثم يُتابَع حتى يشتري أو يتوقف. يتم ذلك عادة بأدوات القياس الخاصة بكل منصة على الموقع، وروابط تحمل اسم الحملة، ونماذج طلب أو أزرار واتساب تمرر المصدر، ونظام لإدارة العملاء يحفظ هذه البيانات. دون هذا الربط تعرف عدد النقرات، لكنك لا تعرف أي حملة جاءت بعميل دفع فعلاً.',
            'والربط لا يفيد إذا كان الموقع بطيئاً أو صفحة الهبوط لا تشرح العرض، فأقوى حملة تخسر عند هذه النقطة. لذلك يُراجَع المسار كاملاً قبل زيادة الميزانية: الإعلان، ثم الصفحة، ثم طريقة التواصل، ثم المتابعة. في لُبّ يبني الفريق نفسه المواقع في خدمة المنصات الرقمية، ويربط الأنظمة في خدمة الأتمتة، فلا يتوقف الربط عند حدود مورد واحد.',
          ],
        },
        {
          title: 'لماذا يُكتب المحتوى العربي ولا يُترجم؟',
          text: [
            'المحتوى العربي المترجم يُعرف من أول سطر: جمل طويلة بترتيب إنجليزي، ومصطلحات لا يستخدمها السوق، ونبرة لا تشبه طريقة كلام العميل السعودي. الإعلان المترجم قد يكون صحيحاً لغوياً، لكنه لا يوقف المستخدم ولا يقنعه، لأن العميل يشعر أنه موجّه لغيره.',
            'الكتابة بالعربية من البداية تنطلق من الجمهور: كيف يصف مشكلته، وما الكلمات التي يبحث بها، وما النبرة المناسبة لكل منصة. وحين يحتاج المحتوى نسخة إنجليزية، كما في باقتي GROWTH وELITE، تُكتب كل نسخة لجمهورها بدل أن تكون إحداهما ترجمة حرفية للأخرى.',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'أسئلة شائعة عن التسويق', acc: 'التسويق' },
      items: [
        {
          q: 'هل تضمنون عدداً معيناً من المبيعات؟',
          a: 'لا. لا توجد جهة تسويق جادة تضمن رقماً ثابتاً للمبيعات. ما نلتزم به هو مسار تسويقي سليم، واستهداف دقيق للجمهور، وعمل مستمر على خفض تكلفة اكتساب العميل.',
        },
        {
          q: 'كم تكلفة إدارة الحسابات والإعلانات؟',
          a: 'نحدد السعر بعد جلسة التخطيط حسب عدد المنصات وحجم المحتوى. وميزانية الإعلان التي تُدفع للمنصات نتفق عليها معك في الجلسة نفسها.',
        },
        {
          q: 'هل يختلف تسويق B2B عن B2C؟',
          a: 'نعم. حملات التجزئة تعتمد على سرعة قرار الشراء. أما حملات الشركات فتحتاج محتوى يبني الثقة والخبرة، واستهدافاً دقيقاً لصناع القرار.',
        },
        {
          q: 'هل يمكن الاشتراك لشهر واحد فقط؟',
          a: 'نعم. نوفر اشتراكات أسبوعية وشهرية ومدداً قصيرة مرنة. الالتزام من ٣ إلى ٦ أشهر يمنحك شروطاً أفضل، ويعطي الحملات وقتاً كافياً للتحسين.',
        },
        {
          q: 'من يصوّر المحتوى؟',
          a: 'ترسل لنا لقطاتك ونحررها، أو يصوّر فريق التصوير الداخلي في لُبّ، أو نولّد موكأب لمنتجاتك بالذكاء الاصطناعي. نختار معك الأنسب لكل حملة.',
        },
        {
          q: 'هل تكتبون المحتوى بالعربية أم تترجمونه؟',
          a: 'نكتبه بالعربية من الأساس، بلغة يفهمها جمهورك. وفي باقتي GROWTH وELITE نكتب المحتوى بالعربية والإنجليزية.',
        },
        {
          q: 'متى نرى النتائج؟',
          a: 'يعتمد على المنصة والقطاع والميزانية. تصلك تقارير دورية حسب باقتك، تعرف منها ما الذي يعمل وما الذي سنغيّره.',
        },
        {
          q: 'كيف نبدأ؟',
          a: 'اكتب لنا على واتساب على أي منصات تعلن اليوم وما الذي لا يتضح لك في النتائج. نرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط خلال ٤٨ ساعة، ثم تستلم عرضاً مكتوباً حسب منصاتك وحجم المحتوى خلال ٥ أيام.',
        },
        {
          q: 'هل تعملون مع منشآت خارج الرياض؟',
          a: 'نعم. مقرنا الرياض ونعمل مع منشآت في أنحاء المملكة، وتُعقد جلسة التخطيط عن بُعد.',
        },
        {
          q: 'هل يمكن طلب محتوى منفرد دون اشتراك؟',
          a: 'نعم. منشور ثابت، أو كاروسيل حتى ٥ شرائح، أو ريل من لقطاتك أو بتصوير ومونتاج كامل من فريقنا، أو مجموعة ستوريز، أو جدول محتوى شهري مستقل. تطلب ما تحتاجه دون التزام بباقة.',
        },
        {
          q: 'ما الذي تحتاجونه منا لبدء إدارة الحسابات؟',
          a: 'نحتاج عادة صلاحية الوصول إلى حساباتك ومدير الإعلانات، وملفات هويتك، ومعلومات عن منتجاتك وعروضك وجمهورك. وإن لم تكن لديك هوية واضحة بعد، يمكن البدء بها في خدمة الهوية والتصميم.',
        },
        {
          q: 'ما الفرق بين الباقة المدمجة وطلب الخدمتين منفصلتين؟',
          a: 'الباقة المدمجة تجمع إدارة الحسابات والإعلانات في اشتراك واحد يديره فريق واحد، فيُكتب المحتوى وتُبنى الحملات على الخطة نفسها، دون تنسيق بين جهتين لكل منهما أهدافها.',
        },
      ],
    },
    related: ['web', 'video', 'photo'],
    close: {
      h2: { text: 'أخبرنا أين تذهب ميزانيتك', acc: 'ميزانيتك' },
      text: 'اكتب لنا على واتساب على أي منصات تعلن وما الذي لا يتضح لك في النتائج. نرد خلال ٤ ساعات عمل لنحدد جلسة تخطيط نراجع فيها حساباتك وحملاتك السابقة، ونحدد أين تتسرب الميزانية دون عائد.',
    },
  },
  en: {
    id: 'marketing',
    slug: 'marketing-content',
    meta: {
      title: 'Social media and ads management in Riyadh | LUBB Integrated',
      description:
        'Spending on ads without knowing what brings customers? We run your social media and Meta and Google ads from Riyadh, tied to your website and sales system.',
    },
    name: 'Marketing and content',
    hero: {
      h1: { text: 'Content that sells, and ads tied to your sales', acc: 'sells' },
      lead: 'You pay for ads every month and nobody can tell you which campaign brought a customer, while your posts look like everyone else’s. We run your social accounts and paid campaigns with content written for your audience, and connect every campaign to your website and sales system, so you know what brought the customer and what spent the budget.',
      secondary: { label: 'See the packages', href: '#offer' },
    },
    pain: {
      h2: { text: 'Marketing cut off from sales burns the budget', acc: 'cut off' },
      text: 'One vendor posts repetitive content that builds no brand, another runs the ads, and the monthly report is full of views but never says who bought. Ads that are not tied to your sales system leave you guessing where the money went, and even a strong campaign loses if it lands on a slow website. We fix the path first, then launch content and campaigns against clear goals.',
    },
    offer: {
      h2: { text: 'Marketing and content services', acc: 'content' },
      items: [
        { title: 'Social media management', text: 'Native Arabic content that never reads as a translation, on a monthly editorial calendar that balances education, engagement and direct sales.' },
        { title: 'Paid ads management', text: 'Campaigns on social platforms and Google with precise targeting, and regular optimisation focused on acquisition cost and return on ad spend.' },
        { title: 'AI product mockups', text: 'Realistic scenes for your products, ready to use in ads. A good fit for food, cosmetics, retail and packaging.' },
        { title: 'Content on demand', text: 'A single post, carousel, reel or story set, ordered on its own without a subscription.' },
        { title: 'Marketing tied to your systems', text: 'We connect campaigns to your website and CRM, so you can follow a customer from the ad to the purchase instead of guessing.' },
      ],
    },
    tiers: {
      h2: { text: 'Social and ads packages', acc: 'packages' },
      lead: 'Every social package includes the initial setup, a monthly content schedule and the editorial calendar. We adjust the details to your platforms and content volume after the planning session.',
      note: 'Prices are not listed here. You receive a written proposal based on your platforms and content volume after the planning session.',
      items: [
        { id: 'starter', code: 'STARTER', title: 'Social: Starter', text: 'One platform, 12 posts a month, Arabic copy and a monthly report.' },
        { id: 'growth', code: 'GROWTH', title: 'Social: Growth', text: 'Two platforms, 20 posts and 4 reels a month, Arabic and English copy, a report every two weeks, and AI product mockups.' },
        { id: 'elite', code: 'ELITE', title: 'Social: Elite', text: 'Three platforms, 30 posts and 10 reels a month, a dedicated account manager, a weekly report, and AI product mockups.' },
        { id: 'launch', code: 'LAUNCH', title: 'Ads: Launch', text: 'One ad platform, 3 ad designs a month and monthly optimisation.' },
        { id: 'scale', code: 'SCALE', title: 'Ads: Scale', text: 'Two platforms, 6 designs a month, basic A/B testing and optimisation every two weeks.' },
        { id: 'dominate', code: 'DOMINATE', title: 'Ads: Dominate', text: 'Three platforms plus Google, 12 designs a month, advanced A/B testing and a live dashboard.' },
        { id: 'starter-combo', code: 'STARTER COMBO', title: 'Combo: Starter', text: 'STARTER with LAUNCH, in one subscription run by one team.' },
        { id: 'growth-combo', code: 'GROWTH COMBO', title: 'Combo: Growth', text: 'GROWTH with SCALE, in one subscription run by one team.' },
        { id: 'full-power', code: 'FULL POWER', title: 'Combo: Full Power', text: 'ELITE with DOMINATE: daily content and paid campaigns in one plan.' },
      ],
    },
    groups: {
      h2: { text: 'Single content and flexible terms', acc: 'flexible terms' },
      items: [
        {
          title: 'À la carte content',
          items: [
            'Static post',
            'Carousel of up to 5 slides',
            'Reel from your own footage',
            'Reel with full shoot and edit by our team',
            'Reel with an AI mockup',
            'Story set',
            'Standalone monthly content schedule',
          ],
        },
        {
          title: 'Subscription terms',
          text: 'For seasonal campaigns and short trials, and for longer partnerships.',
          items: ['Weekly subscription', 'Monthly subscription', 'Flexible short terms as needed', '3 to 6 month commitment on better terms'],
        },
      ],
    },
    guide: {
      h2: { text: 'What to know before you choose a marketing team', acc: 'marketing team' },
      lead: 'Detailed answers to the questions business owners ask before they hand over their accounts and ad budget.',
      items: [
        {
          title: 'What does a social media package include, and how do you choose one?',
          text: [
            'A social media management package usually covers writing and designing the content, a monthly publishing schedule, an editorial calendar and a regular report. Packages differ in the number of platforms, the number of posts and reels, the language of the content and how often you get a report. At LUBB the STARTER package covers one platform and 12 posts a month in Arabic, and ELITE covers three platforms, 30 posts and 10 reels with a dedicated account manager.',
            'Choosing a package starts with two questions: where do your customers spend their time, and how much material can your business supply at a steady quality. A company selling to other businesses may need only one platform with careful content, while a store selling to consumers usually needs reels and more frequent posting. One platform run well is worth more than three platforms with repetitive content.',
          ],
        },
        {
          title: 'What is the difference between the ad budget and the management fee?',
          text: [
            'The ad budget is the amount paid to the ad platform itself, such as Meta, Google, Snapchat or TikTok, to show your ads to its users. The ads management fee pays for the team’s work: building campaigns, writing and designing ads, targeting, testing, optimisation and reporting. Mixing the two numbers makes proposals from different marketing teams hard to compare.',
            'When comparing proposals, ask about each number separately: how much goes to the platform, how much goes to the work, and what exactly the work includes. At LUBB we agree the ad budget paid to the platforms with you in the planning session, and set the management price by the number of platforms and the content volume in the written proposal.',
          ],
        },
        {
          title: 'Which platform suits a Saudi business: Snapchat, TikTok, X, LinkedIn or Google?',
          text: [
            'Each ad platform works differently. Snapchat, TikTok and Instagram usually suit consumer products, restaurants and retail, because buying decisions are faster there and short visual content is what stops the scroll. X is useful for following news and conversation, and LinkedIn is closer to reaching decision makers in companies by job title and sector. Google Ads reach people who are searching for your service at that moment.',
            'B2B marketing in Saudi Arabia runs on a longer cycle: content that builds trust and expertise, practical case examples and follow-up by the sales team. B2C marketing relies on repetition, offers and visual content. The platform should be chosen by audience and type of buying decision rather than popularity, and starting with one or two platforms, then expanding on what the results show, is clearer than spreading the budget across every platform from day one.',
          ],
        },
        {
          title: 'What should a monthly marketing report show?',
          text: [
            'A useful marketing report answers one question: what did the spend bring in? It starts with the results that matter to sales, such as the number of leads, cost per lead, orders or sales linked to campaigns, and return on ad spend where it can be measured. Views, likes and reach are supporting numbers that explain what happened, but they are not enough on their own to judge a campaign.',
            'A good report does not stop at numbers. It says what worked, what will change in the next period and why. How often you get a report at LUBB depends on the package: monthly on STARTER, every two weeks on GROWTH and weekly on ELITE, with a live dashboard on the DOMINATE ads package.',
          ],
        },
        {
          title: 'How are ads connected to the website and the sales system?',
          text: [
            'Connecting ads to sales means every customer who arrives from an ad has their source recorded, and is then followed until they buy or drop off. This is usually done with each platform’s tracking tools on the website, links tagged with the campaign name, enquiry forms or WhatsApp buttons that pass the source along, and a CRM that keeps the data. Without this connection you know how many clicks you got, but not which campaign brought a paying customer.',
            'The connection does not help if the website is slow or the landing page does not explain the offer, because even a strong campaign loses at that point. So the whole path should be reviewed before the budget goes up: the ad, then the page, then the way to get in touch, then the follow-up. At LUBB the same team builds websites in our web platforms service and connects systems in our automation service, so the tracking does not stop at one supplier’s boundary.',
          ],
        },
        {
          title: 'Why should Arabic content be written, not translated?',
          text: [
            'Translated Arabic content shows itself in the first line: long sentences in English word order, terms the market does not use, and a tone that does not sound like a Saudi customer talks. A translated ad may be grammatically correct, but it neither stops the user nor persuades them, because the customer senses it was written for someone else.',
            'Writing in Arabic from the start begins with the audience: how they describe their problem, which words they search with, and which tone suits each platform. When the content needs an English version, as in the GROWTH and ELITE packages, each version is written for its own readers instead of one being a literal translation of the other.',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'Common questions about marketing', acc: 'marketing' },
      items: [
        {
          q: 'Do you guarantee a number of sales?',
          a: 'No. No serious marketing team can guarantee a fixed sales number. What we commit to is a sound marketing path, precise audience targeting and steady work to bring your acquisition cost down.',
        },
        {
          q: 'How much does social and ads management cost?',
          a: 'We set the price after the planning session, based on the number of platforms and the content volume. The ad budget paid to the platforms is agreed with you in the same session.',
        },
        {
          q: 'Is B2B marketing different from B2C?',
          a: 'Yes. Retail campaigns rely on fast buying decisions. Business campaigns need content that builds trust and expertise, and precise targeting of decision makers.',
        },
        {
          q: 'Can we subscribe for one month only?',
          a: 'Yes. We offer weekly, monthly and flexible short terms. A 3 to 6 month commitment gets you better terms and gives campaigns enough time to improve.',
        },
        {
          q: 'Who shoots the content?',
          a: 'You can send us your footage and we edit it, the LUBB in-house photography team can shoot it, or we generate AI mockups of your products. We pick the right option with you for each campaign.',
        },
        {
          q: 'Is your Arabic content written or translated?',
          a: 'Written in Arabic from the start, in language your audience understands. In the GROWTH and ELITE packages we write content in Arabic and English.',
        },
        {
          q: 'When will we see results?',
          a: 'It depends on the platform, the sector and the budget. You receive regular reports according to your package, showing what works and what we will change.',
        },
        {
          q: 'How do we start?',
          a: 'Message us on WhatsApp with the platforms you advertise on today and what is unclear in your results. We reply within 4 business hours to set a planning session within 48 hours, and you receive a written proposal based on your platforms and content volume within 5 days.',
        },
        {
          q: 'Do you work with companies outside Riyadh?',
          a: 'Yes. We are based in Riyadh and work with businesses across Saudi Arabia, and the planning session is held remotely.',
        },
        {
          q: 'Can we order single pieces of content without a subscription?',
          a: 'Yes. A static post, a carousel of up to 5 slides, a reel from your own footage or with a full shoot and edit by our team, a story set, or a standalone monthly content schedule. You order what you need without committing to a package.',
        },
        {
          q: 'What do you need from us to start managing our accounts?',
          a: 'Usually access to your social accounts and ads manager, your brand files, and information about your products, offers and audience. If you do not have a clear identity yet, you can start with it in our brand and design service.',
        },
        {
          q: 'What is the difference between a combo package and ordering both services separately?',
          a: 'A combo package puts social media management and ads in one subscription run by one team, so the content and the campaigns are built on the same plan, without coordinating two vendors who each have their own goals.',
        },
      ],
    },
    related: ['web', 'video', 'photo'],
    close: {
      h2: { text: 'Tell us where your budget goes', acc: 'your budget' },
      text: 'Message us on WhatsApp with the platforms you advertise on and what is unclear in your results. We reply within 4 business hours to set a planning session where we review your accounts and past campaigns, and find where the budget leaks without return.',
    },
  },
};
