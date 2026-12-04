// FIRSTLIGHT public website languages: English (primary), Arabic, Hybrid.
// Hybrid per the founder's definition: English-dominant with a few Arabic
// words. No-JS fallback is English (the HTML ships English by default).
(function () {
  "use strict";
  var STR = {
    en: {
      dir: "ltr", locale: "en",
      "meta.title": "FIRSTLIGHT · digital creative studio",
      "meta.desc": "FIRSTLIGHT · a creative studio that builds websites and online stores and improves existing ones.",
      "skip": "Skip to contact",
      "nav.home": "Home", "nav.services": "Services", "nav.work": "Our Work",
      "nav.process": "Our Process", "nav.about": "About", "nav.contact": "Contact",
      "nav.portal": "Client Portal",
      "intro.h2": "What we do",
      "hero.eyebrow": "A new vision",
      "hero.h1": "Begins.",
      "hero.sub": "Digital experiences, thoughtfully made.",
      "hero.lede": "We design and build websites and commerce experiences shaped around each business and its goals, with AI agents working under full human supervision.",
      "hero.cta": "Explore services",
      "hero.cta2": "Discuss a project",
      "services.h2": "Services",
      "services.sub": "Three service lines with custom project-based engagement.",
      "s1.h3": "Website Design & Development",
      "s1.p": "Purpose-built websites shaped around your brand, content and business goals.",
      "s2.h3": "E-commerce Solutions",
      "s2.p": "Plan and build online stores around products, operations and customer journeys.",
      "s3.h3": "Website Enhancement",
      "s3.p": "Improve structure, usability, performance and clarity of an existing website.",
      "svc.discuss": "Discuss a project",
      "engage.h3": "Engagement model",
      "engage.p": "Custom, project-based scope and pricing, with no fixed package prices shown.",
      "work.h2": "Our Work",
      "work.sub": "Approved portfolio and case studies only; no invented client claims.",
      "work.card": "Selected project",
      "work.ph": "Case study in preparation.",
      "work.note": "Project details and case studies are published only when approved for display.",
      "why.h2": "Why FIRSTLIGHT?",
      "why.p1": "A team of AI agents working 24 hours, with every important decision reviewed by the studio's founder personally.",
      "why.p2": "Hosting and accounts are yours: we build and hand over, and full ownership stays with you.",
      "why.p3": "Clear progress reports in simple language, with no complicated terminology.",
      "process.h2": "Our Process",
      "process.sub": "Discovery, definition, design and build, and handover.",
      "p1.h": "Discover", "p1.p": "Understand the goals, audience and project context.",
      "p2.h": "Define", "p2.p": "Agree on scope, deliverables and direction.",
      "p3.h": "Design & Build", "p3.p": "Create, implement and review the experience.",
      "p4.h": "Handover", "p4.p": "Deliver agreed files and provide the handover details.",
      "about.h2": "About",
      "about.sub": "Studio positioning, principles and approach.",
      "about.cardH": "About FIRSTLIGHT",
      "about.cardSub": "A creative studio focused on digital experiences.",
      "about.approach": "Our approach",
      "about.a1": "Thoughtful strategy before execution",
      "about.a2": "Clear scope and transparent communication",
      "about.a3": "Craft, usability and delivery discipline",
      "contact.h2": "Contact",
      "contact.sub": "Chat with the studio, or reach us directly.",
      "contact.cardH": "Start a conversation",
      "contact.cardSub": "Tell us what you are looking to create.",
      "chat.h3": "Chat with us",
      "chat.sub": "Write your enquiry here and we will reply in this same chat.",
      "chat.name": "Your name",
      "chat.contact": "Phone or email (optional)",
      "chat.message": "Your enquiry",
      "chat.send": "Start the chat",
      "chat.sendMsg": "Send",
      "chat.replyPh": "Write a message...",
      "chat.reset": "Start a new chat",
      "chat.failed": "Could not send. Try again.",
      "chat.needName": "Write your name first.",
      "chat.needMessage": "Write your enquiry first.",
      "chat.or": "Or email us",
      "details.h3": "Contact details",
      "details.sub": "Direct contact details.",
      "details.phone": "Phone", "details.wa": "WhatsApp", "details.waV": "Message us on WhatsApp", "footer.call": "Call", "footer.wa": "WhatsApp",
      "details.email": "Email", "details.emailV": "To be provided",
      "details.loc": "Location", "details.locV": "Egypt",
      "cta.h2": "Ready when you are.", "cta.btn": "Discuss a project",
      "form.name": "Name", "form.email": "Email", "form.phone": "Mobile number",
      "form.service": "Project type",
      "opt.unsure": "Not sure yet", "opt.website": "Website Design & Development",
      "opt.ecommerce": "E-commerce Solutions", "opt.enhance": "Website Enhancement",
      "form.message": "Tell us briefly",
      "form.consent": "I agree that FIRSTLIGHT contacts me about my project using the details I entered.",
      "form.submit": "Send enquiry",
      "form.ok": "We received your request. We will contact you soon.",
      "form.fallback": "Something went wrong, please try again.",
      "form.err": "There was a problem sending. Please try again in a little while.",
      "footer.tag": "PUBLIC WEBSITE",
      "footer": "FIRSTLIGHT · digital creative studio. All rights reserved."
    },
    ar: {
      dir: "rtl", locale: "ar",
      "meta.title": "FIRSTLIGHT · استوديو إبداعي رقمي",
      "meta.desc": "FIRSTLIGHT · استوديو إبداعي بيبني مواقع ومتاجر إلكترونية وبيحسّن المواقع القائمة.",
      "skip": "تخطَّ إلى التواصل",
      "nav.home": "الرئيسية", "nav.services": "الخدمات", "nav.work": "أعمالنا",
      "nav.process": "طريقة الشغل", "nav.about": "عنّا", "nav.contact": "تواصل",
      "nav.portal": "بوابة العميل",
      "intro.h2": "إيه اللي بنعمله",
      "hero.eyebrow": "رؤية جديدة",
      "hero.h1": "تبدأ من هنا.",
      "hero.sub": "تجارب رقمية مصنوعة بعناية.",
      "hero.lede": "بنصمم ونبني مواقع وتجارب تجارة إلكترونية على مقاس كل بيزنس وأهدافه، بذكاء اصطناعي شغال تحت إشراف بشري كامل.",
      "hero.cta": "اكتشف الخدمات",
      "hero.cta2": "اتكلم عن مشروع",
      "services.h2": "الخدمات",
      "services.sub": "تلات خطوط خدمة بتسعير مخصص لكل مشروع.",
      "s1.h3": "تصميم وتطوير المواقع",
      "s1.p": "مواقع مبنية على مقاس براندك ومحتواك وأهداف البيزنس بتاعك.",
      "s2.h3": "حلول التجارة الإلكترونية",
      "s2.p": "بنخطط ونبني متاجر إلكترونية حوالين المنتجات والعمليات ورحلة العملاء.",
      "s3.h3": "تحسين المواقع",
      "s3.p": "بنحسّن هيكل وسهولة استخدام وسرعة ووضوح موقعك القائم.",
      "svc.discuss": "اتكلم عن مشروع",
      "engage.h3": "موديل التعاقد",
      "engage.p": "نطاق وتسعير مخصص لكل مشروع، من غير باقات بأسعار ثابتة.",
      "work.h2": "أعمالنا",
      "work.sub": "أعمال معتمدة بس للعرض؛ مفيش ادعاءات عن عملاء مش حقيقيين.",
      "work.card": "مشروع مختار",
      "work.ph": "دراسة حالة قيد التجهيز.",
      "work.note": "تفاصيل المشاريع ودراسات الحالة بتتنشر بس بعد اعتمادها للعرض.",
      "why.h2": "ليه FIRSTLIGHT؟",
      "why.p1": "فريق وكلاء ذكاء اصطناعي شغال ٢٤ ساعة، وكل قرار مهم بيعدي على مؤسس الاستوديو شخصيًا.",
      "why.p2": "الاستضافة والحسابات بتاعتك أنت: إحنا نبني ونسلّم، والملكية كاملة ليك.",
      "why.p3": "تقارير تقدم واضحة بأسلوب بسيط، من غير مصطلحات معقدة.",
      "process.h2": "طريقة الشغل",
      "process.sub": "اكتشاف وتحديد، تصميم وبناء، وتسليم.",
      "p1.h": "اكتشاف", "p1.p": "نفهم الأهداف والجمهور وسياق المشروع.",
      "p2.h": "تحديد", "p2.p": "نتفق على النطاق والمخرجات والاتجاه.",
      "p3.h": "تصميم وبناء", "p3.p": "ننشئ وننفذ ونراجع التجربة.",
      "p4.h": "تسليم", "p4.p": "نسلّم الملفات المتفق عليها وتفاصيل التسليم.",
      "about.h2": "عنّا",
      "about.sub": "مكانة الاستوديو ومبادئه وطريقته.",
      "about.cardH": "عن FIRSTLIGHT",
      "about.cardSub": "استوديو إبداعي مركز على التجارب الرقمية.",
      "about.approach": "طريقتنا",
      "about.a1": "استراتيجية مدروسة قبل التنفيذ",
      "about.a2": "نطاق واضح وتواصل شفاف",
      "about.a3": "حرفية وسهولة استخدام والتزام بالتسليم",
      "contact.h2": "تواصل",
      "contact.sub": "ابعت استفسار عن مشروعك، أو تواصل مع الاستوديو مباشرة.",
      "contact.cardH": "ابدأ المحادثة",
      "contact.cardSub": "قولنا إنت بتدور على إيه.",
      "chat.h3": "اتكلم معانا",
      "chat.sub": "اكتب استفسارك هنا، وهنرد عليك في نفس الشات.",
      "chat.name": "اسمك",
      "chat.contact": "رقم الموبايل أو الإيميل (اختياري)",
      "chat.message": "استفسارك",
      "chat.send": "ابدأ الشات",
      "chat.sendMsg": "ابعت",
      "chat.replyPh": "اكتب رسالة...",
      "chat.reset": "ابدأ شات جديد",
      "chat.failed": "معرفتش أبعت. جرب تاني.",
      "chat.needName": "اكتب اسمك الأول.",
      "chat.needMessage": "اكتب استفسارك الأول.",
      "chat.or": "أو راسلنا بالإيميل",
      "details.h3": "بيانات التواصل",
      "details.sub": "بيانات التواصل المباشر.",
      "details.phone": "الهاتف", "details.wa": "واتساب", "details.waV": "راسلنا على واتساب", "footer.call": "اتصل", "footer.wa": "واتساب",
      "details.email": "البريد الإلكتروني", "details.emailV": "هيتوفر قريب",
      "details.loc": "الموقع", "details.locV": "مصر",
      "cta.h2": "جاهزين لما تكون جاهز.", "cta.btn": "اتكلم عن مشروع",
      "form.name": "الاسم", "form.email": "البريد الإلكتروني", "form.phone": "رقم الموبايل",
      "form.service": "نوع المشروع",
      "opt.unsure": "لسه مش متأكد", "opt.website": "تصميم وتطوير موقع",
      "opt.ecommerce": "حلول تجارة إلكترونية", "opt.enhance": "تحسين موقع",
      "form.message": "احكِ لنا باختصار",
      "form.consent": "موافق إن FIRSTLIGHT يتواصل معايا بخصوص مشروعي على البيانات اللي دخلتها.",
      "form.submit": "أرسل الاستفسار",
      "form.ok": "وصلنا طلبك، هنتواصل معاك قريب.",
      "form.fallback": "حصلت مشكلة، جرب تاني.",
      "form.err": "حصلت مشكلة في الإرسال، جرب تاني بعد شوية.",
      "footer.tag": "الموقع العام",
      "footer": "FIRSTLIGHT · استوديو إبداعي رقمي. كل الحقوق محفوظة."
    }
  };
  if (window.FL_EXTRA) { for (var L in window.FL_EXTRA) { for (var kk in window.FL_EXTRA[L]) { STR[L][kk] = window.FL_EXTRA[L][kk]; } } }
  var KEY = "fl.web.lang";
  function getLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && STR[q]) return q;
    try { var l = localStorage.getItem(KEY); return STR[l] ? l : "en"; } catch (e) { return "en"; }
  }
  function t(k) { var s = STR[getLang()]; return s[k] || STR.en[k] || k; }
  function apply() {
    var s = STR[getLang()];
    document.documentElement.lang = s.locale;
    document.documentElement.dir = s.dir;
    document.title = t("meta.title");
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t("meta.desc"));
    // Latin words inside an Arabic line need bidi isolation, or the trailing
    // Arabic question mark lands on the wrong side of the brand name.
    function isolate(v) { return String(v).replace(/FIRSTLIGHT/g, '<bdi class="b">FIRSTLIGHT</bdi>'); }
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var v = t(nodes[i].getAttribute("data-i18n"));
      if (nodes[i].tagName === "OPTION" || nodes[i].tagName === "TITLE") nodes[i].textContent = v;
      else nodes[i].innerHTML = isolate(v);
    }
    var picks = document.querySelectorAll("[data-lang]");
    for (var j = 0; j < picks.length; j++) {
      picks[j].setAttribute("aria-current", picks[j].getAttribute("data-lang") === getLang() ? "true" : "false");
    }
  }
  function setLang(l) {
    if (!STR[l]) return;
    try { localStorage.setItem(KEY, l); } catch (e) { /* private mode */ }
    apply();
  }
  var qlang = new URLSearchParams(location.search).get("lang");
  if (qlang && STR[qlang]) { try { localStorage.setItem(KEY, qlang); } catch (e) { /* private mode */ } }
  window.FLWEB = { t: t, getLang: getLang, setLang: setLang };
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest ? ev.target.closest("[data-lang]") : null;
    if (a) { ev.preventDefault(); setLang(a.getAttribute("data-lang")); }
  });
  apply();
})();

(function () {
  "use strict";
  var hdr = document.querySelector(".site-header"), btn = document.getElementById("menu-btn"), nav = document.getElementById("site-nav");
  if (!hdr || !btn || !nav) return;
  function label() { var ar = document.documentElement.lang === "ar"; btn.setAttribute("aria-label", ar ? "\u0627\u0641\u062a\u062d \u0627\u0644\u0642\u0627\u0626\u0645\u0629" : "Open menu"); }
  function set(open) {
    hdr.classList.toggle("nav-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("nav-locked", open);
    if (open) { var a = nav.querySelector("a"); if (a) a.focus(); }
  }
  btn.addEventListener("click", function () { set(!hdr.classList.contains("nav-open")); });
  document.getElementById("nav-scrim").addEventListener("click", function () { set(false); });
  nav.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("a[href]:not([data-lang])")) set(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && hdr.classList.contains("nav-open")) { set(false); btn.focus(); } });
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-lang]")) setTimeout(label, 0); });
  label();
})();
