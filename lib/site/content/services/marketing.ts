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
        { code: 'STARTER', title: 'إدارة الحسابات: البداية', text: 'منصة واحدة، ١٢ منشوراً شهرياً، محتوى عربي، وتقرير شهري.' },
        { code: 'GROWTH', title: 'إدارة الحسابات: النمو', text: 'منصتان، ٢٠ منشوراً و٤ ريلز شهرياً، محتوى بالعربية والإنجليزية، وتقرير كل أسبوعين، مع موكأب المنتجات بالذكاء الاصطناعي.' },
        { code: 'ELITE', title: 'إدارة الحسابات: النخبة', text: 'ثلاث منصات، ٣٠ منشوراً و١٠ ريلز شهرياً، مدير حساب مخصص، وتقرير أسبوعي، مع موكأب المنتجات بالذكاء الاصطناعي.' },
        { code: 'LAUNCH', title: 'الإعلانات: الإطلاق', text: 'منصة إعلانية واحدة، ٣ تصاميم إعلانية شهرياً، وتحسين شهري.' },
        { code: 'SCALE', title: 'الإعلانات: التوسع', text: 'منصتان، ٦ تصاميم شهرياً، اختبارات A/B أساسية، وتحسين كل أسبوعين.' },
        { code: 'DOMINATE', title: 'الإعلانات: الصدارة', text: 'ثلاث منصات مع Google، ١٢ تصميماً شهرياً، اختبارات A/B متقدمة، ولوحة متابعة مباشرة.' },
        { code: 'STARTER COMBO', title: 'الباقة المدمجة: البداية', text: 'STARTER مع LAUNCH في اشتراك واحد يديره فريق واحد.' },
        { code: 'GROWTH COMBO', title: 'الباقة المدمجة: النمو', text: 'GROWTH مع SCALE في اشتراك واحد يديره فريق واحد.' },
        { code: 'FULL POWER', title: 'الباقة المدمجة: الشاملة', text: 'ELITE مع DOMINATE: المحتوى اليومي والحملات المدفوعة في خطة واحدة.' },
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
        { code: 'STARTER', title: 'Social: Starter', text: 'One platform, 12 posts a month, Arabic copy and a monthly report.' },
        { code: 'GROWTH', title: 'Social: Growth', text: 'Two platforms, 20 posts and 4 reels a month, Arabic and English copy, a report every two weeks, and AI product mockups.' },
        { code: 'ELITE', title: 'Social: Elite', text: 'Three platforms, 30 posts and 10 reels a month, a dedicated account manager, a weekly report, and AI product mockups.' },
        { code: 'LAUNCH', title: 'Ads: Launch', text: 'One ad platform, 3 ad designs a month and monthly optimisation.' },
        { code: 'SCALE', title: 'Ads: Scale', text: 'Two platforms, 6 designs a month, basic A/B testing and optimisation every two weeks.' },
        { code: 'DOMINATE', title: 'Ads: Dominate', text: 'Three platforms plus Google, 12 designs a month, advanced A/B testing and a live dashboard.' },
        { code: 'STARTER COMBO', title: 'Combo: Starter', text: 'STARTER with LAUNCH, in one subscription run by one team.' },
        { code: 'GROWTH COMBO', title: 'Combo: Growth', text: 'GROWTH with SCALE, in one subscription run by one team.' },
        { code: 'FULL POWER', title: 'Combo: Full Power', text: 'ELITE with DOMINATE: daily content and paid campaigns in one plan.' },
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
      ],
    },
    related: ['web', 'video', 'photo'],
    close: {
      h2: { text: 'Tell us where your budget goes', acc: 'your budget' },
      text: 'Message us on WhatsApp with the platforms you advertise on and what is unclear in your results. We reply within 4 business hours to set a planning session where we review your accounts and past campaigns, and find where the budget leaks without return.',
    },
  },
};
