// Service page: IT infrastructure and cloud (/services/it-cloud). Source: IA v2 §4.8.
// Proof or silence: no partner badges (Microsoft / AWS / Cisco), no certifications, no prices. NCA / PDPL: "with the requirements in mind".
import type { Lang, ServicePage } from '@/lib/site/types';

export const cloud: Record<Lang, ServicePage> = {
  ar: {
    id: 'cloud',
    slug: 'it-cloud',
    meta: {
      title: 'البنية التحتية والحلول السحابية للشركات | لُبّ المتكاملة',
      description:
        'الشبكة تنقطع والخادم يتوقف ولا تعرف من المسؤول؟ في الرياض نصمم شبكات الشركات وغرف الخوادم والاستضافة وAzure وAWS وGoogle Cloud وكاميرات المراقبة، بفريق واحد.',
    },
    name: 'البنية السحابية',
    hero: {
      h1: { text: 'شبكات وخوادم وسحابة يديرها فريق واحد', acc: 'فريق واحد' },
      lead: 'الإنترنت ينقطع في المكتب، والخادم يتوقف في أسوأ توقيت، وكل مزود يحيلك إلى الآخر. نصمم شبكة مكتبك، ونجهز غرفة الخوادم، ونعدّ بيئتك السحابية والاستضافة وكاميرات المراقبة، بفريق واحد يعرف أنظمتك من الموقع الإلكتروني إلى الخادم.',
      secondary: { label: 'ما نبنيه', href: '#offer' },
    },
    pain: {
      h2: { text: 'بنية متفرقة تجعل كل عطل أزمة', acc: 'كل عطل' },
      text: 'شبكة ركّبها مقاول، واستضافة عند مزود آخر، وكاميرات من جهة ثالثة، وكلمات المرور عند موظف غادر. لا أحد يملك الصورة كاملة، وعندما يتوقف شيء تبدأ المكالمات بين الجهات ويتوقف عملك معها. نصمم البنية كطبقة واحدة، موثقة ومعروفة لفريق واحد.',
    },
    offer: {
      h2: { text: 'خمس طبقات من البنية التحتية', acc: 'خمس طبقات' },
      items: [
        { title: 'الشبكات', text: 'تصميم شبكات المكاتب والشركات وتركيبها وإدارتها، مع الحماية الشبكية.' },
        { title: 'مراكز البيانات وغرف الخوادم', text: 'تجهيز غرف الخوادم والخزائن والتبريد والطاقة الاحتياطية.' },
        { title: 'الاستضافة', text: 'من الخوادم الافتراضية إلى المخصصة، مع النطاقات وشهادات SSL والنسخ الاحتياطي.' },
        { title: 'الخدمات السحابية', text: 'إعداد Azure وAWS وGoogle Cloud وإدارتها شهرياً، والترحيل إليها من أنظمتك الحالية.' },
        { title: 'المراقبة الذكية', text: 'تصميم أنظمة الكاميرات للمنشآت وتركيبها وربطها بأنظمة التحكم في الدخول.' },
      ],
    },
    groups: {
      h2: { text: 'ما نقدمه في كل طبقة', acc: 'كل طبقة' },
      items: [
        {
          title: 'الشبكات',
          items: ['تصميم وتخطيط شبكات الشركات والمكاتب', 'تركيب وإدارة شبكات LAN وWAN', 'شبكات واي فاي للمنشآت', 'توريد وتركيب معدات Cisco وAruba وMikroTik', 'جدران الحماية وVPN وSD-WAN', 'مراقبة الشبكة وأدائها'],
        },
        {
          title: 'مراكز البيانات',
          items: ['تصميم وبناء مراكز بيانات داخلية', 'غرف الخوادم والخزائن (Racks)', 'التبريد وإدارة الطاقة وأنظمة UPS', 'الأمن المادي والمراقبة', 'استشارات التصميم وفق مستويات Tier'],
        },
        {
          title: 'الاستضافة',
          items: ['استضافة مشتركة', 'خوادم افتراضية (VPS)', 'خوادم مخصصة', 'استضافة سحابية مرنة', 'استضافة في مراكز بيانات إقليمية مع مراعاة متطلبات حماية البيانات', 'نطاقات سنوية وشهادات SSL', 'نسخ احتياطي مجدول'],
        },
        {
          title: 'الخدمات السحابية',
          items: ['إعداد بنية Microsoft Azure', 'إعداد بنية Amazon Web Services', 'إعداد Google Cloud Platform', 'إدارة شهرية: مراقبة ونسخ احتياطي وضبط للتكلفة', 'استشارات الترحيل إلى السحابة', 'البنية الهجينة', 'خطط التعافي من الكوارث', 'مراجعة الفواتير السحابية لخفض التكلفة (FinOps)'],
        },
        {
          title: 'المراقبة الذكية',
          items: ['تصميم أنظمة الكاميرات للمنشآت', 'كاميرات IP وHD وكاميرات بتحليلات ذكية', 'أنظمة التسجيل والتخزين NVR وDVR', 'تحليلات مثل عدّ الأشخاص ورصد الحوادث', 'الربط بأنظمة التحكم في الدخول', 'المشاهدة عن بُعد من الجوال', 'تصميم مع مراعاة ضوابط الهيئة الوطنية للأمن السيبراني'],
        },
      ],
    },
    faq: {
      h2: { text: 'أسئلة عن البنية التحتية والسحابة', acc: 'البنية التحتية' },
      items: [
        { q: 'هل أنتم شركاء معتمدون لدى Microsoft أو AWS أو Cisco؟', a: 'نعمل على هذه المنصات والمعدات، ونختار ما يناسب حالتك. إن كانت الشراكة الرسمية شرطاً في مشروعك أو مناقصتك، اسألنا في الجلسة ونوضح لك وضعنا الحالي بدقة.' },
        { q: 'أين تُستضاف بياناتنا؟', a: 'نختار موقع الاستضافة معك حسب طبيعة بياناتك، مع مراعاة متطلبات نظام حماية البيانات الشخصية. ونوضح لك قبل البدء أين تُحفظ البيانات ومن يصل إليها.' },
        { q: 'هل تعملون في مقرنا أم عن بُعد؟', a: 'الشبكات والكاميرات وغرف الخوادم تحتاج عملاً في الموقع. أما الإعداد السحابي والإدارة الشهرية فتتم غالباً عن بُعد.' },
        { q: 'هل تتولون الإدارة بعد التركيب؟', a: 'يمكن ذلك عبر إدارة شهرية للموارد السحابية ومراقبة الشبكة، أو نسلّم البنية موثقة لفريقك التقني.' },
        { q: 'هل تراعي أنظمة المراقبة المتطلبات التنظيمية؟', a: 'نصمم أنظمة المراقبة مع مراعاة ضوابط الهيئة الوطنية للأمن السيبراني ونظام حماية البيانات الشخصية. اعتماد المنشأة نفسها مسؤولية الجهة المالكة، ونجهز لك التوثيق الفني الذي تحتاجه.' },
        { q: 'كيف تُسعَّر خدمات البنية التحتية؟', a: 'لا نعرض الأسعار على الموقع. نحدد التكلفة بعد معاينة الموقع أو مراجعة بيئتك الحالية، وتصلك في عرض مكتوب.' },
        { q: 'من أين نبدأ؟', a: 'اكتب لنا على واتساب ما لديك الآن وأين يتعطل. نرد خلال ٤ ساعات عمل لنحدد موعد جلسة التخطيط، ثم نعاين موقعك أو نراجع بيئتك الحالية قبل أن نرسل لك التكلفة في عرض مكتوب.' },
      ],
    },
    related: ['erp', 'automation', 'web'],
    close: {
      h2: { text: 'ما الذي يتعطل في بنيتك التحتية؟', acc: 'بنيتك التحتية' },
      text: 'اكتب لنا على واتساب ما لديك الآن وأين يتعطل: الشبكة، أو الخادم، أو الاستضافة، أو الكاميرات. نرد خلال ٤ ساعات عمل لنحدد موعد جلسة التخطيط.',
    },
  },
  en: {
    id: 'cloud',
    slug: 'it-cloud',
    meta: {
      title: 'IT Infrastructure and Cloud Services | LUBB Integrated',
      description:
        'Network dropping, server down, nobody owns the fix? In Riyadh we design networks, server rooms, hosting, Azure, AWS, Google Cloud and CCTV, with one team.',
    },
    name: 'Cloud and IT',
    hero: {
      h1: { text: 'Networks, servers and cloud run by one team', acc: 'one team' },
      lead: 'The office internet drops, the server goes down at the worst moment, and every vendor points at the next one. We design your office network, fit out your server room, and set up your cloud, hosting and CCTV, with one team that knows your systems from the website down to the server.',
      secondary: { label: 'What we build', href: '#offer' },
    },
    pain: {
      h2: { text: 'Scattered infrastructure turns every fault into a crisis', acc: 'every fault' },
      text: 'A network put in by one contractor, hosting with another provider, cameras from a third, and the passwords with an employee who has since left. Nobody holds the whole picture, so when something stops, the calls between vendors begin and your work stops with them. We design the infrastructure as one layer, documented and known to one team.',
    },
    offer: {
      h2: { text: 'Five layers of infrastructure', acc: 'Five layers' },
      items: [
        { title: 'Networks', text: 'Office and company networks designed, installed and managed, with network security.' },
        { title: 'Data centres and server rooms', text: 'Server rooms, racks, cooling and backup power, fitted out.' },
        { title: 'Hosting', text: 'From virtual to dedicated servers, with domains, SSL certificates and backups.' },
        { title: 'Cloud services', text: 'Azure, AWS and Google Cloud set up and managed monthly, and migration from what you run today.' },
        { title: 'Smart surveillance', text: 'Camera systems designed, installed and connected to access control.' },
      ],
    },
    groups: {
      h2: { text: 'What we deliver in each layer', acc: 'each layer' },
      items: [
        {
          title: 'Networks',
          items: ['Company and office network design and planning', 'LAN and WAN installation and management', 'Business-grade Wi-Fi', 'Supply and installation of Cisco, Aruba and MikroTik equipment', 'Firewalls, VPN and SD-WAN', 'Network monitoring and performance'],
        },
        {
          title: 'Data centres',
          items: ['On-premise data centre design and build', 'Server rooms and racks', 'Cooling, power management and UPS', 'Physical security and monitoring', 'Design consulting against Tier levels'],
        },
        {
          title: 'Hosting',
          items: ['Shared hosting', 'Virtual private servers (VPS)', 'Dedicated servers', 'Flexible cloud hosting', 'Hosting in regional data centres with data protection requirements in mind', 'Annual domains and SSL certificates', 'Scheduled backups'],
        },
        {
          title: 'Cloud',
          items: ['Microsoft Azure setup', 'Amazon Web Services setup', 'Google Cloud Platform setup', 'Monthly management: monitoring, backups and cost control', 'Cloud migration consulting', 'Hybrid cloud', 'Disaster recovery plans', 'Cloud bill reviews to cut cost (FinOps)'],
        },
        {
          title: 'Smart surveillance',
          items: ['Camera system design for facilities', 'IP, HD and analytics-enabled cameras', 'NVR and DVR recording and storage', 'Analytics such as people counting and incident detection', 'Integration with access control', 'Remote viewing from mobile', 'Designed with NCA controls in mind'],
        },
      ],
    },
    faq: {
      h2: { text: 'Questions about infrastructure and cloud', acc: 'infrastructure and cloud' },
      items: [
        { q: 'Are you an official Microsoft, AWS or Cisco partner?', a: 'We work on these platforms and this equipment, and choose what fits your case. If a formal partnership is a requirement for your project or tender, ask us in the session and we will tell you exactly where we stand.' },
        { q: 'Where is our data hosted?', a: 'We choose the hosting location with you based on the nature of your data, with PDPL requirements in mind. Before we start, we show you where data is stored and who can reach it.' },
        { q: 'Do you work on site or remotely?', a: 'Networks, cameras and server rooms need work on site. Cloud setup and monthly management are mostly done remotely.' },
        { q: 'Do you manage things after installation?', a: 'We can, through monthly cloud management and network monitoring, or we hand the infrastructure over to your IT team, documented.' },
        { q: 'Do your surveillance systems meet regulatory requirements?', a: 'We design surveillance systems with NCA controls and PDPL in mind. Approval of the facility itself rests with its owner, and we prepare the technical documentation you need.' },
        { q: 'How is infrastructure work priced?', a: 'We do not publish prices. We price after a site visit or a review of your current setup, and send the cost in a written proposal.' },
        { q: 'Where do we start?', a: 'Tell us on WhatsApp what you run today and where it breaks. We reply within 4 business hours to set up a planning session, then visit your site or review your current setup before we send the cost in a written proposal.' },
      ],
    },
    related: ['erp', 'automation', 'web'],
    close: {
      h2: { text: 'What keeps breaking in your infrastructure?', acc: 'infrastructure' },
      text: 'Tell us on WhatsApp what you run today and where it breaks: the network, the server, hosting or cameras. We reply within 4 business hours to set up a planning session.',
    },
  },
};
