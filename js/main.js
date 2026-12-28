/* ==========================================================================
   Ahmed M Elngar — TEST portfolio variant (script)
   --------------------------------------------------------------------------
   Loaded with `defer` from index.html, so the DOM is ready when this runs.
   (The only inline script in index.html is the tiny early-theme snippet.)

   Layout of this file:
     1. DATA — I18N (EN/AR text), PROJECTS, CERTS, SKILLS, SERVICES,
        EXPERIENCE, TOOLBOX, TIMELINE, MARQUEE. Edit content there;
        keep EN and AR in parity.
     2. LOGIC — rendering, language (EN/AR + RTL), theme, menu, preloader,
        project showcase overlay, certificate rows + lightbox, accordions,
        toolbox tabs, service-row activation, contact form (WhatsApp).
   Image paths are relative to index.html (assets/images/...).
   ========================================================================== */
(function(){
"use strict";
var lang = "en";
function L(en, ar){ return lang === "ar" ? ar : en; }
var $ = function(id){ return document.getElementById(id); };
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ================= DATA 1: i18n — every EN/AR string ================= */
var I18N = {
en:{
  brandName:"Ahmed M Elngar", navCta:"Start a project",
  navHome:"Home", navProjects:"Projects", navAbout:"About", navServices:"What I build",
  navJourney:"Journey", navCerts:"Certificates", navContact:"Contact",
  avail:"Open to junior Flutter roles, internships & app projects",
  availShort:"Available for junior Flutter roles",
  locCairo:"Cairo, Egypt",
  heroRole:"Junior Flutter Developer",
  heroLede:"Clean user flows, solid state management with <strong>BLoC/Cubit</strong>, and real data behind every screen — for <strong>Android &amp; iOS</strong> from one Flutter codebase. Three working apps below, shown with their real screens.",
  ctaJourney:"See the real app screens", ctaCv:"Download CV",
  projBadge:"My Work", projTitleA:"My", projTitleB:"Projects",
  projSub:"A collection of mobile applications I’ve built with passion and creativity.",
  projFilterAll:"All", projFilterMobile:"Mobile Apps",
  viewProject:"View Project", viewCode:"View the code on GitHub",
  showClose:"Close project", showPrev:"Previous screen", showNext:"Next screen",
  prev:"Back", next:"Next screen",
  aboutEyebrow:"ABOUT",
  manifesto:"I build mobile apps<br/>that feel <em>simple</em> —<br/>even when the work<br/>behind them isn’t.",
  aboutP1:"I’m a Flutter developer and a Business Information Systems student at Modern Academy Maadi (Class of 2027). I care about the part users actually feel: a clear flow, screens that respond instantly, and states that never leave them guessing.",
  aboutP2:"Underneath, I keep things structured — BLoC/Cubit for predictable state, Firebase and SQLite for real data, and layouts that hold up on real Android and iOS sizes. Everything on this page is work I built and can walk you through.",
  skillTitleA:"A mobile-only", skillTitleB:"toolkit",
  skillSub:"Everything here is used inside the three apps above — nothing listed for decoration.",
  servEyebrow:"SERVICES", servTitleA:"What I", servTitleB:"build",
  servSub:"From the first user flow to a polished build — the same order I followed on StyliQ, Metro App and FitLife.",
  workWith:"I work with",
  journeyEyebrow:"JOURNEY", journeyTitleA:"College, training", journeyTitleB:"& tools",
  jmCollege:"COLLEGE", jmCollegeSub:"Business Information Systems (BIS) · Class of 2027",
  jmLocation:"LOCATION", jmLocSub:"Maadi — studying & building here",
  jmFocus:"FOCUS", toolsWord:"tools I reach for",
  expDone:"Completed", expOngoing:"Ongoing",
  expChallenge:"CHALLENGE", expAction:"ACTION", expResult:"RESULT",
  availableWord:"Available",
  availableSub:"Open to junior Flutter roles, internships and freelance app projects — while finishing my BIS degree (Class of 2027).",
  credEyebrow:"CREDENTIALS", credTitleA:"Certifi", credTitleB:"cates",
  credSub:"Verified credentials only. Tap a row to preview the certificate, tap the image to see it full-screen.",
  certOpenHint:"Open full-screen", certClose:"Close certificate",
  certPrev:"Previous certificate", certNext:"Next certificate",
  contactEyebrow:"CONTACT",
  contactTitle:"Have an app to build,<br/>or a Flutter seat <em>to fill?</em>",
  contactSub:"I’m open to junior Flutter roles, internships and freelance app projects. The fastest way to reach me is WhatsApp.",
  cardEmail:"Email",
  formName:"Your name", formNamePh:"e.g. Sara from Acme",
  formEmail:"Your email", formMsg:"Message",
  formMsgPh:"Tell me about the app, the role, or the internship…",
  formSend:"Send via WhatsApp",
  formNote:"This opens WhatsApp with your message prefilled — nothing is sent or stored by this site.",
  formHello:"Hi Ahmed, I’m {name}.",
  footRole:"Junior Flutter Developer, Cairo",
  footNote:"Built around one idea: show the app, not just the résumé.",
  footSections:"SECTIONS", footElsewhere:"ELSEWHERE", backTop:"Back to top",
  menuOpen:"Open menu", menuClose:"Close menu"
},
ar:{
  brandName:"أحمد النجار", navCta:"ابدأ مشروعًا",
  navHome:"الرئيسية", navProjects:"المشاريع", navAbout:"نبذة عني", navServices:"ماذا أبني",
  navJourney:"الرحلة", navCerts:"الشهادات", navContact:"تواصل",
  avail:"متاح لوظائف Flutter للمبتدئين، وتدريب، ومشاريع تطبيقات",
  availShort:"متاح لوظائف Flutter للمبتدئين",
  locCairo:"القاهرة، مصر",
  heroRole:"Junior Flutter Developer",
  heroLede:"تجربة استخدام واضحة، وإدارة حالة منظمة بـ <strong>BLoC/Cubit</strong>، وبيانات حقيقية ورا كل شاشة — لـ <strong>Android &amp; iOS</strong> من كود Flutter واحد. تحت هتلاقي تلات تطبيقات شغالة، معروضة بشاشاتها الحقيقية.",
  ctaJourney:"شوف شاشات التطبيقات الحقيقية", ctaCv:"تنزيل الـCV",
  projBadge:"أعمالي", projTitleA:"أبرز", projTitleB:"المشاريع",
  projSub:"مجموعة تطبيقات موبايل بنيتها بشغف وإبداع.",
  projFilterAll:"الكل", projFilterMobile:"تطبيقات موبايل",
  viewProject:"شوف المشروع", viewCode:"شوف الكود على GitHub",
  showClose:"اقفل المشروع", showPrev:"الشاشة اللي قبلها", showNext:"الشاشة اللي بعدها",
  prev:"رجوع", next:"الشاشة اللي بعدها",
  aboutEyebrow:"نبذة عني",
  manifesto:"أبني تطبيقات موبايل<br/>تبان <em>بسيطة</em> —<br/>حتى لو الشغل اللي<br/>وراها مش بسيط.",
  aboutP1:"أنا مطوّر Flutter وطالب نظم معلومات الأعمال في Modern Academy Maadi (خريج 2027). بهتم بالجزء اللي المستخدم بيحس بيه فعلًا: رحلة واضحة، وشاشات تستجيب فورًا، وحالات ما تسيبش المستخدم محتار.",
  aboutP2:"وتحت الغطا، الشغل منظّم — BLoC/Cubit لحالة متوقعة، وFirebase وSQLite لبيانات حقيقية، وتخطيطات تثبت على مقاسات Android وiOS الحقيقية. كل اللي في الصفحة دي شغل بنيته بنفسي وأقدر أمشي معاك فيه خطوة بخطوة.",
  skillTitleA:"أدوات", skillTitleB:"موبايل بس",
  skillSub:"كل اللي هنا مستخدم فعليًا جوه التلات تطبيقات اللي فوق — مفيش حاجة محطوطة للزينة.",
  servEyebrow:"خدماتي", servTitleA:"ماذا", servTitleB:"أبني",
  servSub:"من أول رحلة مستخدم لنسخة جاهزة ومصقولة — نفس الترتيب اللي مشيت بيه في StyliQ وMetro App وFitLife.",
  workWith:"أعمل بـ",
  journeyEyebrow:"الرحلة", journeyTitleA:"الكلية والتدريب", journeyTitleB:"والأدوات",
  jmCollege:"الكلية", jmCollegeSub:"نظم معلومات الأعمال (BIS) · خريج 2027",
  jmLocation:"المكان", jmLocSub:"المعادي — بدرس وببني هنا",
  jmFocus:"التركيز", toolsWord:"أدوات بعتمد عليها",
  expDone:"مكتمل", expOngoing:"جارٍ",
  expChallenge:"التحدي", expAction:"الإجراء", expResult:"النتيجة",
  availableWord:"متاح",
  availableSub:"متاح لوظائف Flutter للمبتدئين، وتدريب، ومشاريع تطبيقات فريلانس — وأنا بكمّل بكالوريوس نظم معلومات الأعمال (خريج 2027).",
  credEyebrow:"الاعتمادات", credTitleA:"الشهادات", credTitleB:"",
  credSub:"شهادات موثقة فقط. دوس على أي صف لمعاينة الشهادة، ودوس على الصورة عشان تشوفها بملء الشاشة.",
  certOpenHint:"افتح بملء الشاشة", certClose:"اقفل الشهادة",
  certPrev:"الشهادة اللي قبلها", certNext:"الشهادة اللي بعدها",
  contactEyebrow:"تواصل",
  contactTitle:"عندك تطبيق يتبني،<br/>أو مكان فاضي <em>لمطوّر Flutter؟</em>",
  contactSub:"متاح لوظائف Flutter للمبتدئين، وتدريب، ومشاريع تطبيقات فريلانس. أسرع طريقة توصلي بيها هي WhatsApp.",
  cardEmail:"Email",
  formName:"اسمك", formNamePh:"مثال: سارة من شركة كذا",
  formEmail:"بريدك الإلكتروني", formMsg:"الرسالة",
  formMsgPh:"احكيلي عن التطبيق، أو الوظيفة، أو التدريب…",
  formSend:"ابعت عبر WhatsApp",
  formNote:"ده بيفتح WhatsApp ورسالتك جاهزة فيه — الموقع نفسه مش بيبعت ولا بيخزّن أي حاجة.",
  formHello:"أهلًا أحمد، أنا {name}.",
  footRole:"Junior Flutter Developer, Cairo",
  footNote:"الموقع مبني على فكرة واحدة: اعرض التطبيق، مش السيرة الذاتية بس.",
  footSections:"الأقسام", footElsewhere:"روابط أخرى", backTop:"ارجع لفوق",
  menuOpen:"افتح القائمة", menuClose:"اقفل القائمة"
}};

/* ================= DATA 2: projects (real prepared screens) ================= */
var PROJECTS = [
{
  id:"styliq", name:"StyliQ", color:"#b7791f",
  tag:{en:"Digital Wardrobe & AI Stylist", ar:"Digital Wardrobe & AI Stylist"},
  desc:{en:"A team graduation app that turns your real wardrobe into a digital one — catalogue what you own, then get outfit suggestions built from your own clothes.",
        ar:"تطبيق تخرج جماعي بيحوّل دولابك الحقيقي لدولاب رقمي — تسجّل اللي عندك، وتاخد اقتراحات أطقم مبنية من هدومك انت."},
  stack:["Flutter","Dart","BLoC / Cubit","NoSQL local storage"],
  role:{en:"<strong>My role:</strong> Flutter developer — the full UI across 33 screens and the data-storage layer.",
        ar:"<strong>دوري:</strong> مطوّر Flutter — الواجهة كاملة عبر ٣٣ شاشة، وطبقة تخزين البيانات."},
  github:"https://github.com/ahmedelngar2005-alt/StyliQ",
  steps:[
    { img:"assets/images/styliq-1.webp",
      cap:{en:"Screen 1 · Welcome", ar:"الشاشة ١ · الترحيب"},
      alt:{en:"StyliQ welcome screen: Discover Your Personal Style, with a Get Started button",
           ar:"شاشة ترحيب StyliQ: اكتشف ستايلك الشخصي، مع زر البدء"},
      t:{en:"Welcome: discover your style", ar:"الترحيب: اكتشف ستايلك"},
      b:{en:"The app opens style-first — pick a look and start. This is the first of 33 screens in the graduation build.",
         ar:"التطبيق بيفتح بالستايل أول حاجة — اختار لوك وابدأ. دي أول شاشة من ٣٣ شاشة في مشروع التخرج."} },
    { img:"assets/images/styliq-2.webp",
      cap:{en:"Screen 2 · Home", ar:"الشاشة ٢ · الرئيسية"},
      alt:{en:"StyliQ home screen: daily outfit with 92% palette match, 124 garments indexed, wardrobe studio shortcuts",
           ar:"شاشة StyliQ الرئيسية: طقم اليوم بتطابق ألوان ٩٢٪، و١٢٤ قطعة متسجلة، واختصارات استوديو الدولاب"},
      t:{en:"Home: today's look, matched", ar:"الرئيسية: لوك النهاردة، متطابق"},
      b:{en:"The daily look up front with a palette-match score, the indexed wardrobe count, and quick access to My Wardrobe and the AI Stylist.",
         ar:"لوك اليوم في المقدمة مع درجة تطابق الألوان، وعدد القطع المتسجلة، ووصول سريع لدولابك وAI Stylist."} },
    { img:"assets/images/styliq-3.webp",
      cap:{en:"Screen 3 · My Wardrobe", ar:"الشاشة ٣ · دولابي"},
      alt:{en:"StyliQ My Wardrobe screen: search garments, colours and fabrics, category filters and curated pieces",
           ar:"شاشة دولابي في StyliQ: بحث بالقطع والألوان والخامات، وفلاتر تصنيفات وقطع مختارة"},
      t:{en:"My Wardrobe: every piece, catalogued", ar:"دولابي: كل قطعة متسجلة"},
      b:{en:"Browse the whole wardrobe by category — outerwear, tops, bottoms, bags — with search across garments, colours and fabrics.",
         ar:"اتصفح الدولاب كله بالتصنيف — جاكيتات، بلوزات، بنطلونات، شنط — مع بحث بالقطع والألوان والخامات."} },
    { img:"assets/images/styliq-4.webp",
      cap:{en:"Screen 4 · AI Stylist", ar:"الشاشة ٤ · AI Stylist"},
      alt:{en:"StyliQ AI Stylist screen: weather-aware curated outfit suggestion with a 98% wardrobe harmony score",
           ar:"شاشة المنسّق الذكي في StyliQ: اقتراح طقم واعي بالطقس مع درجة تناسق دولاب ٩٨٪"},
      t:{en:"AI Stylist: weather-aware outfits", ar:"AI Stylist: أطقم واعية بالطقس"},
      b:{en:"Suggestions account for the weather and score how well pieces harmonise. Under the hood, BLoC/Cubit and local NoSQL storage keep all 33 screens consistent — and working offline.",
         ar:"الاقتراحات بتحسب حساب الطقس وبتقيّم تناسق القطع. وتحت الغطا، BLoC/Cubit وتخزين NoSQL المحلي بيخلوا الـ٣٣ شاشة متناسقة — وشغالة من غير نت."} }
  ]
},
{
  id:"metro", name:"MASAR", color:"#d64545",
  tag:{en:"Cairo Metro route-planning, made easier", ar:"تخطيط رحلات مترو القاهرة بسهولة"},
  desc:{en:"Plan a Cairo Metro trip in seconds: pick your stations, see the route, the ticket price and how long the ride takes — or let GPS find your nearest station.",
        ar:"خطط رحلة مترو القاهرة في ثواني: اختار المحطات، وشوف الطريق وسعر التذكرة ومدة الرحلة — أو خلي الـGPS يلاقيلك أقرب محطة."},
  stack:["Flutter","Dart","GPS nearest station","Line network data"],
  role:{en:"<strong>My role:</strong> built the full app — station data, route logic and interface.",
        ar:"<strong>دوري:</strong> بنيت التطبيق كامل — بيانات المحطات، منطق الطريق، والواجهة."},
  github:"https://github.com/azronvexar-del/masar",
  steps:[
    { img:"assets/images/metro-1.webp",
      cap:{en:"Screen 1 · Home", ar:"الشاشة ١ · الرئيسية"},
      alt:{en:"Cairo Metro home screen: select start and destination stations, find route and fares, or find the nearest station by GPS",
           ar:"شاشة مترو القاهرة الرئيسية: اختار محطة البداية والوصول، أو ابحث عن الطريق والأجرة، أو أقرب محطة بالـGPS"},
      t:{en:"Home: pick your stations", ar:"الرئيسية: اختار محطاتك"},
      b:{en:"Start and destination up front, one button for route and fares — and a GPS shortcut to the nearest station when you don't know where you are.",
         ar:"محطة البداية والوصول في المقدمة، وزر واحد للطريق والأجرة — واختصار GPS لأقرب محطة لما متبقاش عارف انت فين."} },
    { img:"assets/images/metro-2.webp",
      cap:{en:"Screen 2 · Route Summary", ar:"الشاشة ٢ · ملخص الطريق"},
      alt:{en:"Cairo Metro route summary: 8 minutes, 10 EGP ticket, one transfer at Sadat, station by station steps",
           ar:"ملخص طريق مترو القاهرة: ٨ دقائق، تذكرة ١٠ جنيه، تبديلة واحدة في السادات، وخطوات محطة بمحطة"},
      t:{en:"Route summary: time, fare, transfers", ar:"ملخص الطريق: الوقت والأجرة والتبديلات"},
      b:{en:"The full picture in one view — duration, ticket price, number of transfers, and every station step including where to change lines.",
         ar:"الصورة كاملة في عرض واحد — المدة، سعر التذكرة، عدد التبديلات، وكل محطة في الطريق بما فيها مكان تبديل الخط."} },
    { img:"assets/images/metro-3.webp",
      cap:{en:"Screen 3 · Network Lines", ar:"الشاشة ٣ · خطوط الشبكة"},
      alt:{en:"Cairo Metro network lines screen: browse every station on Line 1, Line 2 and Line 3",
           ar:"شاشة خطوط شبكة مترو القاهرة: تصفح كل محطات الخط الأول والتاني والتالت"},
      t:{en:"Network lines: every station", ar:"خطوط الشبكة: كل المحطات"},
      b:{en:"Browse all three lines station by station, and set any station as your start or destination straight from the list.",
         ar:"اتصفح الخطوط التلاتة محطة بمحطة، وحدد أي محطة كبداية أو وصول من القايمة على طول."} },
    { img:"assets/images/metro-4.webp",
      cap:{en:"Screen 4 · Nearest Station", ar:"الشاشة ٤ · أقرب محطة"},
      alt:{en:"Cairo Metro nearest station screen: GPS found Maadi station 640 metres away, set as start or end, or open in Maps",
           ar:"شاشة أقرب محطة في مترو القاهرة: الـGPS لقى محطة المعادي على بعد ٦٤٠ متر، حددها بداية أو نهاية أو افتحها في الخرائط"},
      t:{en:"Nearest station, by GPS", ar:"أقرب محطة، بالـGPS"},
      b:{en:"Location does the work: the closest station with its distance, ready to set as start or end — or open in Maps for walking directions.",
         ar:"الموقع بيعمل الشغل: أقرب محطة بمسافتها، جاهزة تتحدد بداية أو نهاية — أو تتفتح في الخرائط لاتجاهات المشي."} }
  ]
},
{
  id:"fitlife", name:"FitLife", color:"#5b9a1e",
  tag:{en:"Fitness & Nutrition App", ar:"تطبيق لياقة وتغذية"},
  desc:{en:"Workouts, calories and nutrition in one daily loop — see today's goal, follow a workout, log your food, and watch the week add up.",
        ar:"تمارين وسعرات وتغذية في روتين يومي واحد — شوف هدف النهاردة، امشِ على تمرين، سجّل أكلك، وشوف الأسبوع بيتراكم."},
  stack:["Flutter","Dart","Workouts","Nutrition tracking","Arabic & English"],
  role:{en:"<strong>My role:</strong> built the full app — workout flows, calorie and nutrition tracking.",
        ar:"<strong>دوري:</strong> بنيت التطبيق كامل — رحلات التمرين، وتتبع السعرات والتغذية."},
  github:"https://github.com/ahmedelngar2005-alt/Fitlife-App",
  steps:[
    { img:"assets/images/fit-1.webp",
      cap:{en:"Screen 1 · Dashboard", ar:"الشاشة ١ · لوحة اليوم"},
      alt:{en:"FitLife dashboard: energy balance ring, macros, water, weight and today's workout at a glance",
           ar:"لوحة FitLife: دايرة توازن الطاقة، والماكروز، والمياه، والوزن، وتمرين النهاردة بنظرة واحدة"},
      t:{en:"Dashboard: today at a glance", ar:"لوحة اليوم: النهاردة بنظرة واحدة"},
      b:{en:"Calories left, macros, water, weight and today's workout — the whole day on the first screen, so progress is never invisible.",
         ar:"السعرات اللي فاضلة، والماكروز، والمياه، والوزن، وتمرين النهاردة — اليوم كله في أول شاشة، فالتقدم عمره ما بيختفي."} },
    { img:"assets/images/fit-2.webp",
      cap:{en:"Screen 2 · Workouts", ar:"الشاشة ٢ · التمارين"},
      alt:{en:"FitLife workout plans: Push Day chest and triceps focus, with every exercise, sets, reps and rest",
           ar:"خطط تمارين FitLife: يوم دفع للصدر والترايسبس، مع كل تمرين والمجموعات والتكرارات والراحة"},
      t:{en:"Workouts: the daily split", ar:"التمارين: تقسيمة اليوم"},
      b:{en:"Each day's split with every exercise, sets, reps and rest laid out — follow it top to bottom, no notebook needed.",
         ar:"تقسيمة كل يوم بكل تمرين والمجموعات والتكرارات والراحة — امشِ عليها من فوق لتحت، من غير ما تحتاج نوتة."} },
    { img:"assets/images/fit-3.webp",
      cap:{en:"Screen 3 · Nutrition", ar:"الشاشة ٣ · التغذية"},
      alt:{en:"FitLife nutrition screen: daily fuel, macros and a food diary by meal",
           ar:"شاشة تغذية FitLife: وقود اليوم، والماكروز، ويوميات أكل بالوجبة"},
      t:{en:"Nutrition: food becomes numbers", ar:"التغذية: الأكل بيتحول لأرقام"},
      b:{en:"Daily fuel against the goal, protein, carbs and fats tracked, and a food diary meal by meal — logging updates the dashboard instantly.",
         ar:"وقود اليوم قصاد الهدف، وبروتين وكارب ودهون متتبعة، ويوميات أكل وجبة بوجبة — والتسجيل بيحدّث اللوحة فورًا."} },
    { img:"assets/images/fit-4.webp",
      cap:{en:"Screen 4 · Progress", ar:"الشاشة ٤ · التقدم"},
      alt:{en:"FitLife progress screen: weight curve, streak and body measurements",
           ar:"شاشة تقدم FitLife: منحنى الوزن، والسلسلة، وقياسات الجسم"},
      t:{en:"Progress: the week adds up", ar:"التقدم: الأسبوع بيتراكم"},
      b:{en:"Weight curve from start to target, the current streak, and body measurements — consistency, the thing that changes bodies, made visible.",
         ar:"منحنى الوزن من البداية للهدف، والسلسلة الحالية، وقياسات الجسم — الاستمرارية، الحاجة اللي بتغيّر الجسم، باينة قدامك."} }
  ]
}
];

/* ================= DATA 3: certificates (all six, real images) ================= */
var CERTS = [
  { img:"assets/images/cert-iti-flutter.webp",
    title:{en:"Cross-Platform Mobile App Development with Flutter", ar:"تطوير تطبيقات الموبايل متعددة المنصات بـ Flutter"},
    issuer:{en:"Information Technology Institute (ITI) · 102 hours", ar:"معهد تكنولوجيا المعلومات (ITI) · 102 ساعة"},
    date:{en:"20 Sep – 10 Oct 2026", ar:"20 سبتمبر – 10 أكتوبر 2026"},
    detail:{en:"102 hours of cross-platform Flutter training at ITI.", ar:"102 ساعة تدريب Flutter متعدد المنصات في ITI."} },
  { img:"assets/images/cert-hady-heikal.webp",
    title:{en:"Flutter Mobile App Development", ar:"تطوير تطبيقات الموبايل بـ Flutter"},
    issuer:{en:"Certificate of Completion · Eng. Hady Heikal · 30 hours", ar:"شهادة إتمام · م. هادي هيكل · 30 ساعة"},
    date:{en:"3 Sep 2026", ar:"3 سبتمبر 2026"},
    detail:{en:"Certificate of Completion · 30 hours with Eng. Hady Heikal.", ar:"شهادة إتمام · 30 ساعة مع م. هادي هيكل."} },
  { img:"assets/images/cert-eg24-flutter.webp",
    title:{en:"Flutter & Dart Course", ar:"كورس Flutter & Dart"},
    issuer:{en:"Egypt Academy 24 (EG-24)", ar:"Egypt Academy 24 (EG-24)"},
    date:{en:"4 Sep 2026", ar:"4 سبتمبر 2026"},
    detail:{en:"Verification No. 398C397DCAA1 · Egypt Academy 24 (EG-24).", ar:"رقم التحقق 398C397DCAA1 · Egypt Academy 24 (EG-24)."} },
  { img:"assets/images/cert-orbscope.webp",
    title:{en:"Cross-Platform Mobile App Developer", ar:"مطوّر تطبيقات موبايل متعددة المنصات"},
    issuer:{en:"OrbScope Academy · Certificate of Appreciation", ar:"OrbScope Academy · شهادة تقدير"},
    date:{en:"Certificate of Appreciation", ar:"شهادة تقدير"},
    detail:{en:"Certificate of Appreciation from OrbScope Academy.", ar:"شهادة تقدير من OrbScope Academy."} },
  { img:"assets/images/cert-excel-access.webp",
    title:{en:"Excel 2019 & Access 2019", ar:"Excel 2019 & Access 2019"},
    issuer:{en:"Microsoft Egypt · Ministry of Youth & Sports", ar:"Microsoft Egypt · وزارة الشباب والرياضة"},
    date:{en:"2 – 6 Feb 2025", ar:"2 – 6 فبراير 2025"},
    detail:{en:"Excel 2019 & Access 2019 · Microsoft Egypt.", ar:"Excel 2019 وAccess 2019 · Microsoft Egypt."} },
  { img:"assets/images/cert-office-2019.webp",
    title:{en:"Word, PowerPoint, Windows 10, Outlook 2019 & Internet", ar:"Word, PowerPoint, Windows 10, Outlook 2019 & Internet"},
    issuer:{en:"Microsoft Egypt · Ministry of Youth & Sports", ar:"Microsoft Egypt · وزارة الشباب والرياضة"},
    date:{en:"26 – 30 Jan 2025", ar:"26 – 30 يناير 2025"},
    detail:{en:"Word, PowerPoint, Windows 10, Outlook 2019 & Internet · Microsoft Egypt.", ar:"Word وPowerPoint وWindows 10 وOutlook 2019 والإنترنت · Microsoft Egypt."} }
];

/* ================= DATA 4: skill groups ================= */
var SKILLS = [
  { title:{en:"Flutter & Dart", ar:"Flutter & Dart"}, items:[
    { mark:"F", name:"Flutter", note:{en:"Android & iOS, one codebase", ar:"Android & iOS من كود واحد"} },
    { mark:"D", name:"Dart", note:{en:"app logic & UI", ar:"منطق التطبيق والواجهة"} },
    { mark:"◱", name:{en:"Responsive layouts", ar:"تخطيطات متجاوبة"}, note:{en:"real device sizes", ar:"مقاسات أجهزة حقيقية"} },
    { mark:"◈", name:{en:"UI implementation", ar:"تنفيذ الواجهات"}, note:{en:"designs into working screens", ar:"التصميم لشاشات شغالة"} }
  ]},
  { title:{en:"State & Data", ar:"الحالة والبيانات"}, items:[
    { mark:"B", name:"BLoC / Cubit", note:{en:"state management", ar:"إدارة الحالة"} },
    { mark:"Fb", name:"Firebase", note:{en:"auth & cloud data", ar:"تسجيل دخول وبيانات سحابية"} },
    { mark:"S", name:"SQLite", note:{en:"on-device storage", ar:"تخزين على الجهاز"} },
    { mark:"N", name:"NoSQL", note:{en:"local app data", ar:"بيانات محلية"} }
  ]},
  { title:{en:"UI & Responsive", ar:"الواجهة والتجاوب"}, items:[
    { mark:"✦", name:{en:"Clean user flows", ar:"رحلات مستخدم واضحة"}, note:{en:"fewest screens to the goal", ar:"أقل شاشات للهدف"} },
    { mark:"◐", name:{en:"Empty / loading / error", ar:"فاضي / تحميل / خطأ"}, note:{en:"every state handled", ar:"كل حالة متظبطة"} },
    { mark:"⬔", name:{en:"Real screens first", ar:"شاشات حقيقية أولًا"}, note:{en:"tested on real sizes", ar:"متجربة على مقاسات حقيقية"} },
    { mark:"Aa", name:{en:"Arabic & English", ar:"عربي وإنجليزي"}, note:{en:"RTL-ready interfaces", ar:"واجهات جاهزة للعربي"} }
  ]},
  { title:{en:"Tools", ar:"الأدوات"}, items:[
    { mark:"G", name:"Git", note:{en:"version control", ar:"إدارة النسخ"} },
    { mark:"A", name:"Android Studio", note:{en:"build & debug", ar:"بناء وتصحيح"} },
    { mark:"V", name:"VS Code", note:{en:"daily editor", ar:"المحرر اليومي"} },
    { mark:"F", name:"Figma", note:{en:"implementing designs", ar:"تنفيذ التصميمات"} }
  ]}
];

/* ================= DATA 5: services (his real process) ================= */
var SERVICES = [
  { icon:"flow",
    title:{en:"Understand the user flow", ar:"أفهم رحلة المستخدم"},
    desc:{en:"Map the journey before writing code: what the user opens the app for, and the fewest screens that get them there.",
          ar:"برسم الرحلة قبل ما أكتب كود: المستخدم بيفتح التطبيق ليه، وأقل عدد شاشات يوصّله لهدفه."},
    detail:{en:"USER FLOW · SCREENS MAP · MVP SCOPE", ar:"رحلة المستخدم · خريطة الشاشات · نطاق النسخة الأولى"} },
  { icon:"phone",
    title:{en:"Build the UI in Flutter", ar:"أبني الواجهة بـ Flutter"},
    desc:{en:"Turn designs into responsive Flutter screens that hold up on real Android and iOS sizes, not just the emulator.",
          ar:"أحوّل التصميم لشاشات Flutter متجاوبة تثبت على مقاسات Android وiOS الحقيقية، مش بس المحاكي."},
    detail:{en:"FLUTTER · DART · RESPONSIVE LAYOUTS", ar:"Flutter · Dart · تخطيطات متجاوبة"} },
  { icon:"data",
    title:{en:"Wire state & data", ar:"أربط الحالة والبيانات"},
    desc:{en:"BLoC/Cubit keeps state predictable; Firebase and SQLite keep data where the app needs it — synced or on-device.",
          ar:"BLoC/Cubit بيخلي الحالة متوقعة، وFirebase وSQLite بيحطوا البيانات في مكانها — متزامنة أو على الجهاز."},
    detail:{en:"BLoC/CUBIT · FIREBASE · SQLITE · NOSQL", ar:"BLoC/Cubit · Firebase · SQLite · NoSQL"} },
  { icon:"check",
    title:{en:"Test & polish", ar:"أختبر وألمّع"},
    desc:{en:"Run the full flow end to end, fix the awkward states — empty, loading, error — then ship a clean build.",
          ar:"أمشي في الرحلة كاملة من الأول للآخر، وأصلّح الحالات المحرجة — فاضي، تحميل، خطأ — وبعدين أطلع نسخة نظيفة."},
    detail:{en:"END-TO-END FLOWS · EDGE STATES · CLEAN BUILD", ar:"رحلات كاملة · حالات حدّية · نسخة نظيفة"} }
];

/* ================= DATA 6: experience accordion ================= */
var EXPERIENCE = [
  { logo:"assets/images/iti-logo.webp", logoAlt:"Information Technology Institute (ITI)",
    title:{en:"ITI Training", ar:"تدريب ITI"}, status:"done",
    sub:{en:"102 hours · cross-platform Flutter", ar:"102 ساعة · Flutter متعدد المنصات"},
    c:{en:"Turn a 102-hour cross-platform track into skills I could actually apply, not just theory.",
       ar:"أحوّل مسار 102 ساعة متعدد المنصات لمهارات أقدر أطبّقها فعلًا، مش مجرد نظرية."},
    a:{en:"Completed all 102 training hours and applied each concept in hands-on Flutter projects.",
       ar:"كمّلت الـ102 ساعة تدريب كلهم وطبّقت كل فكرة في مشاريع Flutter عملية."},
    r:{en:"Finished the track with practical projects and a solid foundation in building cross-platform mobile apps.",
       ar:"خلّصت المسار بمشاريع عملية وأساس قوي في بناء تطبيقات موبايل متعددة المنصات."} },
  { logo:"assets/images/depi-logo.webp", logoAlt:"Digital Egypt Pioneers Initiative (DEPI)",
    title:{en:"DEPI Training", ar:"تدريب DEPI"}, status:"ongoing",
    sub:{en:"Mobile app development with Flutter & Dart", ar:"تطوير تطبيقات الموبايل بـ Flutter وDart"},
    c:{en:"Go deeper into mobile app development with Flutter and Dart while keeping up with a structured training pace.",
       ar:"أتعمّق أكتر في تطوير تطبيقات الموبايل بـ Flutter وDart وأنا ماشي على إيقاع تدريب منظّم."},
    a:{en:"Taking part in DEPI training and practicing through real projects such as FitLife.",
       ar:"بشارك في تدريب DEPI وبتدرّب من خلال مشاريع حقيقية زي FitLife."},
    r:{en:"A growing project portfolio and stronger Flutter and Dart skills as the program continues.",
       ar:"بورتفوليو مشاريع بيكبر ومهارات Flutter وDart أقوى مع استمرار البرنامج."} }
];

/* ================= DATA 7: toolbox tabs ================= */
var TOOLBOX = {
  core:[
    { mark:"F", name:"Flutter", note:{en:"Android & iOS, one codebase", ar:"Android & iOS من كود واحد"}, level:"CORE" },
    { mark:"D", name:"Dart", note:{en:"app logic & UI", ar:"منطق التطبيق والواجهة"}, level:"CORE" },
    { mark:"B", name:"BLoC / Cubit", note:{en:"state management", ar:"إدارة الحالة"}, level:"DAILY" },
    { mark:"◱", name:{en:"Responsive layouts", ar:"تخطيطات متجاوبة"}, note:{en:"real device sizes", ar:"مقاسات أجهزة حقيقية"}, level:"DAILY" }
  ],
  data:[
    { mark:"Fb", name:"Firebase", note:{en:"auth & cloud data", ar:"تسجيل دخول وبيانات سحابية"}, level:"APPLIED" },
    { mark:"S", name:"SQLite", note:{en:"on-device storage", ar:"تخزين على الجهاز"}, level:"APPLIED" },
    { mark:"N", name:"NoSQL", note:{en:"local app data", ar:"بيانات محلية"}, level:"APPLIED" },
    { mark:"R", name:{en:"REST-ready structure", ar:"بنية جاهزة لـ REST"}, note:{en:"clean data layer", ar:"طبقة بيانات نظيفة"}, level:"APPLIED" }
  ],
  tools:[
    { mark:"G", name:"Git", note:{en:"version control", ar:"إدارة النسخ"}, level:"DAILY" },
    { mark:"A", name:"Android Studio", note:{en:"build & debug", ar:"بناء وتصحيح"}, level:"DAILY" },
    { mark:"V", name:"VS Code", note:{en:"daily editor", ar:"المحرر اليومي"}, level:"DAILY" },
    { mark:"F", name:"Figma", note:{en:"implementing designs", ar:"تنفيذ التصميمات"}, level:"APPLIED" }
  ]
};

/* ================= DATA 8: timeline (facts only) ================= */
var TIMELINE = [
  { year:"2025", items:[
    { en:"<strong>Microsoft Office certificates</strong> — Excel & Access 2019, Word, PowerPoint, Windows 10, Outlook 2019 & Internet (Microsoft Egypt).",
      ar:"<strong>شهادات Microsoft Office</strong> — Excel وAccess 2019، وWord وPowerPoint وWindows 10 وOutlook 2019 والإنترنت (Microsoft Egypt)." }
  ]},
  { year:"2026", items:[
    { en:"<strong>Flutter training, back to back</strong> — EG-24 Flutter & Dart course, 30 hours with Eng. Hady Heikal, and the 102-hour ITI cross-platform track.",
      ar:"<strong>تدريب Flutter ورا بعضه</strong> — كورس EG-24 في Flutter وDart، و30 ساعة مع م. هادي هيكل، ومسار ITI متعدد المنصات 102 ساعة." },
    { en:"<strong>DEPI training</strong> — going deeper into Flutter & Dart, practicing through real projects such as FitLife.",
      ar:"<strong>تدريب DEPI</strong> — تعمّق أكتر في Flutter وDart، وتدريب من خلال مشاريع حقيقية زي FitLife." },
    { en:"<strong>Three working apps</strong> — StyliQ, Metro App and FitLife, shown above with their real screens.",
      ar:"<strong>تلات تطبيقات شغالة</strong> — StyliQ وMetro App وFitLife، معروضة فوق بشاشاتها الحقيقية." }
  ]},
  { year:"2027", items:[
    { en:"<strong>BIS graduation</strong> — Bachelor of Business Information Systems, Modern Academy Maadi (Class of 2027).",
      ar:"<strong>التخرج</strong> — بكالوريوس نظم معلومات الأعمال، Modern Academy Maadi (خريج 2027)." }
  ]}
];

/* ================= DATA 9: marquee rows ================= */
var MARQUEE = [
  [ {t:"Flutter",c:"mq-solid"}, {t:"Dart",c:"mq-outline"}, {t:"Mobile Apps",c:"mq-orange mq-serif"}, {t:"BLoC",c:"mq-solid"}, {t:"Firebase",c:"mq-teal mq-serif"} ],
  [ {t:"تطبيقات موبايل",c:"mq-ar mq-orange"}, {t:"واجهات",c:"mq-ar mq-outline"}, {t:"Flutter",c:"mq-teal"}, {t:"تجربة استخدام",c:"mq-ar mq-solid"}, {t:"Dart",c:"mq-outline"} ],
  [ {t:"UI",c:"mq-outline"}, {t:"SQLite",c:"mq-solid"}, {t:"Android & iOS",c:"mq-serif mq-orange"}, {t:"Cubit",c:"mq-teal"}, {t:"Clean Flows",c:"mq-serif mq-solid"} ]
];

/* ================= LOGIC ================= */
var GH_SVG = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>';
var ARROW_DIAG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19 19 5M9 5h10v10"/></svg>';
var SERVICE_ICONS = {
  flow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="6" r="2.4"/><circle cx="19" cy="6" r="2.4"/><circle cx="12" cy="18" r="2.4"/><path d="M7.4 6h9.2M6.2 8.2l4 7.4M17.8 8.2l-4 7.4"/></svg>',
  phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.6"/><path d="M10.5 5h3M11 18.6h2"/></svg>',
  data:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.2 12.4 2.6 2.6 5-5.4"/></svg>'
};
function pick(v){ return (v && typeof v === "object") ? v[lang] : v; }
function pad(n){ return (n < 10 ? "0" : "") + n; }

/* ---------- projects ---------- */
var PROJ_ICONS = {
  styliq:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7a2 2 0 1 0-2-2"/><path d="M12 7v3"/><path d="M12 10 3.6 15.2A1.6 1.6 0 0 0 5.4 18h13.2a1.6 1.6 0 0 0 1.8-2.8L12 10Z"/></svg>',
  metro:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="13" rx="3"/><path d="M5 10h14"/><circle cx="9" cy="13.2" r=".6" fill="currentColor"/><circle cx="15" cy="13.2" r=".6" fill="currentColor"/><path d="m8 20-2 1.5M16 20l2 1.5M9 16l-1 4M15 16l1 4"/></svg>',
  fitlife:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11"/></svg>'
};
var projFilter = "all";
function renderProjects(){
  var list = $("projList");
  list.innerHTML = PROJECTS.map(function(p, i){
    var st = p.steps[p.id === "styliq" ? 1 : 0];
    var show = projFilter === "all" || projFilter === "flutter" || projFilter === "mobile";
    return '<article class="pf-card pf-'+p.id+(show ? "" : " pf-hidden")+'" data-open="'+i+'" tabindex="0" role="button" '
      + 'aria-label="'+L("Open the ","افتح مشروع ")+p.name+L(" project","")+'">'
      + '<div class="pf-card-glow" aria-hidden="true"></div>'
      + '<div class="pf-phone" aria-hidden="true"><img src="'+st.img+'" alt="" width="720" height="1280" loading="lazy" decoding="async" /></div>'
      + '<div class="pf-card-info">'
      +   '<span class="pf-icon" aria-hidden="true">'+PROJ_ICONS[p.id]+'</span>'
      +   '<h3 class="pf-name" dir="ltr">'+p.name+'</h3>'
      +   '<p class="pf-tag">'+p.tag[lang]+'</p>'
      +   '<div class="pf-card-actions">'
      +     '<span class="pf-view">'+I18N[lang].viewProject
      +       '<span class="pf-view-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span></span>'
      +     '<a class="pf-gh" href="'+p.github+'" target="_blank" rel="noopener" aria-label="GitHub — '+p.name+'">'+GH_SVG+'</a>'
      +   '</div>'
      + '</div></article>';
  }).join("");
  Array.prototype.forEach.call(list.querySelectorAll("[data-open]"), function(el){
    el.addEventListener("click", function(e){
      if (e.target.closest("a")) return;
      openShowcase(parseInt(el.getAttribute("data-open"), 10), el);
    });
    el.addEventListener("keydown", function(e){
      if ((e.key === "Enter" || e.key === " ") && e.target === el){
        e.preventDefault();
        openShowcase(parseInt(el.getAttribute("data-open"), 10), el);
      }
    });
  });
  var dots = $("projDots");
  if (dots){
    dots.innerHTML = PROJECTS.map(function(p, i){
      return '<button type="button" class="pf-dot'+(i === 0 ? " is-active" : "")+'" data-dot="'+i+'" aria-label="'+p.name+'"></button>';
    }).join("");
    Array.prototype.forEach.call(dots.querySelectorAll("[data-dot]"), function(d){
      d.addEventListener("click", function(){
        var card = list.children[parseInt(d.getAttribute("data-dot"), 10)];
        if (card) card.scrollIntoView({behavior: reduced ? "auto" : "smooth", block:"nearest", inline:"center"});
        setActiveDot(parseInt(d.getAttribute("data-dot"), 10));
      });
    });
  }
}
function setActiveDot(i){
  var dots = $("projDots"); if (!dots) return;
  Array.prototype.forEach.call(dots.children, function(d, k){
    d.classList.toggle("is-active", k === i);
  });
}
(function initProjFilters(){
  var box = $("projFilters"); if (!box) return;
  Array.prototype.forEach.call(box.querySelectorAll("[data-filter]"), function(btn){
    btn.addEventListener("click", function(){
      projFilter = btn.getAttribute("data-filter");
      Array.prototype.forEach.call(box.querySelectorAll("[data-filter]"), function(b){
        b.classList.toggle("is-active", b === btn);
      });
      renderProjects();
      observeReveal();
    });
  });
  var list = $("projList");
  if (list){
    list.addEventListener("scroll", function(){
      if (!list.children.length) return;
      var w = list.children[0].offsetWidth + 18;
      var i = Math.round(Math.abs(list.scrollLeft) / w);
      setActiveDot(Math.max(0, Math.min(PROJECTS.length - 1, i)));
    }, {passive:true});
  }
})();

/* ---------- skills / services / marquee ---------- */
function renderSkills(){
  $("skillGrid").innerHTML = SKILLS.map(function(g, gi){
    return '<div class="skill-card skill-'+gi+' reveal"><h4>'+pick(g.title)+'</h4><div class="skill-items">'
      + g.items.map(function(it){
          return '<div class="skill-item"><span class="tile" aria-hidden="true">'+it.mark+'</span>'
            + '<span><strong>'+pick(it.name)+'</strong><span>'+pick(it.note)+'</span></span></div>';
        }).join("")
      + '</div></div>';
  }).join("");
}
function renderServices(){
  $("serviceRows").innerHTML = SERVICES.map(function(s, i){
    return '<div class="service-row'+(i === 0 ? " active" : "")+'" data-service="'+i+'">'
      + '<span class="service-num">'+pad(i+1)+'</span>'
      + '<div><h3 class="service-title">'+pick(s.title)+'</h3>'
      + '<p class="service-desc">'+pick(s.desc)+'</p>'
      + '<p class="service-detail">'+pick(s.detail)+'</p></div>'
      + '<span class="service-icon" aria-hidden="true">'+SERVICE_ICONS[s.icon]+'</span>'
      + '</div>';
  }).join("");
  Array.prototype.forEach.call($("serviceRows").children, function(row){
    row.addEventListener("mouseenter", function(){ activateService(row); });
    row.addEventListener("click", function(){ activateService(row); });
  });
}
function activateService(row){
  Array.prototype.forEach.call($("serviceRows").children, function(r){
    r.classList.toggle("active", r === row);
  });
}
function renderMarquee(){
  $("marquee").innerHTML = MARQUEE.map(function(row, ri){
    var track = row.map(function(w){
      return '<span class="'+w.c+'">'+w.t+'</span><span class="sep" aria-hidden="true">✦</span>';
    }).join("");
    return '<div class="marquee-row r'+(ri+1)+'">'
      + '<div class="marquee-track">'+track+'</div>'
      + '<div class="marquee-track" aria-hidden="true">'+track+'</div></div>';
  }).join("");
}

/* ---------- experience / toolbox / timeline ---------- */
var openExp = 0;
function renderExperience(){
  $("expAcc").innerHTML = EXPERIENCE.map(function(x, i){
    var open = i === openExp;
    return '<div class="exp-item'+(open ? " open" : "")+'">'
      + '<button type="button" class="exp-head" data-exp="'+i+'" aria-expanded="'+open+'">'
      +   '<span class="exp-logo"><img src="'+x.logo+'" alt="'+x.logoAlt+'" loading="lazy" decoding="async" /></span>'
      +   '<span class="exp-head-text"><strong>'+pick(x.title)+'</strong><span>'+pick(x.sub)+'</span></span>'
      +   '<span class="exp-status '+x.status+'">'+(x.status === "done" ? I18N[lang].expDone : I18N[lang].expOngoing)+'</span>'
      +   '<span class="exp-chev" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>'
      + '</button>'
      + '<div class="exp-body"'+(open ? "" : ' style="max-height:0"')+'><div class="exp-car">'
      +   '<div class="car-cell"><span class="jm-label">'+I18N[lang].expChallenge+'</span><p>'+pick(x.c)+'</p></div>'
      +   '<div class="car-cell"><span class="jm-label">'+I18N[lang].expAction+'</span><p>'+pick(x.a)+'</p></div>'
      +   '<div class="car-cell"><span class="jm-label">'+I18N[lang].expResult+'</span><p>'+pick(x.r)+'</p></div>'
      + '</div></div></div>';
  }).join("");
  Array.prototype.forEach.call($("expAcc").querySelectorAll("[data-exp]"), function(btn){
    btn.addEventListener("click", function(){
      var i = parseInt(btn.getAttribute("data-exp"), 10);
      openExp = (openExp === i) ? -1 : i;
      syncExperience();
    });
  });
  syncExperience(true);
}
function syncExperience(instant){
  Array.prototype.forEach.call($("expAcc").children, function(item, i){
    var open = i === openExp;
    item.classList.toggle("open", open);
    item.querySelector(".exp-head").setAttribute("aria-expanded", String(open));
    var body = item.querySelector(".exp-body");
    if (instant) body.style.transition = "none";
    body.style.maxHeight = open ? body.scrollHeight + "px" : "0px";
    if (instant) requestAnimationFrame(function(){ body.style.transition = ""; });
  });
}
var curTab = "core";
function renderToolbox(){
  var total = Object.keys(TOOLBOX).reduce(function(n, k){ return n + TOOLBOX[k].length; }, 0);
  $("toolCount").textContent = total;
  $("toolRows").innerHTML = TOOLBOX[curTab].map(function(t, i){
    return '<div class="tool-row" style="animation-delay:'+(i*55)+'ms">'
      + '<span class="tile" aria-hidden="true">'+t.mark+'</span>'
      + '<strong>'+pick(t.name)+'</strong>'
      + '<span class="tool-note">'+pick(t.note)+'</span>'
      + '<span class="tool-level">'+t.level+'</span></div>';
  }).join("");
}
Array.prototype.forEach.call(document.querySelectorAll(".tool-tab"), function(tab){
  tab.addEventListener("click", function(){
    curTab = tab.getAttribute("data-tab");
    Array.prototype.forEach.call(document.querySelectorAll(".tool-tab"), function(t){
      var on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
    });
    renderToolbox();
  });
});
function renderTimeline(){
  $("timeline").innerHTML = TIMELINE.map(function(y){
    return '<div class="tl-row reveal"><span class="tl-year">'+y.year+'</span>'
      + '<div class="tl-items">'+y.items.map(function(it){ return "<p>"+pick(it)+"</p>"; }).join("")+'</div></div>';
  }).join("");
}

/* ---------- certificates ---------- */
var openCert = -1;
function renderCerts(){
  $("certRows").innerHTML = CERTS.map(function(c, i){
    var open = i === openCert;
    return '<div class="cert-row'+(open ? " open" : "")+'">'
      + '<button type="button" class="cert-head" data-cert="'+i+'" aria-expanded="'+open+'">'
      +   '<span class="cert-num">'+pad(i+1)+'</span>'
      +   '<span><span class="cert-title">'+pick(c.title)+'</span>'
      +   '<span class="cert-issuer">'+pick(c.issuer)+'</span></span>'
      +   '<span class="cert-date">'+pick(c.date)+'</span>'
      +   '<span class="cert-plus" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></span>'
      + '</button>'
      + '<div class="cert-preview"'+(open ? "" : ' style="max-height:0"')+'><div class="cert-preview-inner">'
      +   '<img src="'+c.img+'" alt="'+pick(c.title)+'" data-cert-img="'+i+'" loading="lazy" decoding="async" />'
      +   '<div><p class="cert-detail">'+pick(c.detail)+'</p>'
      +   '<button type="button" class="cert-open-hint" data-cert-img="'+i+'">'+I18N[lang].certOpenHint+' ↗</button></div>'
      + '</div></div></div>';
  }).join("");
  Array.prototype.forEach.call($("certRows").querySelectorAll("[data-cert]"), function(btn){
    btn.addEventListener("click", function(){
      var i = parseInt(btn.getAttribute("data-cert"), 10);
      openCert = (openCert === i) ? -1 : i;
      syncCerts();
    });
  });
  Array.prototype.forEach.call($("certRows").querySelectorAll("[data-cert-img]"), function(el){
    el.addEventListener("click", function(e){
      e.stopPropagation();
      openCertLightbox(parseInt(el.getAttribute("data-cert-img"), 10), el);
    });
  });
  syncCerts(true);
}
function syncCerts(instant){
  Array.prototype.forEach.call($("certRows").children, function(row, i){
    var open = i === openCert;
    row.classList.toggle("open", open);
    row.querySelector(".cert-head").setAttribute("aria-expanded", String(open));
    var prev = row.querySelector(".cert-preview");
    if (instant) prev.style.transition = "none";
    prev.style.maxHeight = open ? prev.scrollHeight + "px" : "0px";
    if (instant) requestAnimationFrame(function(){ prev.style.transition = ""; });
    if (open){
      var img = prev.querySelector("img");
      if (img && !img.complete) img.addEventListener("load", function(){
        if (openCert === i) prev.style.maxHeight = prev.scrollHeight + "px";
      }, { once:true });
    }
  });
}

/* ---------- project showcase overlay ---------- */
var curProj = 0, curStep = 0, showOpen = false, showReturnFocus = null;
function renderShowcase(){
  var p = PROJECTS[curProj], step = p.steps[curStep];
  var img = $("showImg");
  if (img.getAttribute("src") !== step.img) img.setAttribute("src", step.img);
  img.alt = step.alt[lang];
  $("showThumbs").innerHTML = p.steps.map(function(st, i){
    return '<button type="button" class="show-thumb" data-step="'+i+'" aria-current="'+(i === curStep)+'" aria-label="'+st.cap[lang]+'">'
      + '<img src="'+st.img+'" alt="" width="720" height="1280" loading="lazy" decoding="async" /></button>';
  }).join("");
  Array.prototype.forEach.call($("showThumbs").children, function(btn){
    btn.addEventListener("click", function(){
      curStep = parseInt(btn.getAttribute("data-step"), 10);
      renderShowcase();
    });
  });
  $("showTag").textContent = p.tag[lang];
  $("showTitle").textContent = p.name;
  $("showDesc").textContent = p.desc[lang];
  $("showStack").innerHTML = p.stack.map(function(x){ return "<span>"+x+"</span>"; }).join("");
  $("showRole").innerHTML = p.role[lang];
  $("showCaption").innerHTML = step.cap[lang] + " &nbsp;·&nbsp; " + (curStep + 1) + " / " + p.steps.length;
  $("showStepT").textContent = step.t[lang];
  $("showStepB").textContent = step.b[lang];
  $("showProgress").style.width = ((curStep + 1) / p.steps.length * 100) + "%";
  $("showBack").disabled = curStep === 0;
  $("showBack").textContent = I18N[lang].prev;
  $("showNextBtn").querySelector("span").textContent = curStep === p.steps.length - 1
    ? L("Next app: ", "التطبيق اللي بعده: ") + PROJECTS[(curProj + 1) % PROJECTS.length].name
    : I18N[lang].next;
  $("showGithub").href = p.github;
  $("showClose").setAttribute("aria-label", I18N[lang].showClose);
  $("showPrev").setAttribute("aria-label", I18N[lang].showPrev);
  $("showNext").setAttribute("aria-label", I18N[lang].showNext);
}
function stepShowcase(delta){
  var p = PROJECTS[curProj];
  curStep = (curStep + delta + p.steps.length) % p.steps.length;
  renderShowcase();
}
function openShowcase(index, trigger){
  curProj = index; curStep = 0; showReturnFocus = trigger || null;
  renderShowcase();
  $("projOverlay").hidden = false;
  showOpen = true;
  document.body.classList.add("lock");
  $("showPanel").scrollTop = 0;
  $("showClose").focus({ preventScroll:true });
}
function closeShowcase(){
  if (!showOpen) return;
  $("projOverlay").hidden = true;
  showOpen = false;
  document.body.classList.remove("lock");
  if (showReturnFocus) showReturnFocus.focus({ preventScroll:true });
}
$("showClose").addEventListener("click", closeShowcase);
$("projOverlay").querySelector("[data-show-close]").addEventListener("click", closeShowcase);
$("showPrev").addEventListener("click", function(){ stepShowcase(-1); });
$("showNext").addEventListener("click", function(){ stepShowcase(1); });
$("showBack").addEventListener("click", function(){ if (curStep > 0){ curStep--; renderShowcase(); } });
$("showNextBtn").addEventListener("click", function(){
  var p = PROJECTS[curProj];
  if (curStep < p.steps.length - 1){ curStep++; renderShowcase(); }
  else { curProj = (curProj + 1) % PROJECTS.length; curStep = 0; renderShowcase(); $("showPanel").scrollTop = 0; }
});
function swipe(el, onSwipe){
  var x0 = null;
  el.addEventListener("touchstart", function(e){ x0 = e.changedTouches[0].clientX; }, { passive:true });
  el.addEventListener("touchend", function(e){
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) < 48) return;
    var rtl = document.documentElement.dir === "rtl";
    onSwipe((dx < 0) !== rtl ? 1 : -1);
  }, { passive:true });
}
swipe($("showStage"), stepShowcase);

/* ---------- certificate lightbox ---------- */
var certLbIndex = 0, certLbOpen = false, certLbReturnFocus = null;
function renderCertLightbox(){
  var c = CERTS[certLbIndex];
  $("certLbImg").src = c.img;
  $("certLbImg").alt = pick(c.title);
  $("certLbCount").textContent = (certLbIndex + 1) + " / " + CERTS.length;
  $("certLbTitle").textContent = pick(c.title);
  $("certLbIssuer").textContent = pick(c.issuer) + " · " + pick(c.date);
  $("certLbDetail").textContent = pick(c.detail);
  $("certLbClose").setAttribute("aria-label", I18N[lang].certClose);
  $("certLbPrev").setAttribute("aria-label", I18N[lang].certPrev);
  $("certLbNext").setAttribute("aria-label", I18N[lang].certNext);
}
function stepCert(delta){
  certLbIndex = (certLbIndex + delta + CERTS.length) % CERTS.length;
  renderCertLightbox();
}
function openCertLightbox(index, trigger){
  certLbIndex = index; certLbReturnFocus = trigger || null;
  renderCertLightbox();
  $("certLightbox").hidden = false;
  certLbOpen = true;
  document.body.classList.add("lock");
  $("certLbClose").focus({ preventScroll:true });
}
function closeCertLightbox(){
  if (!certLbOpen) return;
  $("certLightbox").hidden = true;
  certLbOpen = false;
  document.body.classList.remove("lock");
  if (certLbReturnFocus && certLbReturnFocus.focus) certLbReturnFocus.focus({ preventScroll:true });
}
$("certLbClose").addEventListener("click", closeCertLightbox);
$("certLbPrev").addEventListener("click", function(){ stepCert(-1); });
$("certLbNext").addEventListener("click", function(){ stepCert(1); });
$("certLightbox").querySelector("[data-cert-close]").addEventListener("click", closeCertLightbox);
swipe($("certLbStage"), stepCert);

/* keyboard: Esc / arrows / focus trap for whichever overlay is open */
document.addEventListener("keydown", function(e){
  var panel = showOpen ? $("showPanel") : (certLbOpen ? $("certLbPanel") : null);
  if (!panel){
    if (e.key === "Escape") closeMenu();
    return;
  }
  var rtl = document.documentElement.dir === "rtl";
  if (e.key === "Escape"){
    e.preventDefault();
    if (showOpen) closeShowcase(); else closeCertLightbox();
  } else if (e.key === "ArrowRight"){
    e.preventDefault();
    (showOpen ? stepShowcase : stepCert)(rtl ? -1 : 1);
  } else if (e.key === "ArrowLeft"){
    e.preventDefault();
    (showOpen ? stepShowcase : stepCert)(rtl ? 1 : -1);
  } else if (e.key === "Tab"){
    var f = Array.prototype.slice.call(panel.querySelectorAll("button:not(:disabled), a[href]"))
      .filter(function(el){ return el.offsetParent !== null; });
    if (!f.length) return;
    var i = f.indexOf(document.activeElement);
    e.preventDefault();
    if (e.shiftKey) f[(i <= 0 ? f.length : i) - 1].focus({ preventScroll:true });
    else f[(i + 1) % f.length].focus({ preventScroll:true });
  }
});

/* ---------- language ---------- */
function applyLang(){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = lang === "ar"
    ? "أحمد النجار — مطوّر Flutter"
    : "Ahmed M Elngar — Junior Flutter Developer";
  /* hero name: EN mixed sans/serif, AR one heavy display line */
  $("heroName").innerHTML = lang === "ar"
    ? '<span>أحمد النجار</span><i class="hn-dot" aria-hidden="true"></i>'
    : '<span class="hn-sans">Ahmed</span> <span class="hn-serif"><em>Elngar</em><i class="hn-dot" aria-hidden="true"></i></span>';
  Array.prototype.forEach.call(document.querySelectorAll(".lang-opt"), function(btn){
    var on = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function(el){
    var v = I18N[lang][el.getAttribute("data-i18n")];
    if (v !== undefined) el.textContent = v;
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-html]"), function(el){
    var v = I18N[lang][el.getAttribute("data-i18n-html")];
    if (v !== undefined) el.innerHTML = v;
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-ph]"), function(el){
    var v = I18N[lang][el.getAttribute("data-i18n-ph")];
    if (v !== undefined) el.placeholder = v;
  });
  renderProjects(); renderSkills(); renderServices(); renderMarquee();
  renderExperience(); renderToolbox(); renderTimeline(); renderCerts();
  if (showOpen) renderShowcase();
  if (certLbOpen) renderCertLightbox();
  observeReveal();
  observeServices();
}
Array.prototype.forEach.call(document.querySelectorAll(".lang-opt"), function(btn){
  btn.addEventListener("click", function(){
    var next = btn.getAttribute("data-lang");
    if (next === lang) return;
    lang = next;
    try{ localStorage.setItem("ae-test-lang", lang); }catch(e){}
    applyLang();
  });
});

/* ---------- theme ---------- */
function applyTheme(theme, save){
  document.documentElement.setAttribute("data-theme", theme);
  var dark = theme === "dark", btn = $("themeBtn");
  btn.setAttribute("aria-pressed", dark ? "true" : "false");
  btn.setAttribute("aria-label", dark ? "Switch to Light Mode" : "Switch to Dark Mode");
  btn.setAttribute("title", dark ? "Light Mode" : "Dark Mode");
  document.querySelector('meta[name="theme-color"]')
    .setAttribute("content", dark ? "#0A0908" : "#F3F1EC");
  if (save){ try{ localStorage.setItem("ae-test-theme", theme); }catch(e){} }
}
applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light", false);
$("themeBtn").addEventListener("click", function(){
  applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
});

/* ---------- menu ---------- */
var menuOpen = false;
function closeMenu(){
  if (!menuOpen) return;
  menuOpen = false;
  $("menuPanel").hidden = true;
  $("menuBtn").setAttribute("aria-expanded", "false");
  $("menuBtn").setAttribute("aria-label", I18N[lang].menuOpen);
}
$("menuBtn").addEventListener("click", function(){
  menuOpen = !menuOpen;
  $("menuPanel").hidden = !menuOpen;
  $("menuBtn").setAttribute("aria-expanded", String(menuOpen));
  $("menuBtn").setAttribute("aria-label", menuOpen ? I18N[lang].menuClose : I18N[lang].menuOpen);
});
Array.prototype.forEach.call($("menuPanel").querySelectorAll("a"), function(a){
  a.addEventListener("click", closeMenu);
});
document.addEventListener("click", function(e){
  if (menuOpen && !e.target.closest("#siteHeader")) closeMenu();
});

/* ---------- reveal + service activation on scroll ---------- */
var revealObs = null;
function observeReveal(){
  var els = document.querySelectorAll(".reveal:not(.inview)");
  if (!("IntersectionObserver" in window) || reduced){
    Array.prototype.forEach.call(els, function(el){ el.classList.add("inview"); });
    return;
  }
  if (!revealObs){
    revealObs = new IntersectionObserver(function(entries){
      entries.forEach(function(en, idx){
        if (en.isIntersecting){
          en.target.style.transitionDelay = Math.min(idx * 70, 210) + "ms";
          en.target.classList.add("inview");
          revealObs.unobserve(en.target);
        }
      });
    }, { threshold:.1, rootMargin:"0px 0px -6% 0px" });
  }
  Array.prototype.forEach.call(els, function(el){ revealObs.observe(el); });
}
var serviceObs = null;
function observeServices(){
  if (!("IntersectionObserver" in window)) return;
  if (serviceObs) serviceObs.disconnect();
  serviceObs = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if (en.isIntersecting) activateService(en.target);
    });
  }, { rootMargin:"-42% 0px -42% 0px" });
  Array.prototype.forEach.call($("serviceRows").children, function(row){ serviceObs.observe(row); });
}

/* ---------- contact form → WhatsApp ---------- */
$("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  var name = $("fName").value.trim();
  var email = $("fEmail").value.trim();
  var msg = $("fMsg").value.trim();
  var lines = [];
  if (name) lines.push(I18N[lang].formHello.replace("{name}", name));
  else lines.push(L("Hi Ahmed,", "أهلًا أحمد،"));
  if (msg) lines.push(msg);
  if (email) lines.push(L("My email: ", "بريدي: ") + email);
  window.open("https://wa.me/201022690640?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
});

/* ---------- misc: back to top, light parallax, preloader ---------- */
$("backTop").addEventListener("click", function(){
  window.scrollTo({ top:0, behavior: reduced ? "auto" : "smooth" });
});
if (!reduced && window.matchMedia("(hover:hover)").matches){
  var portrait = $("heroPortrait"), ticking = false;
  document.querySelector(".hero").addEventListener("mousemove", function(e){
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function(){
      var r = portrait.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      var dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      portrait.style.transform = "translate(" + (dx * 10) + "px," + (dy * 8) + "px)";
      ticking = false;
    });
  });
}
function hidePreloader(){
  var p = $("preloader");
  if (p) p.classList.add("done");
}
if (reduced) hidePreloader();
else {
  window.addEventListener("load", function(){ setTimeout(hidePreloader, 650); });
  setTimeout(hidePreloader, 2200); /* never trap the visitor */
  $("preloader").addEventListener("click", hidePreloader);
}

/* ---------- init ---------- */
try{
  var savedLang = localStorage.getItem("ae-test-lang");
  if (savedLang === "ar" || savedLang === "en") lang = savedLang;
}catch(e){}
applyLang();
window.addEventListener("resize", function(){ syncExperience(true); syncCerts(true); });
})();
