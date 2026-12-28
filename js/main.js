/* ==========================================================================
   Ahmed M Elngar — TEST portfolio (Stitch design, 2026-12-28)
   Data arrays at the top (edit content there, keep EN/AR in parity),
   then logic: rendering, EN/AR + RTL, theme, menu, cert filters +
   lightbox, project overlay, contact form (WhatsApp). Loaded with defer.
   ========================================================================== */
(function(){
"use strict";
var lang = "en";
function L(en, ar){ return lang === "ar" ? ar : en; }
var $ = function(id){ return document.getElementById(id); };

/* ================= DATA 1: i18n ================= */
var I18N = {
en:{
  brandName:"Ahmed M Elngar",
  navHome:"Home", navCollege:"College", navCreds:"Credentials", navProjects:"Projects",
  navSkills:"Skills", navExp:"Experience", navContact:"Contact",
  heroRole:"Junior Flutter Developer",
  heroTitle:"Building thoughtful <em>mobile experiences</em>",
  heroLede:"Clean user flows, solid state management with <strong>BLoC/Cubit</strong>, and real data behind every screen — for <strong>Android &amp; iOS</strong> from one Flutter codebase.",
  ctaProjects:"View Projects", ctaContact:"Contact Me", ctaCv:"Download CV",
  collegeEyebrow:"College", collegeTitle:"Where I study", collegeBadge:"Class of 2027",
  collegeText:"Business Information Systems (BIS) — studying how information systems run a business, while building mobile apps with Flutter on the side.",
  credEyebrow:"Credentials", credTitle:"Certificates",
  credSub:"Tap a certificate to see it full-screen.",
  filterAll:"All", catMobile:"Mobile", catOffice:"Microsoft Office",
  projEyebrow:"Projects", projTitle:"Selected projects",
  projSub:"Three working apps, shown with their real screens. Inspect the screens to walk through each one.",
  inspect:"Inspect Screens", viewCode:"View the code on GitHub",
  skillEyebrow:"Skills", skillTitle:"A mobile-only toolkit",
  skillSub:"Everything here is used inside the three apps above — nothing listed for decoration.",
  expEyebrow:"Experience", expTitle:"Training journey",
  expDone:"Completed", expChallenge:"Challenge", expAction:"Action", expResult:"Result",
  contactEyebrow:"Contact", contactTitle:"Let's build your next app",
  contactSub:"I'm open to junior Flutter roles, internships and freelance app projects. The fastest way to reach me is WhatsApp.",
  formName:"Your name", formNamePh:"e.g. Sara from Acme",
  formEmail:"Your email", formMsg:"Message",
  formMsgPh:"Tell me about the app, the role, or the internship…",
  formSend:"Send via WhatsApp",
  formNote:"This opens WhatsApp with your message prefilled — nothing is sent or stored by this site.",
  formError:"Please fill in your name, a valid email, and a message.",
  formHello:"Hi Ahmed, I'm {name}.",
  prev:"Back", next:"Next"
},
ar:{
  brandName:"أحمد النجار",
  navHome:"الرئيسية", navCollege:"الكلية", navCreds:"الشهادات", navProjects:"المشاريع",
  navSkills:"المهارات", navExp:"الخبرة", navContact:"تواصل",
  heroRole:"Junior Flutter Developer",
  heroTitle:"أبني تجارب موبايل <em>مدروسة</em>",
  heroLede:"تجربة استخدام واضحة، وإدارة حالة منظمة بـ <strong>BLoC/Cubit</strong>، وبيانات حقيقية ورا كل شاشة — لـ <strong>Android &amp; iOS</strong> من كود Flutter واحد.",
  ctaProjects:"شوف المشاريع", ctaContact:"كلمني", ctaCv:"تنزيل الـCV",
  collegeEyebrow:"الكلية", collegeTitle:"بدرس فين", collegeBadge:"خريج 2027",
  collegeText:"نظم معلومات الأعمال (BIS) — بدرس إزاي نظم المعلومات بتشغّل البيزنس، وببني تطبيقات موبايل بـ Flutter على جنب.",
  credEyebrow:"الاعتمادات", credTitle:"الشهادات",
  credSub:"دوس على أي شهادة عشان تشوفها بملء الشاشة.",
  filterAll:"الكل", catMobile:"Mobile", catOffice:"Microsoft Office",
  projEyebrow:"المشاريع", projTitle:"أبرز المشاريع",
  projSub:"تلات تطبيقات شغالة، معروضة بشاشاتها الحقيقية. افتح الشاشات وامشِ في كل تطبيق.",
  inspect:"شوف الشاشات", viewCode:"شوف الكود على GitHub",
  skillEyebrow:"المهارات", skillTitle:"أدوات موبايل بس",
  skillSub:"كل اللي هنا مستخدم فعليًا جوه التلات تطبيقات اللي فوق — مفيش حاجة محطوطة للزينة.",
  expEyebrow:"الخبرة", expTitle:"رحلة التدريب",
  expDone:"مكتمل", expChallenge:"التحدي", expAction:"الإجراء", expResult:"النتيجة",
  contactEyebrow:"تواصل", contactTitle:"يلا نبني تطبيقك الجاي",
  contactSub:"متاح لوظائف Flutter للمبتدئين، وتدريب، ومشاريع تطبيقات فريلانس. أسرع طريقة توصلي بيها هي WhatsApp.",
  formName:"اسمك", formNamePh:"مثال: سارة من شركة كذا",
  formEmail:"بريدك الإلكتروني", formMsg:"الرسالة",
  formMsgPh:"احكيلي عن التطبيق، أو الوظيفة، أو التدريب…",
  formSend:"ابعت عبر WhatsApp",
  formNote:"ده بيفتح WhatsApp ورسالتك جاهزة فيه — الموقع نفسه مش بيبعت ولا بيخزّن أي حاجة.",
  formError:"من فضلك املأ اسمك وبريد صحيح ورسالة.",
  formHello:"أهلًا أحمد، أنا {name}.",
  prev:"رجوع", next:"التالي"
}};

/* ================= DATA 2: projects (real screens) ================= */
var PROJECTS = [
{
  id:"styliq", name:"StyliQ", featured:true,
  tag:{en:"Digital Wardrobe & AI Stylist", ar:"Digital Wardrobe & AI Stylist"},
  desc:{en:"A team graduation app that turns your real wardrobe into a digital one — catalogue what you own, then get outfit suggestions built from your own clothes.",
        ar:"تطبيق تخرج جماعي بيحوّل دولابك الحقيقي لدولاب رقمي — تسجّل اللي عندك، وتاخد اقتراحات أطقم مبنية من هدومك انت."},
  stack:["Flutter","Dart","BLoC / Cubit","NoSQL local storage"],
  role:{en:"<strong>My role:</strong> Flutter developer — the full UI across 33 screens and the data-storage layer.",
        ar:"<strong>دوري:</strong> مطوّر Flutter — الواجهة كاملة عبر 33 شاشة، وطبقة تخزين البيانات."},
  github:"https://github.com/ahmedelngar2005-alt/StyliQ",
  steps:[
    {img:"assets/images/styliq-1.webp", cap:{en:"Screen 1 · Welcome", ar:"الشاشة 1 · الترحيب"},
     t:{en:"Welcome: discover your style", ar:"الترحيب: اكتشف ستايلك"},
     b:{en:"The app opens style-first — pick a look and start. This is the first of 33 screens in the graduation build.",
        ar:"التطبيق بيفتح بالستايل أول حاجة — اختار لوك وابدأ. دي أول شاشة من 33 شاشة في مشروع التخرج."}},
    {img:"assets/images/styliq-2.webp", cap:{en:"Screen 2 · Home", ar:"الشاشة 2 · الرئيسية"},
     t:{en:"Home: today's look, matched", ar:"الرئيسية: لوك النهاردة، متطابق"},
     b:{en:"The daily look up front with a palette-match score, the indexed wardrobe count, and quick access to My Wardrobe and the AI Stylist.",
        ar:"لوك اليوم في المقدمة مع درجة تطابق الألوان، وعدد القطع المتسجلة، ووصول سريع لدولابك وAI Stylist."}},
    {img:"assets/images/styliq-3.webp", cap:{en:"Screen 3 · My Wardrobe", ar:"الشاشة 3 · دولابي"},
     t:{en:"My Wardrobe: every piece, catalogued", ar:"دولابي: كل قطعة متسجلة"},
     b:{en:"Browse the whole wardrobe by category — outerwear, tops, bottoms, bags — with search across garments, colours and fabrics.",
        ar:"اتصفح الدولاب كله بالتصنيف — جاكيتات، بلوزات، بنطلونات، شنط — مع بحث بالقطع والألوان والخامات."}},
    {img:"assets/images/styliq-4.webp", cap:{en:"Screen 4 · AI Stylist", ar:"الشاشة 4 · AI Stylist"},
     t:{en:"AI Stylist: weather-aware outfits", ar:"AI Stylist: أطقم واعية بالطقس"},
     b:{en:"Suggestions account for the weather and score how well pieces harmonise. BLoC/Cubit and local NoSQL storage keep all 33 screens consistent — and working offline.",
        ar:"الاقتراحات بتحسب حساب الطقس وبتقيّم تناسق القطع. وBLoC/Cubit وتخزين NoSQL المحلي بيخلوا الـ33 شاشة متناسقة — وشغالة من غير نت."}}
  ]
},
{
  id:"masar", name:"MASAR",
  tag:{en:"Cairo Metro Trip Planner", ar:"مخطط رحلات مترو القاهرة"},
  desc:{en:"Plan any Cairo Metro trip across all 83 stations: route with boarding direction, ticket price by stops, Arabic/English, dark/light, instructions & fines — or let GPS find your nearest station.",
        ar:"خطط أي رحلة مترو في القاهرة عبر 83 محطة: الطريق واتجاه الركوب، سعر التذكرة حسب الوقفات، عربي/إنجليزي، دارك/لايت، والتعليمات والغرامات — أو خلي الـGPS يلاقيلك أقرب محطة."},
  stack:["Flutter","Dart","GetX","GPS nearest station","Arabic / English","Dark / Light"],
  role:{en:"<strong>My role:</strong> built the full app — station data, route logic and interface.",
        ar:"<strong>دوري:</strong> بنيت التطبيق كامل — بيانات المحطات، منطق الطريق، والواجهة."},
  github:"https://github.com/azronvexar-del/masar",
  steps:[
    {img:"assets/images/metro-1.webp", cap:{en:"Screen 1 · Home", ar:"الشاشة 1 · الرئيسية"},
     t:{en:"Home: pick your stations", ar:"الرئيسية: اختار محطاتك"},
     b:{en:"Start and destination up front, one button for route and fares — and a GPS shortcut to the nearest station.",
        ar:"محطة البداية والوصول في المقدمة، وزر واحد للطريق والأجرة — واختصار GPS لأقرب محطة."}},
    {img:"assets/images/metro-2.webp", cap:{en:"Screen 2 · Route Summary", ar:"الشاشة 2 · ملخص الطريق"},
     t:{en:"Route summary: time, fare, transfers", ar:"ملخص الطريق: الوقت والأجرة والتبديلات"},
     b:{en:"Duration, ticket price, number of transfers, and every station step including where to change lines.",
        ar:"المدة، سعر التذكرة، عدد التبديلات، وكل محطة في الطريق بما فيها مكان تبديل الخط."}},
    {img:"assets/images/metro-3.webp", cap:{en:"Screen 3 · Network Lines", ar:"الشاشة 3 · خطوط الشبكة"},
     t:{en:"Network lines: every station", ar:"خطوط الشبكة: كل المحطات"},
     b:{en:"Browse all three lines station by station, and set any station as your start or destination straight from the list.",
        ar:"اتصفح الخطوط التلاتة محطة بمحطة، وحدد أي محطة كبداية أو وصول من القايمة على طول."}},
    {img:"assets/images/metro-4.webp", cap:{en:"Screen 4 · Nearest Station", ar:"الشاشة 4 · أقرب محطة"},
     t:{en:"Nearest station, by GPS", ar:"أقرب محطة، بالـGPS"},
     b:{en:"The closest station with its distance, ready to set as start or end — or open in Maps for walking directions.",
        ar:"أقرب محطة بمسافتها، جاهزة تتحدد بداية أو نهاية — أو تتفتح في الخرائط لاتجاهات المشي."}}
  ]
},
{
  id:"fitlife", name:"FitLife",
  tag:{en:"Fitness & Nutrition App", ar:"تطبيق لياقة وتغذية"},
  desc:{en:"Workouts, calories and nutrition in one daily loop — see today's goal, follow a workout, log your food, and watch the week add up.",
        ar:"تمارين وسعرات وتغذية في روتين يومي واحد — شوف هدف النهاردة، امشِ على تمرين، سجّل أكلك، وشوف الأسبوع بيتراكم."},
  stack:["Flutter","Dart","Workouts","Nutrition tracking","Arabic & English"],
  role:{en:"<strong>My role:</strong> built the full app — workout flows, calorie and nutrition tracking.",
        ar:"<strong>دوري:</strong> بنيت التطبيق كامل — رحلات التمرين، وتتبع السعرات والتغذية."},
  github:"https://github.com/ahmedelngar2005-alt/Fitlife-App",
  steps:[
    {img:"assets/images/fit-1.webp", cap:{en:"Screen 1 · Dashboard", ar:"الشاشة 1 · لوحة اليوم"},
     t:{en:"Dashboard: today at a glance", ar:"لوحة اليوم: النهاردة بنظرة واحدة"},
     b:{en:"Calories left, macros, water, weight and today's workout — the whole day on the first screen.",
        ar:"السعرات اللي فاضلة، والماكروز، والمياه، والوزن، وتمرين النهاردة — اليوم كله في أول شاشة."}},
    {img:"assets/images/fit-2.webp", cap:{en:"Screen 2 · Workouts", ar:"الشاشة 2 · التمارين"},
     t:{en:"Workouts: the daily split", ar:"التمارين: تقسيمة اليوم"},
     b:{en:"Each day's split with every exercise, sets, reps and rest laid out — follow it top to bottom.",
        ar:"تقسيمة كل يوم بكل تمرين والمجموعات والتكرارات والراحة — امشِ عليها من فوق لتحت."}},
    {img:"assets/images/fit-3.webp", cap:{en:"Screen 3 · Nutrition", ar:"الشاشة 3 · التغذية"},
     t:{en:"Nutrition: food becomes numbers", ar:"التغذية: الأكل بيتحول لأرقام"},
     b:{en:"Daily fuel against the goal, protein, carbs and fats tracked, and a food diary meal by meal.",
        ar:"وقود اليوم قصاد الهدف، وبروتين وكارب ودهون متتبعة، ويوميات أكل وجبة بوجبة."}},
    {img:"assets/images/fit-4.webp", cap:{en:"Screen 4 · Progress", ar:"الشاشة 4 · التقدم"},
     t:{en:"Progress: the week adds up", ar:"التقدم: الأسبوع بيتراكم"},
     b:{en:"Weight curve from start to target, the current streak, and body measurements — consistency made visible.",
        ar:"منحنى الوزن من البداية للهدف، والسلسلة الحالية، وقياسات الجسم — الاستمرارية باينة قدامك."}}
  ]
}
];

/* ================= DATA 3: certificates (exactly 4) ================= */
var CERTS = [
  { img:"assets/images/cert-iti-flutter.webp", cat:"mobile",
    title:{en:"Cross-Platform Mobile App Development with Flutter", ar:"تطوير تطبيقات الموبايل متعددة المنصات بـ Flutter"},
    issuer:{en:"Information Technology Institute (ITI) · 102 hours", ar:"معهد تكنولوجيا المعلومات (ITI) · 102 ساعة"},
    date:{en:"20 Sep – 10 Oct 2026", ar:"20 سبتمبر – 10 أكتوبر 2026"} },
  { img:"assets/images/cert-hady-heikal.webp", cat:"mobile",
    title:{en:"Flutter Mobile App Development", ar:"تطوير تطبيقات الموبايل بـ Flutter"},
    issuer:{en:"Certificate of Completion · Eng. Hady Heikal · 30 hours", ar:"شهادة إتمام · م. هادي هيكل · 30 ساعة"},
    date:{en:"3 Sep 2026", ar:"3 سبتمبر 2026"} },
  { img:"assets/images/cert-excel-access.webp", cat:"office",
    title:{en:"Excel 2019 & Access 2019", ar:"Excel 2019 & Access 2019"},
    issuer:{en:"Microsoft Egypt · Ministry of Youth & Sports", ar:"Microsoft Egypt · وزارة الشباب والرياضة"},
    date:{en:"2 – 6 Feb 2025", ar:"2 – 6 فبراير 2025"} },
  { img:"assets/images/cert-office-2019.webp", cat:"office",
    title:{en:"Word, PowerPoint, Windows 10, Outlook 2019 & Internet", ar:"Word, PowerPoint, Windows 10, Outlook 2019 & Internet"},
    issuer:{en:"Microsoft Egypt · Ministry of Youth & Sports", ar:"Microsoft Egypt · وزارة الشباب والرياضة"},
    date:{en:"26 – 30 Jan 2025", ar:"26 – 30 يناير 2025"} }
];

/* ================= DATA 4: skills (3 cards) ================= */
var SKILLS = [
  { title:{en:"Core Mobile Stack", ar:"Core Mobile Stack"}, items:[
    {mark:"F", name:"Flutter", note:{en:"Android & iOS, one codebase", ar:"Android & iOS من كود واحد"}},
    {mark:"D", name:"Dart", note:{en:"app logic & UI", ar:"منطق التطبيق والواجهة"}},
    {mark:"B", name:"BLoC / Cubit", note:{en:"state management", ar:"إدارة الحالة"}},
    {mark:"◱", name:{en:"Responsive layouts", ar:"تخطيطات متجاوبة"}, note:{en:"real device sizes", ar:"مقاسات أجهزة حقيقية"}}
  ]},
  { title:{en:"Backend & Workflow", ar:"Backend & Workflow"}, items:[
    {mark:"Fb", name:"Firebase", note:{en:"auth & cloud data", ar:"تسجيل دخول وبيانات سحابية"}},
    {mark:"S", name:"SQLite", note:{en:"on-device storage", ar:"تخزين على الجهاز"}},
    {mark:"N", name:"NoSQL", note:{en:"local app data", ar:"بيانات محلية"}},
    {mark:"G", name:"Git & GitHub", note:{en:"version control", ar:"إدارة النسخ"}}
  ]},
  { title:{en:"Mobile Craft", ar:"Mobile Craft"}, items:[
    {mark:"✦", name:{en:"Clean user flows", ar:"رحلات مستخدم واضحة"}, note:{en:"fewest screens to the goal", ar:"أقل شاشات للهدف"}},
    {mark:"◐", name:{en:"Empty / loading / error", ar:"فاضي / تحميل / خطأ"}, note:{en:"every state handled", ar:"كل حالة متظبطة"}},
    {mark:"Aa", name:{en:"Arabic & English", ar:"عربي وإنجليزي"}, note:{en:"RTL-ready interfaces", ar:"واجهات جاهزة للعربي"}},
    {mark:"⬔", name:{en:"Real screens first", ar:"شاشات حقيقية أولًا"}, note:{en:"tested on real sizes", ar:"متجربة على مقاسات حقيقية"}}
  ]}
];

/* ================= DATA 5: experience (both Completed) ================= */
var EXPERIENCE = [
  { logo:"assets/images/iti-logo.webp", logoAlt:"Information Technology Institute (ITI)",
    title:{en:"ITI Training — Completed", ar:"تدريب ITI — مكتمل"},
    sub:{en:"102 hours · cross-platform Flutter", ar:"102 ساعة · Flutter متعدد المنصات"},
    c:{en:"Turn a 102-hour cross-platform track into skills I could actually apply, not just theory.",
       ar:"أحوّل مسار 102 ساعة متعدد المنصات لمهارات أقدر أطبّقها فعلًا، مش مجرد نظرية."},
    a:{en:"Completed all 102 training hours and applied each concept in hands-on Flutter projects.",
       ar:"كمّلت الـ102 ساعة تدريب كلهم وطبّقت كل فكرة في مشاريع Flutter عملية."},
    r:{en:"Finished the track with practical projects and a solid foundation in building cross-platform mobile apps.",
       ar:"خلّصت المسار بمشاريع عملية وأساس قوي في بناء تطبيقات موبايل متعددة المنصات."} },
  { logo:"assets/images/depi-logo.webp", logoAlt:"Digital Egypt Pioneers Initiative (DEPI)",
    title:{en:"DEPI Training — Completed", ar:"تدريب DEPI — مكتمل"},
    sub:{en:"Mobile app development with Flutter & Dart", ar:"تطوير تطبيقات الموبايل بـ Flutter وDart"},
    c:{en:"Go deeper into mobile app development with Flutter and Dart while keeping up with a structured training pace.",
       ar:"أتعمّق أكتر في تطوير تطبيقات الموبايل بـ Flutter وDart وأنا ماشي على إيقاع تدريب منظّم."},
    a:{en:"Completed the DEPI training and practiced through real projects such as FitLife.",
       ar:"كمّلت تدريب DEPI واتدرّبت من خلال مشاريع حقيقية زي FitLife."},
    r:{en:"A stronger project portfolio and sharper Flutter and Dart skills, applied in working apps.",
       ar:"بورتفوليو مشاريع أقوى ومهارات Flutter وDart أحدّ، مطبّقة في تطبيقات شغالة."} }
];

/* ================= LOGIC ================= */
function pick(v){ return (v && typeof v === "object") ? v[lang] : v; }
function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;"); }

var observer = null;
function observeReveals(){
  var els = document.querySelectorAll(".reveal:not(.in)");
  if (!("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    els.forEach(function(el){ el.classList.add("in"); }); return;
  }
  if (!observer){
    observer = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){ e.target.classList.add("in"); observer.unobserve(e.target); }
      });
    }, {threshold:.08});
  }
  els.forEach(function(el){ observer.observe(el); });
}

/* ---------- projects ---------- */
function phonesHTML(p){
  var idx = p.featured ? [1,2,3] : [0,1,2];
  var cls = ["ph-a","ph-b","ph-c"];
  return '<div class="proj-phones" aria-hidden="true">' + idx.map(function(k,i){
    return '<div class="phone '+cls[i]+'"><img src="'+p.steps[k].img+'" alt="" width="720" height="1280" loading="lazy" decoding="async" /></div>';
  }).join("") + '</div>';
}
function renderProjects(){
  $("projList").innerHTML = PROJECTS.map(function(p,i){
    var info = '<div class="proj-info">'
      + '<div><span class="proj-num" dir="ltr">0'+(i+1)+' / 0'+PROJECTS.length+'</span> · '
      + '<span class="proj-tag">'+esc(p.tag[lang])+'</span></div>'
      + '<h3 dir="ltr">'+p.name+'</h3>'
      + '<p class="proj-desc">'+esc(p.desc[lang])+'</p>'
      + '<div class="chip-row" dir="ltr">'+p.stack.map(function(s){return "<span>"+esc(s)+"</span>";}).join("")+'</div>'
      + '<div class="proj-actions">'
      +   '<button type="button" class="btn btn-primary" data-inspect="'+i+'">'+I18N[lang].inspect+'</button>'
      +   '<a class="btn btn-ghost" href="'+p.github+'" target="_blank" rel="noopener">GitHub ↗</a>'
      + '</div></div>';
    return '<article class="proj-card reveal'+(p.featured ? " proj-featured" : "")+'">'
      + (p.featured ? info + phonesHTML(p) : info + phonesHTML(p))
      + '</article>';
  }).join("");
  $("projList").querySelectorAll("[data-inspect]").forEach(function(btn){
    btn.addEventListener("click", function(){
      openProject(parseInt(btn.getAttribute("data-inspect"),10), btn);
    });
  });
}

var lastFocus = null;
function openProject(i, trigger){
  var p = PROJECTS[i];
  lastFocus = trigger || document.activeElement;
  $("ovTag").textContent = p.tag[lang];
  $("ovTitle").textContent = p.name;
  $("ovDesc").textContent = p.desc[lang];
  $("ovRole").innerHTML = p.role[lang];
  $("ovStack").innerHTML = p.stack.map(function(s){return "<span>"+esc(s)+"</span>";}).join("");
  $("ovGithub").href = p.github;
  $("ovScreens").innerHTML = p.steps.map(function(st){
    return '<figure class="ov-phone"><div class="phone-frame">'
      + '<img src="'+st.img+'" alt="'+esc(st.t[lang])+'" width="720" height="1280" loading="lazy" decoding="async" />'
      + '</div><figcaption>'+esc(st.cap[lang])+'</figcaption></figure>';
  }).join("");
  $("ovFeatures").innerHTML = p.steps.map(function(st){
    return '<div class="feature-cell"><h4>'+esc(st.t[lang])+'</h4><p>'+esc(st.b[lang])+'</p></div>';
  }).join("");
  showOverlay($("projOverlay"));
  $("ovClose").focus();
}
function showOverlay(el){
  el.hidden = false;
  document.body.classList.add("no-scroll");
  el.querySelector(".overlay-panel, .lightbox-panel").scrollTop = 0;
}
function hideOverlay(el){
  el.hidden = true;
  document.body.classList.remove("no-scroll");
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

/* ---------- certificates ---------- */
var certFilter = "all";
function visibleCerts(){
  return CERTS.map(function(c,i){ return {c:c, i:i}; })
    .filter(function(x){ return certFilter === "all" || x.c.cat === certFilter; });
}
function renderCerts(){
  var counts = {all:CERTS.length, mobile:0, office:0};
  CERTS.forEach(function(c){ counts[c.cat]++; });
  document.querySelectorAll("[data-count]").forEach(function(el){
    el.textContent = counts[el.getAttribute("data-count")];
  });
  $("certGrid").innerHTML = CERTS.map(function(c,i){
    var show = certFilter === "all" || c.cat === certFilter;
    return '<button type="button" class="cert-card c'+i+' reveal in" data-cert="'+i+'"'+(show ? "" : " hidden")
      + ' aria-label="'+esc(c.title[lang])+'">'
      + '<span class="cert-media"><img src="'+c.img+'" alt="" loading="lazy" decoding="async" /></span>'
      + '<span class="cert-meta"><span class="cert-cat">'
      + (c.cat === "mobile" ? I18N[lang].catMobile : I18N[lang].catOffice)
      + '</span><span class="cert-num" dir="ltr">'+(i+1)+' / '+CERTS.length+'</span></span>'
      + '<h3>'+esc(c.title[lang])+'</h3>'
      + '<span class="cert-issuer">'+esc(c.issuer[lang])+'</span>'
      + '<span class="cert-date" style="display:block">'+esc(c.date[lang])+'</span>'
      + '</button>';
  }).join("");
  $("certGrid").querySelectorAll("[data-cert]").forEach(function(card){
    card.addEventListener("click", function(){
      openCert(parseInt(card.getAttribute("data-cert"),10), card);
    });
  });
}
var lbIndex = 0;
function openCert(i, trigger){
  var vis = visibleCerts();
  lbIndex = Math.max(0, vis.findIndex(function(x){ return x.i === i; }));
  lastFocus = trigger || document.activeElement;
  paintCert();
  showOverlay($("certLightbox"));
  $("lbClose").focus();
}
function paintCert(){
  var vis = visibleCerts();
  var item = vis[lbIndex], c = item.c;
  $("lbImg").src = c.img;
  $("lbImg").alt = c.title[lang];
  $("lbTitle").textContent = c.title[lang];
  $("lbMeta").textContent = c.issuer[lang] + " · " + c.date[lang];
  $("lbCount").textContent = (lbIndex+1) + " / " + vis.length;
}
function stepCert(d){
  var vis = visibleCerts();
  lbIndex = (lbIndex + d + vis.length) % vis.length;
  paintCert();
}

/* ---------- skills / experience ---------- */
function renderSkills(){
  $("skillGrid").innerHTML = SKILLS.map(function(g,gi){
    return '<div class="skill-card s'+gi+' reveal"><h3 dir="ltr">'+esc(pick(g.title))+'</h3><div class="skill-items">'
      + g.items.map(function(it){
          return '<div class="skill-item"><span class="tile" aria-hidden="true">'+it.mark+'</span>'
            + '<span><strong>'+esc(pick(it.name))+'</strong><span>'+esc(pick(it.note))+'</span></span></div>';
        }).join("")
      + '</div></div>';
  }).join("");
}
function renderExperience(){
  $("expGrid").innerHTML = EXPERIENCE.map(function(x){
    return '<article class="exp-card reveal">'
      + '<div class="exp-head"><span class="exp-logo"><img src="'+x.logo+'" alt="'+esc(x.logoAlt)+'" loading="lazy" decoding="async" /></span>'
      + '<div><h3>'+esc(x.title[lang])+'</h3><p class="exp-sub">'+esc(x.sub[lang])+'</p></div>'
      + '<span class="status-pill">✓ '+I18N[lang].expDone+'</span></div>'
      + '<div class="car-cell"><span>'+I18N[lang].expChallenge+'</span><p>'+esc(x.c[lang])+'</p></div>'
      + '<div class="car-cell"><span>'+I18N[lang].expAction+'</span><p>'+esc(x.a[lang])+'</p></div>'
      + '<div class="car-cell"><span>'+I18N[lang].expResult+'</span><p>'+esc(x.r[lang])+'</p></div>'
      + '</article>';
  }).join("");
}

/* ---------- language / theme ---------- */
function applyLang(next){
  lang = next;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    var key = el.getAttribute("data-i18n");
    if (I18N[lang][key] != null) el.innerHTML = I18N[lang][key];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(function(el){
    var key = el.getAttribute("data-i18n-ph");
    if (I18N[lang][key] != null) el.placeholder = I18N[lang][key];
  });
  $("langLabel").textContent = lang === "ar" ? "AR · EN" : "EN · AR";
  renderProjects(); renderCerts(); renderSkills(); renderExperience();
  observeReveals();
  try{ localStorage.setItem("ae-test-lang", lang); }catch(e){}
}
function applyTheme(next){
  document.documentElement.dataset.theme = next;
  try{ localStorage.setItem("ae-test-theme", next); }catch(e){}
}

/* ---------- wiring ---------- */
function init(){
  var savedLang = null, savedTheme = null;
  try{
    savedLang = localStorage.getItem("ae-test-lang");
    savedTheme = localStorage.getItem("ae-test-theme");
  }catch(e){}
  if (savedTheme === "dark" || savedTheme === "light") applyTheme(savedTheme);
  applyLang(savedLang === "ar" ? "ar" : "en");

  $("themeBtn").addEventListener("click", function(){
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });
  $("langBtn").addEventListener("click", function(){
    applyLang(lang === "ar" ? "en" : "ar");
  });

  var burger = $("burgerBtn"), menu = $("mobileMenu");
  burger.addEventListener("click", function(){
    var open = menu.hidden;
    menu.hidden = !open;
    burger.setAttribute("aria-expanded", String(open));
  });
  menu.querySelectorAll("a").forEach(function(a){
    a.addEventListener("click", function(){
      menu.hidden = true;
      burger.setAttribute("aria-expanded", "false");
    });
  });

  $("certFilters").querySelectorAll("[data-filter]").forEach(function(btn){
    btn.addEventListener("click", function(){
      certFilter = btn.getAttribute("data-filter");
      $("certFilters").querySelectorAll("[data-filter]").forEach(function(b){
        b.classList.toggle("active", b === btn);
      });
      renderCerts();
    });
  });

  $("ovClose").addEventListener("click", function(){ hideOverlay($("projOverlay")); });
  document.querySelector("[data-close-overlay]").addEventListener("click", function(){
    hideOverlay($("projOverlay"));
  });
  $("lbClose").addEventListener("click", function(){ hideOverlay($("certLightbox")); });
  document.querySelector("[data-close-lightbox]").addEventListener("click", function(){
    hideOverlay($("certLightbox"));
  });
  $("lbPrev").addEventListener("click", function(){ stepCert(-1); });
  $("lbNext").addEventListener("click", function(){ stepCert(1); });
  document.addEventListener("keydown", function(e){
    if (e.key === "Escape"){
      if (!$("projOverlay").hidden) hideOverlay($("projOverlay"));
      if (!$("certLightbox").hidden) hideOverlay($("certLightbox"));
    }
    if (!$("certLightbox").hidden){
      if (e.key === "ArrowRight") stepCert(lang === "ar" ? -1 : 1);
      if (e.key === "ArrowLeft") stepCert(lang === "ar" ? 1 : -1);
    }
  });
  var touchX = null;
  $("certLightbox").addEventListener("touchstart", function(e){
    touchX = e.changedTouches[0].clientX;
  }, {passive:true});
  $("certLightbox").addEventListener("touchend", function(e){
    if (touchX == null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) stepCert(dx < 0 ? 1 : -1);
    touchX = null;
  }, {passive:true});

  /* scrollspy */
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var sections = links.map(function(a){ return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);
  if ("IntersectionObserver" in window){
    var spy = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){
          links.forEach(function(a){
            a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id);
          });
        }
      });
    }, {rootMargin:"-40% 0px -55% 0px"});
    sections.forEach(function(s){ spy.observe(s); });
  }

  /* contact form → WhatsApp */
  $("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    var name = $("fName").value.trim();
    var email = $("fEmail").value.trim();
    var msg = $("fMsg").value.trim();
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    $("fName").classList.toggle("invalid", !name);
    $("fEmail").classList.toggle("invalid", !emailOk);
    $("fMsg").classList.toggle("invalid", !msg);
    if (!name || !emailOk || !msg){
      $("formError").hidden = false;
      return;
    }
    $("formError").hidden = true;
    var lines = [
      I18N[lang].formHello.replace("{name}", name),
      "Email: " + email,
      "",
      msg
    ];
    window.open("https://wa.me/201022690640?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  });
}
init();
})();
