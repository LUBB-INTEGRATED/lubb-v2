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
      ],
    },
    related: ['erp', 'web', 'marketing'],
    close: {
      h2: { text: 'Which task is eating your team’s time?', acc: 'team’s time' },
      text: 'Tell us on WhatsApp about one process your team repeats by hand every day, and we map with you how it can run on its own. We reply within 4 business hours to set up a planning session.',
    },
  },
};
