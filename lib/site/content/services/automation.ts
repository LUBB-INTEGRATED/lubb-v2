// Service page: Operations systems and automation (/services/operations-automation). Source: IA v2 §4.6أ.
// Proof or silence: no "only in Saudi" claims, no saved-hours figures, no case studies. AI works under human approval.
import type { Lang, ServicePage } from '@/lib/site/types';

export const automation: Record<Lang, ServicePage> = {
  ar: {
    id: 'automation',
    slug: 'operations-automation',
    meta: {
      title: 'أتمتة العمليات وربط الأنظمة وواتساب | لُبّ المتكاملة',
      description:
        'فريقك ينسخ الطلبات بين المتجر والحسابات وواتساب؟ نربط متجرك ونظام ERP وCRM وواتساب بزنس API في السعودية، بمسارات آلية ووكلاء ذكاء اصطناعي يعتمد فريقك عملهم.',
    },
    name: 'الأتمتة',
    hero: {
      h1: { text: 'اربط منصاتك، وأوقف النسخ اليدوي', acc: 'اربط منصاتك' },
      lead: 'موظف يقضي جزءاً من يومه ينسخ الطلبات من المتجر إلى الجدول ثم إلى المحاسبة، ويرد على كل عميل في واتساب يدوياً. نربط متجرك ونظام ERP وCRM وواتساب ببعض، لتنتقل البيانات وتُرسل الإشعارات وحدها، ويبقى القرار لفريقك.',
      secondary: { label: 'ماذا نؤتمت', href: '#offer' },
    },
    pain: {
      h2: { text: 'النسخ اليدوي بين الأنظمة يستهلك وقت فريقك', acc: 'النسخ اليدوي' },
      text: 'طلب يصل من المتجر فيُنسخ إلى جدول، ثم إلى نظام المحاسبة، ثم يكتب العميل على واتساب يسأل عن طلبه. كل خطوة يدوية تأخذ وقتاً وتفتح باباً للخطأ، وإذا غاب الموظف المسؤول تتوقف السلسلة كلها. الأتمتة هي الطبقة التي تربط أنظمتك ببعض، فتنتقل البيانات وحدها.',
    },
    offer: {
      h2: { text: 'طبقة الربط بين أنظمتك', acc: 'طبقة الربط' },
      items: [
        { title: 'ربط المنصات', text: 'متجر سلة أو زد، ونظام ERP، وCRM، وواتساب، وأدوات التسويق في مسار واحد.' },
        { title: 'مسارات عمل آلية', text: 'تنبيهات وموافقات ومتابعات تعمل وحدها، حسب قواعد تحددها أنت.' },
        { title: 'واتساب بزنس API', text: 'إشعارات الطلبات والدفع والشحن، ومحادثات تصل إلى فريق المبيعات في لوحة واحدة.' },
        { title: 'مساعد ذكي على تيليجرام', text: 'يفهم العربية، ويصدر الفواتير ويلخص المبيعات داخل نظامك عندما تطلب منه.' },
        { title: 'تكاملات برمجية مخصصة', text: 'عندما لا تكفي الأدوات الجاهزة، نكتب الربط بأنفسنا عبر Node.js أو Python.' },
      ],
    },
    groups: {
      h2: { text: 'حالات الاستخدام وواتساب والوكلاء الأذكياء', acc: 'حالات الاستخدام' },
      items: [
        {
          title: 'حالات استخدام الأتمتة',
          items: [
            'ربط متجر سلة أو زد بنظام ERP لمزامنة المخزون والطلبات والفواتير',
            'إشعار على تيليجرام أو Slack عند كل طلب جديد فوق قيمة تحددها',
            'ربط نموذج التواصل بـ CRM وإرسال رسالة ترحيب على واتساب',
            'إصدار الفاتورة الإلكترونية تلقائياً عند إتمام الدفع',
            'مزامنة العملاء بين Meta Ads وHubSpot وواتساب',
            'رسائل متابعة للسلات المتروكة',
          ],
        },
        {
          title: 'واتساب بزنس API',
          items: [
            'الربط عبر مزودين مثل 360dialog وTwilio وMeta Cloud API',
            'بوتات محادثة تستلم الطلبات وتسجلها في CRM',
            'إشعارات تلقائية: تأكيد الطلب، وتذكير الدفع، وتحديث الشحن',
            'ربط واتساب بنظام ERP لديك',
            'لوحة موحدة يتابع منها فريق المبيعات كل المحادثات',
          ],
        },
        {
          title: 'وكلاء الذكاء الاصطناعي التشغيليون',
          text: 'وكلاء يعملون تحت إشراف فريقك، لا بدلاً منه.',
          items: [
            'مساعد تيليجرام بالعربية يصدر الفواتير ويلخص المبيعات',
            'وكلاء مبنيون على ChatGPT أو Claude داخل مسارات العمل، يقترحون ويعتمد فريقك',
            'استخراج البيانات من المستندات مثل الفواتير والعقود',
            'وكلاء خدمة عملاء يفهمون اللهجة السعودية ويحيلون الحالات المعقدة إلى موظف',
          ],
        },
      ],
    },
    stack: {
      h2: { text: 'الأدوات التي نبني بها الأتمتة', acc: 'الأدوات' },
      items: ['Zapier', 'Make', 'n8n', 'Node.js', 'Python', 'واجهات API مخصصة'],
    },
    guide: {
      h2: { text: 'ما تحتاج معرفته قبل أتمتة عملياتك', acc: 'أتمتة عملياتك' },
      lead: 'إجابات مفصلة عن الأسئلة التي تطرحها المنشآت قبل أن تربط أنظمتها ببعض.',
      items: [
        {
          title: 'ما العملية التي تبدأ بأتمتتها أولاً؟',
          text: [
            'أنسب عملية لبدء الأتمتة هي التي تتكرر كثيراً، وخطواتها واضحة، ولا تحتاج حكماً بشرياً في كل مرة: نقل طلب من المتجر إلى نظام المحاسبة، أو إرسال تأكيد الطلب على واتساب، أو تسجيل عميل محتمل من نموذج الموقع في CRM. هذه العمليات تأخذ دقائق في كل مرة، لكنها تتكرر مرات كثيرة كل أسبوع، وأخطاؤها تظهر لاحقاً في المخزون والفواتير.',
            'لا تبدأ الأتمتة بالعملية الأكثر تعقيداً، ولا بعملية تتغير قواعدها كل شهر. اكتب العملية خطوة بخطوة كما تُنفذ اليوم، ومن ينفذ كل خطوة، وأين تُحفظ البيانات. إن لم يتفق فريقك على طريقة تنفيذها يدوياً، فالأتمتة ستكرر هذا الاختلاف بسرعة أكبر. لهذا نرسم المسار معك في جلسة التخطيط قبل أن نختار الأداة.',
          ],
        },
        {
          title: 'واتساب بزنس API الرسمي أم الأدوات غير الرسمية؟',
          text: [
            'واتساب بزنس API هو الطريقة الرسمية التي تتيحها Meta للشركات لإرسال الرسائل واستقبالها آلياً، عبر مزودين مثل 360dialog وTwilio أو مباشرة عبر Meta Cloud API. يعمل الحساب باسم منشأتك، وتُرسل الرسائل التي تبدأها المنشأة عبر قوالب تعتمدها Meta مسبقاً، ويمكن ربطه بنظام ERP وCRM وبلوحة محادثات يعمل عليها أكثر من موظف في الوقت نفسه.',
            'الأدوات غير الرسمية لواتساب تعمل بمحاكاة التطبيق العادي أو واتساب ويب، وتنتشر في الإرسال الجماعي لأنها أرخص وأسهل في البداية. لكنها تخالف شروط استخدام واتساب، وقد يؤدي استخدامها إلى حظر الرقم، وهو غالباً الرقم الذي يعرفه عملاؤك منذ سنوات. الحساب الرسمي يعمل ضمن شروط Meta، فلا يحمل هذا الخطر ما دامت الرسائل تلتزم بسياسات واتساب، ولهذا نبني ربط واتساب في خدماتنا على واتساب بزنس API.',
          ],
        },
        {
          title: 'كيف تعمل مزامنة طلبات سلة وزد مع أنظمتك؟',
          text: [
            'تتيح منصتا سلة وزد واجهات برمجية وإشعارات آلية (Webhooks) تُبلغ عن كل طلب جديد أو تغيير في حالته. عند وصول الطلب يقرأ مسار الأتمتة بياناته، فيسجله في نظام ERP، ويخصم الكميات من المخزون، ويصدر الفاتورة الإلكترونية، ويرسل للعميل تأكيداً على واتساب. وعندما يتغير المخزون في النظام يُحدَّث في المتجر، حتى لا يُباع صنف نفد.',
            'قبل بناء المزامنة نحدد المصدر المعتمد لكل بيان: أين تُعدّل الأسعار، وأين يُحسب المخزون، وماذا يحدث عند إلغاء الطلب أو إرجاعه. هذه القرارات تمنع التعارض بين المتجر والنظام. ونطاق الربط يعتمد على ما تتيحه واجهات المنصة، ونراجعه معك في الجلسة. وإن لم يكن لديك نظام بعد، تبني خدمة أنظمة ERP لدينا النظام الذي يستقبل الطلبات.',
          ],
        },
        {
          title: 'كيف تبقى القرارات المهمة بيد فريقك؟',
          text: [
            'الأتمتة الجيدة تفصل بين المهام المتكررة التي تُنفذ وحدها، والقرارات التي تحتاج موافقة. إرسال إشعار الشحن لا يحتاج موافقة، أما خصم خاص لعميل كبير، أو استرداد مبلغ، أو اعتماد فاتورة مورد، فيمر بخطوة موافقة يحددها مدير مسؤول. يُجهز المسار كل شيء ويرسل طلب الموافقة على تيليجرام أو في لوحة العمل، ولا يكمل إلا بعد أن يوافق الشخص المسؤول.',
            'وكلاء الذكاء الاصطناعي في مساراتنا يعملون بالطريقة نفسها: يقرؤون المستند أو الرسالة، ويقترحون الإجراء، ويعتمد الموظف. ومن المفيد أن يُسجل كل إجراء آلي بما حدث ومتى، حتى يمكن مراجعته وتصحيحه. وعندما تصل حالة لا يفهمها الوكيل، مثل شكوى معقدة من عميل، تُحال إلى موظف بدل أن يخمّن الوكيل.',
          ],
        },
        {
          title: 'كيف تقيس الوقت الذي توفره الأتمتة؟',
          text: [
            'قياس أثر الأتمتة يبدأ قبلها لا بعدها. سجّل لأسبوعين كم مرة تتكرر العملية، وكم دقيقة تأخذ في كل مرة، وكم خطأ يظهر فيها، مثل طلب نُسخ بكمية خاطئة أو فاتورة تأخرت. هذه الأرقام من منشأتك أنت هي الأساس الذي تقارن به، وهي أصدق من أي نسبة عامة تُذكر في العروض التسويقية.',
            'بعد التشغيل قارن الأرقام نفسها: عدد المرات التي احتاجت تدخلاً يدوياً، والوقت من وصول الطلب حتى صدور فاتورته، وعدد الأخطاء. ولا تحسب الوقت وحده، بل ما صار ممكناً: رد أسرع على العميل، ومخزون صحيح في المتجر، وموظف يعمل على مهام تحتاج تفكيراً. لا نَعِد بنسبة توفير محددة قبل أن نرى عمليتك، ونحدد معك في الجلسة ما ستقيسه.',
          ],
        },
        {
          title: 'ماذا تحتاج قبل ربط واتساب بزنس API؟',
          text: [
            'ربط واتساب بزنس API يحتاج حساب أعمال على Meta باسم منشأتك، ويُطلب غالباً توثيقه بمستندات المنشأة، ورقم هاتف يُسجَّل على المنصة، واسم عرض يظهر للعملاء ويوافق عليه واتساب. وكل رسالة تبدأها منشأتك، مثل تأكيد الطلب أو تذكير الدفع، تُكتب قالباً وتُرسل للاعتماد قبل استخدامها. أما الرد على عميل راسلك أولاً فيتم بحرية خلال فترة محددة من آخر رسالة منه.',
            'قبل التسجيل نراجع معك الرقم الذي تريد استخدامه، وإن كان مستخدماً الآن على تطبيق واتساب العادي، لأن ذلك يؤثر على خطوات نقله. ونحدد معك القوالب التي تحتاجها من البداية، ومن في فريقك يرد على المحادثات في اللوحة الموحدة، ومتى تُحال المحادثة من البوت إلى موظف. وتختلف تكلفة الرسائل حسب نوعها وما تحدده Meta، ونوضحها لك قبل التشغيل.',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'أسئلة عن أتمتة العمليات', acc: 'أتمتة العمليات' },
      items: [
        { q: 'أي أداة تستخدمون: Zapier أم Make أم n8n؟', a: 'حسب الحالة. Zapier للمسارات السريعة بين التطبيقات الشائعة، وMake للسيناريوهات متعددة الخطوات، وn8n عندما تريد تشغيل الأتمتة على خوادمك لحساسية البيانات. وإذا لم تكفِ، نكتب ربطاً مخصصاً.' },
        { q: 'هل يتخذ الذكاء الاصطناعي القرارات بدلاً من فريقي؟', a: 'لا. نصمم الوكلاء ليقترحوا وينفذوا مهام محددة، ويبقى القرار المهم عند فريقك. الحالات المعقدة تُحال إلى موظف.' },
        { q: 'هل يمكن ربط متجر سلة أو زد بنظام المحاسبة؟', a: 'نعم. نزامن المخزون والطلبات والفواتير بين المتجر والنظام، في حدود ما تتيحه واجهات المنصة.' },
        { q: 'هل أحتاج نظام ERP من لُبّ لأستفيد من الأتمتة؟', a: 'لا. نربط الأنظمة التي تعمل عليها الآن إن كانت تتيح الربط. وإن كانت أنظمتك من بناء لُبّ، يكون الربط أعمق.' },
        { q: 'أين تمر بياناتنا أثناء الأتمتة؟', a: 'حسب الأداة. مع n8n أو الربط المخصص يمكن أن تعمل الأتمتة على خوادمك أو خوادم تختارها. نرسم مسار البيانات معك قبل البدء، مع مراعاة متطلبات نظام حماية البيانات الشخصية.' },
        { q: 'من يصلح الأتمتة إذا توقفت؟', a: 'يمكن أن نتولى المتابعة والإصلاح ضمن اتفاق دعم نحدده معك، أو نسلّم المسارات موثقة لفريقك.' },
        { q: 'كم تكلفة الأتمتة؟', a: 'لا نعرض الأسعار على الموقع. نحدد التكلفة بعد أن نرسم معك في جلسة التخطيط المسار الذي تريد أتمتته.' },
        { q: 'من أين نبدأ؟', a: 'اختر عملية واحدة يكررها فريقك يدوياً، واكتب لنا عنها على واتساب. نرد خلال ٤ ساعات عمل، ونرسم المسار معك في جلسة تخطيط خلال ٤٨ ساعة، وتصلك خطة مكتوبة بالتكلفة خلال ٥ أيام.' },
        { q: 'هل يُحظر رقمنا إذا استخدمنا واتساب بزنس API؟', a: 'خطر الحظر يرتبط غالباً بالأدوات غير الرسمية التي تخالف شروط واتساب. الحساب الرسمي عبر واتساب بزنس API يعمل ضمن شروط Meta، ويبقى عليك الالتزام بسياساتها، مثل مراسلة من وافق على استقبال رسائلك.' },
        { q: 'هل تعمل الأتمتة مع نظام قديم لا يتيح ربطاً؟', a: 'بعض الأنظمة القديمة لا تتيح ربطاً مباشراً. أحياناً يمكن الربط بطريقة غير مباشرة، مثل تصدير الملفات واستيرادها آلياً في أوقات محددة. نوضح لك في الجلسة ما يمكن ربطه وما لا يمكن، قبل أن تلتزم بشيء.' },
        { q: 'ماذا يحدث إذا تعطل أحد الأنظمة المرتبطة؟', a: 'المسار الجيد لا يفقد البيانات عند التعطل: يعيد المحاولة، ويحفظ ما لم يُرسل، وينبّه الشخص المسؤول. نصمم المسارات على هذا الأساس، ونحدد معك من يتلقى التنبيه.' },
      ],
    },
    related: ['erp', 'web', 'marketing'],
    close: {
      h2: { text: 'أي عملية تستهلك وقت فريقك؟', acc: 'وقت فريقك' },
      text: 'اكتب لنا على واتساب عن عملية واحدة يكررها فريقك يدوياً كل يوم، ونرسم معك كيف تعمل وحدها. نرد خلال ٤ ساعات عمل لنحدد موعد جلسة التخطيط.',
    },
  },
  en: {
    id: 'automation',
    slug: 'operations-automation',
    meta: {
      title: 'Business Process Automation and WhatsApp | LUBB Integrated',
      description:
        'Team copying orders between store, accounts and WhatsApp? We connect your store, ERP, CRM and WhatsApp Business API in Saudi Arabia, with workflows you approve.',
    },
    name: 'Automation',
    hero: {
      h1: { text: 'Connect your platforms and stop the copy-paste', acc: 'Connect your platforms' },
      lead: 'Someone on your team spends part of every day copying orders from the store into a spreadsheet, then into accounts, and answering each customer on WhatsApp by hand. We connect your store, ERP, CRM and WhatsApp so data moves and notifications go out on their own, and decisions stay with your team.',
      secondary: { label: 'What we automate', href: '#offer' },
    },
    pain: {
      h2: { text: 'Manual copying between systems eats your team’s time', acc: 'Manual copying' },
      text: 'An order arrives in the store, gets copied into a spreadsheet, then into accounting, and then the customer messages on WhatsApp asking where it is. Every manual step costs time and opens the door to mistakes, and when the person who does it is off, the whole chain stops. Automation is the layer that connects your systems, so data moves on its own.',
    },
    offer: {
      h2: { text: 'The layer that connects your systems', acc: 'connects your systems' },
      items: [
        { title: 'Platform integration', text: 'Your Salla or Zid store, ERP, CRM, WhatsApp and marketing tools in one flow.' },
        { title: 'Automated workflows', text: 'Alerts, approvals and follow-ups that run on their own, by rules you set.' },
        { title: 'WhatsApp Business API', text: 'Order, payment and shipping notifications, and conversations that reach your sales team in one inbox.' },
        { title: 'AI assistant on Telegram', text: 'It understands Arabic, and issues invoices and summarises sales inside your system when you ask.' },
        { title: 'Custom integrations', text: 'When off-the-shelf tools are not enough, we write the integration ourselves in Node.js or Python.' },
      ],
    },
    groups: {
      h2: { text: 'Use cases, WhatsApp and AI agents', acc: 'Use cases' },
      items: [
        {
          title: 'Automation use cases',
          items: [
            'Connect a Salla or Zid store to the ERP to sync stock, orders and invoices',
            'A Telegram or Slack alert for every new order above a value you set',
            'Send contact-form leads to the CRM with a WhatsApp welcome message',
            'Issue the e-invoice automatically when payment completes',
            'Sync customers between Meta Ads, HubSpot and WhatsApp',
            'Follow-up messages for abandoned carts',
          ],
        },
        {
          title: 'WhatsApp Business API',
          items: [
            'Integration through providers such as 360dialog, Twilio and Meta Cloud API',
            'Chatbots that take orders and log them in the CRM',
            'Automatic notifications: order confirmation, payment reminder, shipping update',
            'WhatsApp connected to your ERP',
            'One inbox where the sales team follows every conversation',
          ],
        },
        {
          title: 'Operational AI agents',
          text: 'Agents that work under your team’s supervision, not in its place.',
          items: [
            'An Arabic Telegram assistant that issues invoices and summarises sales',
            'ChatGPT or Claude agents inside workflows that propose actions your team approves',
            'Data extraction from documents such as invoices and contracts',
            'Customer service agents that understand Saudi Arabic and hand complex cases to a person',
          ],
        },
      ],
    },
    stack: {
      h2: { text: 'The tools we automate with', acc: 'tools' },
      items: ['Zapier', 'Make', 'n8n', 'Node.js', 'Python', 'Custom APIs'],
    },
    guide: {
      h2: { text: 'What to know before you automate your operations', acc: 'automate your operations' },
      lead: 'Detailed answers to the questions companies ask before they connect their systems.',
      items: [
        {
          title: 'Which process should you automate first?',
          text: [
            'A good first process to automate is one that repeats often, has clear steps and does not need human judgement every time: moving an order from the store into accounting, sending an order confirmation on WhatsApp, or logging a lead from the website form in the CRM. Each of these takes minutes, but they repeat many times a week, and their mistakes show up later in stock and invoices.',
            'Do not start automation with the most complex process, or with one whose rules change every month. Write the process down step by step as it runs today, who does each step and where the data is kept. If your team does not agree on how to do it by hand, automation will repeat that disagreement faster. That is why we map the workflow with you in the planning session before we choose a tool.',
          ],
        },
        {
          title: 'The official WhatsApp Business API or unofficial tools?',
          text: [
            'The WhatsApp Business API is the official way Meta offers businesses to send and receive messages automatically, through providers such as 360dialog and Twilio or directly through the Meta Cloud API. The account runs in your company’s name, messages the company starts go out on templates Meta approves in advance, and it can be connected to your ERP, your CRM and a shared inbox several staff use at once.',
            'Unofficial WhatsApp tools work by imitating the ordinary app or WhatsApp Web, and they are popular for bulk sending because they are cheaper and easier at first. They break WhatsApp’s terms of use, and using them can get the number banned, often the number your customers have known for years. The official account runs within Meta’s terms, so it does not carry that risk as long as messages follow WhatsApp’s policies, which is why we build WhatsApp integrations on the Business API.',
          ],
        },
        {
          title: 'How does Salla and Zid order sync work with your systems?',
          text: [
            'Salla and Zid offer APIs and automatic notifications (webhooks) that report every new order or status change. When an order arrives, the automation reads it, records it in the ERP, deducts the quantities from stock, issues the e-invoice and sends the customer a WhatsApp confirmation. When stock changes in the system it is updated in the store, so an item that has run out is not sold.',
            'Before building the sync we decide the source of truth for each piece of data: where prices are edited, where stock is counted, and what happens when an order is cancelled or returned. Those decisions prevent conflicts between the store and the system. The scope of the link depends on what the platform’s APIs allow, and we review it with you in the session. If you do not have a system yet, our ERP service builds the one that receives the orders.',
          ],
        },
        {
          title: 'How do important decisions stay with your team?',
          text: [
            'Good automation separates repeated tasks that run on their own from decisions that need approval. A shipping notification needs no approval; a special discount for a large customer, a refund or approving a supplier invoice goes through an approval step set by a responsible manager. The workflow prepares everything and sends the approval request on Telegram or in the work dashboard, and only continues once the responsible person approves.',
            'The AI agents in our workflows work the same way: they read the document or message, propose an action, and a member of staff approves it. It helps to log every automated action with what happened and when, so it can be reviewed and corrected. When a case comes in that the agent does not understand, such as a complex customer complaint, it goes to a person instead of the agent guessing.',
          ],
        },
        {
          title: 'How do you measure the time automation saves?',
          text: [
            'Measuring the effect of automation starts before it, not after. For two weeks, record how often the process repeats, how many minutes it takes each time, and how many mistakes appear, such as an order copied with the wrong quantity or an invoice issued late. Those figures from your own company are the baseline to compare against, and they are more honest than any general percentage in a sales pitch.',
            'After go-live, compare the same figures: how many times a person had to step in, the time from order to invoice, and the number of mistakes. Do not count time alone, but also what became possible: faster replies to customers, correct stock in the store, and staff working on tasks that need thought. We do not promise a specific saving before we see your process, and we agree with you in the session what you will measure.',
          ],
        },
        {
          title: 'What do you need before connecting the WhatsApp Business API?',
          text: [
            'Connecting the WhatsApp Business API needs a Meta business account in your company’s name, which usually has to be verified with company documents, a phone number registered on the platform, and a display name that customers see and WhatsApp approves. Every message your company starts, such as an order confirmation or payment reminder, is written as a template and submitted for approval before use. Replies to a customer who messaged you first are free-form within a set window after their last message.',
            'Before registration we review with you the number you want to use, and whether it is currently on the ordinary WhatsApp app, because that affects how it is moved. We agree with you the templates you need from the start, who on your team answers conversations in the shared inbox, and when a chat passes from the bot to a person. Message costs vary by type and are set by Meta, and we explain them to you before go-live.',
          ],
        },
      ],
    },
    faq: {
      h2: { text: 'Questions about process automation', acc: 'process automation' },
      items: [
        { q: 'Which tool do you use: Zapier, Make or n8n?', a: 'It depends. Zapier for quick flows between common apps, Make for multi-step scenarios, and n8n when you want automation running on your own servers because the data is sensitive. If none fits, we write a custom integration.' },
        { q: 'Does AI make decisions instead of my team?', a: 'No. We design agents to propose and carry out defined tasks, and important decisions stay with your team. Complex cases go to a person.' },
        { q: 'Can you connect a Salla or Zid store to accounting?', a: 'Yes. We sync stock, orders and invoices between the store and the system, within what the platform’s APIs allow.' },
        { q: 'Do I need a LUBB ERP to benefit from automation?', a: 'No. We connect the systems you already use, as long as they allow integration. If your systems were built by LUBB, the integration goes deeper.' },
        { q: 'Where does our data go during automation?', a: 'It depends on the tool. With n8n or a custom integration, automation can run on your servers or servers you choose. We map the data flow with you before we start, with PDPL requirements in mind.' },
        { q: 'Who fixes an automation when it stops?', a: 'We can handle monitoring and fixes under a support agreement we set with you, or hand the workflows over to your team, documented.' },
        { q: 'How much does automation cost?', a: 'We do not publish prices. We price once we have mapped the workflow you want to automate with you in the planning session.' },
        { q: 'Where do we start?', a: 'Pick one process your team repeats by hand and tell us about it on WhatsApp. We reply within 4 business hours, map the workflow with you in a planning session within 48 hours, and send a written plan with the cost within 5 days.' },
        { q: 'Will our number be banned if we use the WhatsApp Business API?', a: 'The risk of a ban comes mostly from unofficial tools that break WhatsApp’s terms. An official account on the WhatsApp Business API runs within Meta’s terms, and you still need to follow its policies, such as only messaging people who agreed to hear from you.' },
        { q: 'Does automation work with an old system that has no API?', a: 'Some older systems do not allow a direct link. Sometimes an indirect route works, such as exporting and importing files automatically at set times. We tell you in the session what can be connected and what cannot, before you commit to anything.' },
        { q: 'What happens if one of the connected systems goes down?', a: 'A good workflow does not lose data when something fails: it retries, keeps what was not sent, and alerts the person responsible. We design workflows on that basis and agree with you who receives the alerts.' },
      ],
    },
    related: ['erp', 'web', 'marketing'],
    close: {
      h2: { text: 'Which task is eating your team’s time?', acc: 'team’s time' },
      text: 'Tell us on WhatsApp about one process your team repeats by hand every day, and we map with you how it can run on its own. We reply within 4 business hours to set up a planning session.',
    },
  },
};
