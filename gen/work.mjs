// Generates work.html, star.html and one page per concept project, plus work-i18n.js.
import fs from "node:fs";
const root = new URL("..", import.meta.url).pathname;
const STAR = '<path d="M12 1.4c.75 5.1 3.5 7.85 8.6 8.6-5.1.75-7.85 3.5-8.6 8.6-.75-5.1-3.5-7.85-8.6-8.6 5.1-.75 7.85-3.5 8.6-8.6z" fill="currentColor"/>';
const star = (s, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${STAR}</svg>`;

const X = { en: {}, ar: {} };
X.en["hero.cap"]="Concept · Sahra, modest fashion store"; X.ar["hero.cap"]="تصوّر · Sahra، متجر أزياء محتشمة";
const k = (key, en, ar) => { X.en[key] = en; X.ar[key] = ar; return `data-i18n="${key}"`; };
const T = (key, en, ar) => { k(key, en, ar); return en; }; // text with key, english default in html

/* ---------- shared chrome ---------- */
function head(title, desc) {
  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${desc}">
<title>${title}</title>
<meta name="api-base" content="">
<link rel="stylesheet" href="fonts.css">
<link rel="stylesheet" href="styles.css">
<link rel="stylesheet" href="v2.css">
<script src="work-i18n.js"></script>
<script src="motion.js" defer></script>
</head>
<body>
<a class="skip" href="contact.html" ${k("skip2", "Skip to the contact page", "تخطَّ إلى صفحة التواصل")}>Skip to the contact page</a>
<header class="site-header">
  <div class="wrap header-row">
    <button type="button" class="menu-btn" id="menu-btn" aria-controls="site-nav" aria-expanded="false" aria-label="Open menu"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <a class="brand" href="index.html" aria-label="FIRSTLIGHT">${star(22)}<span>FIRSTLIGHT</span></a>
    <div class="nav-scrim" id="nav-scrim"></div>
    <nav id="site-nav" aria-label="Main navigation">
      <ul class="nav">
        <li><a href="index.html"><span data-i18n="nav.home">Home</span></a></li>
        <li><a href="services.html"><span data-i18n="nav.services">Services</span></a></li>
        <li><a href="work.html" aria-current="page"><span data-i18n="nav.work">Our Work</span></a></li>
        <li><a href="process.html"><span data-i18n="nav.process">Our Process</span></a></li>
        <li><a href="about.html"><span data-i18n="nav.about">About</span></a></li>
        <li><a href="contact.html"><span data-i18n="nav.contact">Contact</span></a></li>
        <li class="langpick" aria-label="Language"><a href="#" data-lang="en" aria-current="true">EN</a><a href="#" data-lang="ar" aria-current="false">عربي</a></li>
        <li><a class="portalbtn" href="portal/" data-i18n="nav.portal">Client Portal</a></li>
      </ul>
    </nav>
  </div>
</header>
<main>
`;
}
const foot = `</main>
<footer class="site-footer">
  <div class="wrap foot-row">
    <p class="foot-brand">FIRSTLIGHT · <span data-i18n="footer.tag">PUBLIC WEBSITE</span></p>
    <p class="foot-contact"><span data-i18n="footer.call">Call</span> <a href="tel:+201042563802" dir="ltr">01042563802</a> · <a href="https://wa.me/201042563802" target="_blank" rel="noopener" data-i18n="footer.wa">WhatsApp</a></p>
    <p data-i18n="footer">FIRSTLIGHT · digital creative studio. All rights reserved.</p>
  </div>
</footer>
<script src="i18n.js"></script>
</body>
</html>
`;

/* ---------- concept projects ---------- */
const P = [
  {
    slug: "sahra", alt: "A rail of neutral linen clothing in a quiet boutique", items: [["Linen overshirt","420"],["Leather tote","890"],["Cotton scarf","180"],["Linen set","650"]], cls: "sahra", num: "01", cur: "SAR",
    name: "Sahra", kind: ["Online store · modest fashion", "متجر إلكتروني · أزياء محتشمة"],
    line: ["A calm, editorial shop that is quick on a phone.", "متجر هادئ بطابع تحريري وسريع على الهاتف."],
    brief: ["A concept for a modest-fashion label that sells to Saudi Arabia. The question we set ourselves: how does a shop feel unhurried and premium while the checkout stays short and the phone version loads fast?",
            "تصوّر لعلامة أزياء محتشمة تبيع للسوق السعودي. السؤال الذي وضعناه: كيف يبدو المتجر هادئًا وفاخرًا بينما يبقى الشراء قصيرًا وتبقى نسخة الهاتف سريعة؟"],
    dec: [
      ["Arabic first, in proper Modern Standard Arabic", "العربية أولًا، بالفصحى السليمة", "Right-to-left is the default layout, not a mirrored copy. English is one tap away.", "الاتجاه من اليمين إلى اليسار هو التخطيط الأصلي وليس نسخة معكوسة. والإنجليزية على بعد نقرة."],
      ["Size help before add to cart", "إرشاد المقاس قبل الإضافة إلى السلة", "Fit is the main reason for returns in fashion, so the size guide sits on the product, not in a footer.", "المقاس هو أهم سبب لإرجاع الملابس، لذلك يظهر دليل المقاسات في صفحة المنتج لا في ذيل الصفحة."],
      ["Prices in whole riyals, delivery promise up front", "أسعار بالريال الصحيح ووعد توصيل واضح", "No decimals, no surprises at checkout. The delivery window is shown before the buyer commits.", "بلا كسور وبلا مفاجآت عند الدفع. ويظهر موعد التوصيل قبل أن يلتزم المشتري."],
      ["WhatsApp for questions", "واتساب للاستفسار", "A direct line for sizing and orders, the way customers in the region already like to ask.", "قناة مباشرة للمقاسات والطلبات، كما اعتاد العملاء في المنطقة أن يسألوا."],
    ],
    screens: ["Home", "Collection", "Product", "الرئيسية", "المجموعة", "المنتج"],
  },
  {
    slug: "mirsa", alt: "A walnut-panelled villa living room in warm brown tones", items: [["Garden Court","2,240,000"],["Atrium Villa","3,890,000"],["Atelier","1,650,000"],["Timber","1,150,000"]], cls: "mirsa", num: "02", cur: "AED",
    name: "Mirsa Residences", kind: ["Property showcase · real estate", "عرض عقاري · تطوير عقاري"],
    line: ["Every unit readable at a glance, every enquiry one step.", "كل وحدة واضحة من النظرة الأولى، وكل استفسار بخطوة واحدة."],
    brief: ["A concept for a property developer in the UAE. The question: how do you let a buyer compare units quickly, see a floor plan without opening a PDF, and ask about a unit without a long form?",
            "تصوّر لمطوّر عقاري في الإمارات. السؤال: كيف يقارن المشتري الوحدات بسرعة، ويرى المخطط دون فتح ملف PDF، ويستفسر عن وحدة دون نموذج طويل؟"],
    dec: [
      ["Filters that match how people shop", "مرشّحات تشبه طريقة بحث الناس", "Bedrooms, size and price first. Results update in place with no page reload.", "غرف النوم والمساحة والسعر أولًا. وتتحدّث النتائج في مكانها دون إعادة تحميل."],
      ["Floor plan on the unit page", "المخطط داخل صفحة الوحدة", "The plan is drawn on the page with the area of each room, readable on a phone.", "يُعرض المخطط في الصفحة مع مساحة كل غرفة، ويُقرأ بوضوح على الهاتف."],
      ["Prices in whole dirhams", "أسعار بالدرهم الصحيح", "One clear number per unit, with the payment-plan summary beside it.", "رقم واضح واحد لكل وحدة، وبجانبه ملخّص خطة الدفع."],
      ["A three-field enquiry", "استفسار من ثلاثة حقول", "Name, phone and the unit. The sales team gets the unit reference with the message.", "الاسم والهاتف والوحدة. ويصل فريق المبيعات رقم الوحدة مع الرسالة."],
    ],
    screens: ["Home", "Units", "Floor plan", "الرئيسية", "الوحدات", "المخطط"],
  },
  {
    slug: "dune", alt: "A plum-toned guest room with white bedding and woven details", items: [["Dune room","780"],["Courtyard room","920"],["Family room","1,240"],["Roof suite","1,480"]], cls: "dune", num: "03", cur: "SAR",
    name: "Dune House", kind: ["Booking site · boutique stay", "موقع حجز · إقامة بوتيك"],
    line: ["A guesthouse site that makes the stay feel real before the booking.", "موقع بيت ضيافة يجعل الإقامة محسوسة قبل الحجز."],
    brief: ["A concept for a small desert-edge guesthouse in Saudi Arabia. The question: how does a very small place look established, and make requesting dates feel as easy as sending a message?",
            "تصوّر لبيت ضيافة صغير على أطراف الصحراء في السعودية. السؤال: كيف يبدو المكان الصغير راسخًا، ويصير طلب التواريخ سهلًا كإرسال رسالة؟"],
    dec: [
      ["Rooms shown by feeling, then by facts", "الغرف بالإحساس أولًا ثم بالتفاصيل", "Each room opens with a short description, then size, bed type and the nightly rate in whole riyals.", "تبدأ كل غرفة بوصف قصير، ثم المساحة ونوع السرير والسعر لليلة بالريال الصحيح."],
      ["A date request, not a payment form", "طلب تواريخ لا نموذج دفع", "Guests send dates and party size. The house confirms by message. No card is taken online.", "يرسل الضيف التواريخ وعدد الأشخاص ويؤكد البيت بالرسالة. لا تُؤخذ بطاقة عبر الموقع."],
      ["Getting there, explained", "الوصول موضّح", "Distance, the last stretch of road and arrival times are written plainly on the page.", "المسافة وآخر مقطع من الطريق وأوقات الوصول مكتوبة بوضوح في الصفحة."],
      ["Arabic and English with the same care", "العربية والإنجليزية بعناية متساوية", "Both languages are written, not machine-translated, and switch without losing your place.", "اللغتان مكتوبتان لا مترجمتان آليًا، وتتبدّلان دون أن تفقد موضعك."],
    ],
    screens: ["Rooms", "Request dates", "Getting there", "الغرف", "طلب التواريخ", "الوصول"],
  },
];


const IMG = { sahra: [2,3,4,5], mirsa: [2,3,4,5], dune: [2,3,4,5] };
const UNIT = { sahra: "", mirsa: "", dune: "" };
function gallery(p) {
  const per = p.slug === "dune" ? "/night" : "";
  const items = p.items.map((it, j) => `<figure><img src="img/${p.slug}-${IMG[p.slug][j]}.jpg" alt="" loading="lazy" width="500" height="625"><figcaption><b>${it[0]}</b><span dir="ltr">${p.cur} ${it[1]}${per}</span></figcaption></figure>`).join("");
  return `<div class="gallery">${items}</div>`;
}
/* decorative browser mockups (aria-hidden), drawn with CSS only */
function mock(p) {
  const n = p.name;
  const tag = k(`m.${p.slug}.tag`, p.line[0].replace(/\.$/, ""), p.line[1].replace(/\.$/, ""));
  const cta = k(`m.${p.slug}.cta`, p.slug === "sahra" ? "Shop the collection" : p.slug === "mirsa" ? "View units" : "Request dates",
                                   p.slug === "sahra" ? "تسوّقي المجموعة" : p.slug === "mirsa" ? "استعرض الوحدات" : "اطلب التواريخ");
  const tiles = p.slug === "sahra"
    ? `<i class="t1"></i><i class="t2"></i><i class="t3"></i>`
    : p.slug === "mirsa"
    ? `<i class="t1"><b></b></i><i class="t2"><b></b></i><i class="t3"><b></b></i>`
    : `<i class="t1"></i><i class="t2"></i><i class="t3"></i>`;
  return `<div class="mock ${p.cls}" aria-hidden="true">
    <div class="mock-bar"><span></span><span></span><span></span><em>${n.toLowerCase().replace(/ /g, "")}</em></div>
    <div class="mock-body">
      <div class="mock-nav"><b>${n.toUpperCase()}</b><u></u><u></u><u></u></div>
      <div class="mock-hero"><div><p class="mh" ${tag.split("data-i18n=")[1] ? "data-i18n=" + tag.split("data-i18n=")[1] : ""}>${p.line[0].replace(/\.$/, "")}</p><span class="mb" ${cta}>${p.slug === "sahra" ? "Shop the collection" : p.slug === "mirsa" ? "View units" : "Request dates"}</span></div><div class="mock-art"></div></div>
      <div class="mock-tiles">${tiles}</div>
    </div>
  </div>`;
}

/* ---------- WORK index ---------- */
let work = head("Our Work · FIRSTLIGHT", "Concept projects and the FIRSTLIGHT star identity. Concept work, not client work.");
work += `  <section class="wrap workhero" aria-labelledby="work-h">
    <div>
      <p class="eyebrow" ${k("w.eyebrow", "Our Work", "أعمالنا")}>Our Work</p>
      <h1 id="work-h" ${k("w.h1", "Concept projects, built the way we would build yours.", "مشاريع تصوّرية، نبنيها كما نبني مشروعك.")}>Concept projects, built the way we would build yours.</h1>
      <p class="lede" ${k("w.lede", "These are concept pieces we designed to show our standard. The brands are invented for the exercise. They are not client projects and carry no client results.", "هذه أعمال تصوّرية صمّمناها لنُظهر مستوى عملنا. العلامات مخترعة للتمرين، وليست مشاريع عملاء ولا تحمل نتائج عملاء.")}>These are concept pieces we designed to show our standard. The brands are invented for the exercise. They are not client projects and carry no client results.</p>
      <a class="cta secondary" href="star.html" ${k("w.star", "See the star identity", "شاهد هوية النجمة")}>See the star identity</a>
    </div>
    <p class="muted small" style="margin-top:8px">${T('w.ph','Photography: Pexels, free licence. Concept brands are invented.','التصوير: Pexels بترخيص مجاني. العلامات التصوّرية مخترعة.')}</p>
  </section>
  <section class="wrap" aria-label="Concept projects">
    <ul class="concepts" role="list">
`;
for (const p of P) {
  work += `      <li class="concept">
        <a href="work-${p.slug}.html" class="concept-link">
          <div class="shot"><img src="img/${p.slug}-1.jpg" alt="${p.alt}" width="1200" height="800"></div>
          <div class="concept-meta">
            <p class="eyebrow">${p.num} · <span ${k(`c.${p.slug}.kind`, p.kind[0], p.kind[1])}>${p.kind[0]}</span></p>
            <h2>${p.name}</h2>
            <p class="muted" ${k(`c.${p.slug}.line`, p.line[0], p.line[1])}>${p.line[0]}</p>
            <span class="more" ${k("w.open", "Open the concept", "افتح التصوّر")}>Open the concept</span>
          </div>
        </a>
      </li>
`;
}
work += `    </ul>
    <p class="muted small" ${k("w.note", "Concept work: invented brands, no real products, prices or clients. When we publish a real client project, it is shown with that client's approval.", "أعمال تصوّرية: علامات مخترعة بلا منتجات أو أسعار أو عملاء حقيقيين. وعندما ننشر مشروع عميل حقيقي، يكون ذلك بموافقته.")}>Concept work: invented brands, no real products, prices or clients. When we publish a real client project, it is shown with that client's approval.</p>
  </section>
  <section class="wrap" aria-labelledby="cta-h">
    <div class="ctaband">
      <h2 id="cta-h" ${k("w.cta", "Want this standard for your business?", "تريد هذا المستوى لنشاطك؟")}>Want this standard for your business?</h2>
      <a class="cta" href="contact.html" data-i18n="cta.btn">Discuss a project</a>
    </div>
  </section>
` + foot;
fs.writeFileSync(root + "work.html", work);

/* ---------- concept pages ---------- */
for (const p of P) {
  const i = P.indexOf(p), nx = P[(i + 1) % P.length];
  let h = head(`${p.name} · concept · FIRSTLIGHT`, p.line[0]);
  h += `  <section class="wrap concept-page" aria-labelledby="cp-h">
    <p class="crumb"><a href="work.html" ${k("cp.back", "← Our Work", "→ أعمالنا")}>← Our Work</a></p>
    <p class="eyebrow">${p.num} · <span data-i18n="c.${p.slug}.kind">${p.kind[0]}</span></p>
    <h1 id="cp-h">${p.name}</h1>
    <p class="badge" ${k("cp.badge", "Concept project · invented brand · not a client", "مشروع تصوّري · علامة مخترعة · ليس عميلًا")}>Concept project · invented brand · not a client</p>
    ${p.slug==="sahra"?`<p class="enter"><a class="cta big" href="concepts/sahra/index.html" ${k("cp.enter","Enter the full Sahra site →","ادخل إلى موقع سهرة الكامل ←")}>Enter the full Sahra site →</a> <span class="muted small" ${k("cp.enter2","Home, categories, product pages, about, contact. Concept work.","الرئيسية والفئات وصفحات المنتجات وعن سهرة وتواصل. عمل تصوري.")}>Home, categories, product pages, about, contact. Concept work.</span></p>`:p.slug==="mirsa"?`<p class="enter"><a class="cta big" href="concepts/mirsa/index.html" ${k("cp.enterm","Enter the full Mirsa site →","ادخل إلى موقع مرسى الكامل ←")}>Enter the full Mirsa site →</a> <span class="muted small" ${k("cp.enterm2","Home, residences, floor plans, location, contact. Concept work.","الرئيسية والمساكن والمخططات والموقع وتواصل. عمل تصوري.")}>Home, residences, floor plans, location, contact. Concept work.</span></p>`:p.slug==="dune"?`<p class="enter"><a class="cta big" href="concepts/dune/index.html" ${k("cp.enterd","Enter the full Dune site →","ادخل إلى موقع ديون الكامل ←")}>Enter the full Dune site →</a> <span class="muted small" ${k("cp.enterd2","Home, rooms and rates, request dates, getting there. Concept work.","الرئيسية والغرف والأسعار وطلب التواريخ والوصول. عمل تصوري.")}>Home, rooms and rates, request dates, getting there. Concept work.</span></p>`:""}
    <p class="lede" ${k(`cp.${p.slug}.brief`, p.brief[0], p.brief[1])}>${p.brief[0]}</p>
    <div class="cover"><img src="img/${p.slug}-1.jpg" alt="${p.alt}" width="1400" height="600"></div>
    <h2 ${k("cp.gal", "Selected pages, with illustrative prices", "صفحات مختارة بأسعار توضيحية")}>Selected pages, with illustrative prices</h2>
    ${gallery(p)}
    <h2 ${k("cp.dec", "What we decided, and why", "ما قرّرناه ولماذا")}>What we decided, and why</h2>
    <ul class="decisions" role="list">
`;
  p.dec.forEach((d, j) => {
    h += `      <li class="card"><span class="idx">0${j + 1}</span><h3 ${k(`cp.${p.slug}.d${j}h`, d[0], d[1])}>${d[0]}</h3><p ${k(`cp.${p.slug}.d${j}p`, d[2], d[3])}>${d[2]}</p></li>\n`;
  });
  h += `    </ul>
    <h2 ${k("cp.scr", "Screens designed", "الشاشات المصمَّمة")}>Screens designed</h2>
    <ul class="chips" role="list">${[0, 1, 2].map(j => `<li ${k(`cp.${p.slug}.s${j}`, p.screens[j], p.screens[j + 3])}>${p.screens[j]}</li>`).join("")}</ul>
    <p class="muted small" ${k(`cp.cur.${p.slug}`, `Prices in this concept are illustrative, in whole ${p.cur}. There is no real product behind them.`, p.cur === "SAR" ? "الأسعار في هذا التصوّر توضيحية بالريال السعودي الصحيح، ولا يوجد منتج حقيقي خلفها." : "الأسعار في هذا التصوّر توضيحية بالدرهم الصحيح، ولا يوجد منتج حقيقي خلفها.")}>Prices in this concept are illustrative, in whole ${p.cur}. There is no real product behind them.</p>
    <div class="ctaband">
      <h2 ${k("cp.cta", "Have a similar idea?", "لديك فكرة مشابهة؟")}>Have a similar idea?</h2>
      <div class="row center"><a class="cta" href="contact.html" data-i18n="cta.btn">Discuss a project</a>
      <a class="cta secondary" href="work-${nx.slug}.html" ${k("cp.next", "Next concept: " + nx.name, "التصوّر التالي: " + nx.name)}>Next concept: ${nx.name}</a></div>
    </div>
  </section>
` + foot;
  fs.writeFileSync(root + `work-${p.slug}.html`, h);
}

/* ---------- STAR identity page ---------- */
const codes = [["#1A120E", "Night", "ليل", "--c-900"], ["#3A2418", "Roast", "تحميص", "--c-700"], ["#6B4A2E", "Walnut", "جوز", "--c-500"], ["#AB8462", "Bronze", "برونز", "--c-200"], ["#D5C4AE", "Sand", "رمل", "--c-50"], ["#4A4A46", "Graphite", "جرافيت", "--c-800"]];
let s = head("The star · FIRSTLIGHT identity", "The FIRSTLIGHT star: how the mark is built, its colours, clear space and use.");
s += `  <section class="wrap star-hero" aria-labelledby="st-h">
    <p class="crumb"><a href="work.html" data-i18n="cp.back">← Our Work</a></p>
    <p class="eyebrow" ${k("st.eyebrow", "Identity", "الهوية")}>Identity</p>
    <h1 id="st-h" ${k("st.h1", "One star. A first light.", "نجمة واحدة. وضوء أول.")}>One star. A first light.</h1>
    <p class="lede" ${k("st.lede", "The FIRSTLIGHT mark is a four-point spark with curved sides. It is drawn on a single 24-unit grid so it stays sharp from a favicon to a shopfront.", "علامة FIRSTLIGHT شرارة بأربع رؤوس وجوانب منحنية. رُسمت على شبكة واحدة من 24 وحدة لتبقى حادة من أيقونة المتصفح حتى واجهة المحل.")}>The FIRSTLIGHT mark is a four-point spark with curved sides. It is drawn on a single 24-unit grid so it stays sharp from a favicon to a shopfront.</p>
    <div class="stage-lg" aria-hidden="true"><span class="rays"></span>${star(260, "bigstar")}</div>
  </section>

  <section class="wrap" aria-labelledby="co-h">
    <h2 id="co-h" ${k("st.con", "How it is built", "كيف رُسمت")}>How it is built</h2>
    <div class="twocol">
      <div class="construct" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="100%" height="100%">
          <g stroke="currentColor" stroke-opacity=".22" stroke-width=".08" fill="none">
            <path d="M0 6h24M0 12h24M0 18h24M6 0v24M12 0v24M18 0v24"/>
            <circle cx="12" cy="12" r="10.6"/><circle cx="12" cy="12" r="5.3"/><path d="M1.4 1.4l21.2 21.2M22.6 1.4L1.4 22.6"/>
          </g>
          <g style="color:var(--c-150)">${STAR}</g>
          <g fill="#D5C4AE"><circle cx="12" cy="1.4" r=".35"/><circle cx="20.6" cy="10" r=".35"/><circle cx="12" cy="18.6" r=".35"/><circle cx="3.4" cy="10" r=".35"/></g>
        </svg>
      </div>
      <ul class="points" role="list">
        <li ${k("st.p1", "Four points, one vertical and one horizontal axis. It reads the same upright and on a phone held sideways.", "أربعة رؤوس على محور رأسي وآخر أفقي. تُقرأ بالشكل نفسه قائمة أو على هاتف مقلوب.")}>Four points, one vertical and one horizontal axis. It reads the same upright and on a phone held sideways.</li>
        <li ${k("st.p2", "Curved sides pull each point toward the centre, so the star looks lit from inside rather than cut out.", "الجوانب المنحنية تشدّ كل رأس نحو المركز، فتبدو النجمة مضاءة من الداخل لا مقصوصة.")}>Curved sides pull each point toward the centre, so the star looks lit from inside rather than cut out.</li>
        <li ${k("st.p3", "One flat colour, no outline and no gradient on the mark itself, so it prints, embroiders and engraves without redrawing.", "لون واحد مسطّح بلا حدّ خارجي ولا تدرّج على العلامة نفسها، فتُطبع وتُطرَّز وتُحفر دون إعادة رسم.")}>One flat colour, no outline and no gradient on the mark itself, so it prints, embroiders and engraves without redrawing.</li>
      </ul>
    </div>
  </section>

  <section class="wrap" aria-labelledby="cl-h">
    <h2 id="cl-h" ${k("st.col", "Six colours", "ستة ألوان")}>Six colours</h2>
    <ul class="swatches" role="list">
`;
codes.forEach(c => { const light = ["#D5C4AE", "#AB8462"].includes(c[0]); s += `      <li><span class="sw${light ? " lt" : ""}" style="background:${c[0]}"></span><b ${k("sw." + c[1].replace(/ /g, ""), c[1], c[2])}>${c[1]}</b><code dir="ltr">${c[0]}</code></li>\n`; });
s += `    </ul>
  </section>

  <section class="wrap" aria-labelledby="lk-h">
    <h2 id="lk-h" ${k("st.lock", "The mark at work", "العلامة أثناء العمل")}>The mark at work</h2>
    <div class="lockups" aria-hidden="true">
      <div class="lk dark"><span class="hz">${star(40)}<b>FIRSTLIGHT</b></span></div>
      <div class="lk coral"><span class="st">${star(54)}<b>FIRSTLIGHT</b></span></div>
      <div class="lk paper"><span class="hz">${star(40)}<b>FIRSTLIGHT</b></span></div>
      <div class="lk icon"><span class="app">${star(62)}</span><span class="app sm">${star(30)}</span><span class="app xs">${star(16)}</span></div>
      <div class="lk pattern"><span></span></div>
      <div class="lk tag"><span class="card-mock">${star(26)}<em>FIRSTLIGHT</em><small ${k("st.card", "Digital creative studio", "استوديو إبداع رقمي")}>Digital creative studio</small></span></div>
    </div>
    <p class="muted small" ${k("st.note", "Shown: on night, on bronze, on paper, as an app icon at three sizes, as a pattern and on a card. Clear space around the mark is one quarter of its width. Smallest use: 16 px on screen.", "المعروض: على الليلي وعلى البرونزي وعلى الورق وكأيقونة تطبيق بثلاثة أحجام وكنقش وعلى بطاقة. المساحة الخالية حول العلامة ربع عرضها. أصغر استخدام: 16 بكسل على الشاشة.")}>Shown: on night, on bronze, on paper, as an app icon at three sizes, as a pattern and on a card. Clear space around the mark is one quarter of its width. Smallest use: 16 px on screen.</p>
  </section>
  <section class="wrap" aria-labelledby="cta-h">
    <div class="ctaband">
      <h2 id="cta-h" ${k("st.cta", "A mark for your business, drawn with the same care.", "علامة لنشاطك، مرسومة بالعناية نفسها.")}>A mark for your business, drawn with the same care.</h2>
      <a class="cta" href="contact.html" data-i18n="cta.btn">Discuss a project</a>
    </div>
  </section>
` + foot;
fs.writeFileSync(root + "star.html", s);

fs.writeFileSync(root + "work-i18n.js", "window.FL_EXTRA = " + JSON.stringify(X) + ";\n");
console.log("keys", Object.keys(X.en).length);
