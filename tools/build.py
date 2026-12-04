#!/usr/bin/env python3
"""FIRSTLIGHT site generator. Run once; it writes plain static files (no build step on the host).
EN pages go to the repo root, AR pages to /ar/. Copy lives in this file so both languages stay in step."""
import os, sys, json, html

OUT = sys.argv[1]
BASE = "https://syren27-source.github.io/firstlight-site/"
PHONE_DISPLAY = "01042563802"
PHONE_TEL = "+201042563802"
WA = "https://wa.me/201042563802"
EMAIL = "firstlight27.eg@gmail.com"
CHAT_API = "https://firstlight-api.nuvera-scents27.workers.dev"
VER = "20261204r"

PAGES = ["index", "services", "work", "process", "about", "contact"]

# Brand mark: diamond, half sun on a horizon line, vertical ray. Flat colours, no gradient.
REFL = ('<path class="mk-rf" d="M19 42h26" stroke-width="1.5" stroke-linecap="round" stroke-opacity=".75"/>'
        '<path class="mk-rf" d="M24 46.5h16" stroke-width="1.5" stroke-linecap="round" stroke-opacity=".45"/>'
        '<path class="mk-rf" d="M28 51h8" stroke-width="1.5" stroke-linecap="round" stroke-opacity=".22"/>')

def mark(size=28, cls="mark"):
    """Brand mark: diamond, half sun on a horizon line, vertical ray above the sun, three fading reflection lines below.
    Colours come from CSS variables (--mk-*), so the dark and light logo versions need no extra markup."""
    return (f'<svg class="{cls}" viewBox="0 0 64 64" width="{size}" height="{size}" aria-hidden="true" focusable="false">'
            '<path class="mk-d" d="M32 2 62 32 32 62 2 32Z" stroke-width="1.5"/>'
            '<path class="mk-ray" d="M32 11v14" stroke-width="1.5" stroke-linecap="round"/>'
            '<path class="mk-sun" d="M21 37a11 11 0 0 1 22 0Z"/>'
            '<path class="mk-hz" d="M13 37h38" stroke-width="1.5" stroke-linecap="round"/>'
            + REFL + '</svg>')

def sun_art():
    # Large decorative mark for the hero. Parallax target (data-parallax).
    return ('<svg class="sun-art" viewBox="0 0 600 600" aria-hidden="true" focusable="false" data-parallax="0.12">'
            '<path class="mk-d" d="M300 20 580 300 300 580 20 300Z" stroke-width="1" stroke-opacity=".6"/>'
            '<path class="mk-d" d="M300 90 510 300 300 510 90 300Z" stroke-width=".6" stroke-opacity=".3"/>'
            '<path class="mk-ray" d="M300 100v118" stroke-width="1" stroke-opacity=".8"/>'
            '<path class="mk-sun" d="M180 330a120 120 0 0 1 240 0Z"/>'
            '<path class="mk-hz" d="M60 330h480" stroke-width="1" stroke-opacity=".7"/>'
            '<path class="mk-rf" d="M130 372h340" stroke-width="1" stroke-opacity=".55"/>'
            '<path class="mk-rf" d="M190 414h220" stroke-width="1" stroke-opacity=".34"/>'
            '<path class="mk-rf" d="M240 456h120" stroke-width="1" stroke-opacity=".18"/>'
            '</svg>')

ARROW = '<span class="arr" aria-hidden="true">&rarr;</span>'

# ------------------------------------------------------------------ copy
def C(L):
    """All copy, keyed per language. L is 'en' or 'ar'."""
    t = (lambda en, ar: en if L == "en" else ar)
    return t

# ------------------------------------------------------------------ shell
NAV = [("index", "Home", "الرئيسية"), ("services", "Services", "الخدمات"), ("work", "Our Work", "أعمالنا"),
       ("process", "Our Process", "طريقة عملنا"), ("about", "About", "من نحن"), ("contact", "Contact", "تواصل")]

META = {
    "index": ("FIRSTLIGHT | Websites and online stores, crafted to sell",
              "FIRSTLIGHT | مواقع ومتاجر إلكترونية تبيع بفخامة",
              "FIRSTLIGHT is a digital creative studio in Egypt. We design and build websites and online stores, and improve existing ones.",
              "FIRSTLIGHT استوديو إبداعي رقمي في مصر. نصمّم ونبني المواقع والمتاجر الإلكترونية ونطوّر المواقع القائمة."),
    "services": ("Services | FIRSTLIGHT", "الخدمات | FIRSTLIGHT",
                 "Website design and development, e-commerce, and website enhancement. Each project is scoped and quoted individually.",
                 "تصميم وتطوير المواقع، المتاجر الإلكترونية، وتطوير المواقع القائمة. كل مشروع يُحدَّد ويُسعَّر على حدة."),
    "work": ("Our Work | FIRSTLIGHT", "أعمالنا | FIRSTLIGHT",
             "Three concept projects built to show our standard: a modest fashion store, a property showcase and a boutique stay. Concepts, not client work.",
             "ثلاثة مشاريع تصورية تُظهر مستوى عملنا: متجر أزياء محتشمة، عرض عقاري، وإقامة بوتيك. أعمال تصورية وليست مشاريع عملاء."),
    "process": ("Our Process | FIRSTLIGHT", "طريقة عملنا | FIRSTLIGHT",
                "Four steps from first conversation to handover: discover, design, build, launch.",
                "أربع خطوات من أول حديث حتى التسليم: نفهم، نصمّم، نبني، نُطلق."),
    "about": ("About | FIRSTLIGHT", "من نحن | FIRSTLIGHT",
              "A founder-led studio. Every project is reviewed by a person, and everything we build belongs to you.",
              "استوديو يقوده مؤسسه. كل مشروع يراجعه إنسان، وكل ما نبنيه يبقى ملكك."),
    "contact": ("Contact | FIRSTLIGHT", "تواصل | FIRSTLIGHT",
                "Chat with the studio, send a short enquiry, or reach us on WhatsApp and email.",
                "تحدّث مع الاستوديو، أو أرسل استفساراً مختصراً، أو راسلنا على واتساب والبريد."),
}


def head(page, L):
    t = lambda en, ar: en if L == "en" else ar
    i = {"en": 0, "ar": 1}[L]
    title = META[page][i]
    desc = META[page][2 + i]
    fn = "" if page == "index" else page + ".html"
    en_url = BASE + fn
    ar_url = BASE + "ar/" + fn
    canon = en_url if L == "en" else ar_url
    R = "" if L == "en" else "../"
    ld = ""
    if page == "index":
        data = {"@context": "https://schema.org", "@type": "ProfessionalService", "name": "FIRSTLIGHT",
                "alternateName": "FIRSTLIGHT Digital Creative Studio", "url": BASE,
                "logo": BASE + "img/favicon.svg", "image": BASE + "img/og.png",
                "description": META["index"][2], "email": EMAIL, "telephone": PHONE_TEL,
                "areaServed": "Egypt", "address": {"@type": "PostalAddress", "addressCountry": "EG"},
                "knowsLanguage": ["en", "ar"],
                "serviceType": ["Website design and development", "E-commerce", "Website enhancement"]}
        ld = '<script type="application/ld+json">' + json.dumps(data, ensure_ascii=False) + '</script>\n'
    return f'''<!DOCTYPE html>
<html lang="{L}" dir="{'ltr' if L=='en' else 'rtl'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
<meta name="theme-color" content="#351016">
<meta name="color-scheme" content="dark">
<link rel="canonical" href="{canon}">
<link rel="alternate" hreflang="en" href="{en_url}">
<link rel="alternate" hreflang="ar" href="{ar_url}">
<link rel="alternate" hreflang="x-default" href="{en_url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="FIRSTLIGHT">
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:url" content="{canon}">
<meta property="og:image" content="{BASE}img/og.png">
<meta property="og:locale" content="{'en_US' if L=='en' else 'ar_EG'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{html.escape(title)}">
<meta name="twitter:description" content="{html.escape(desc)}">
<meta name="twitter:image" content="{BASE}img/og.png">
<link rel="icon" type="image/svg+xml" href="{R}img/favicon.svg">
<link rel="preload" href="{R}fonts/{'cormorant-garamond-latin-500-normal.woff2' if L=='en' else 'amiri-arabic-700-normal.woff2'}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{R}css/fonts.css?v={VER}">
<link rel="stylesheet" href="{R}css/site.css?v={VER}">
{ld}</head>
'''


def header(page, L):
    t = lambda en, ar: en if L == "en" else ar
    R = "" if L == "en" else "../"
    other = "ar/" if L == "en" else "../"
    fn = "" if page == "index" else page + ".html"
    # language switch points to the same page in the other language
    sw = (("ar/" + fn) if L == "en" else ("../" + fn)) or ("ar/" if L == "en" else "../")
    if L == "ar" and page == "index":
        sw = "../"
    if L == "en" and page == "index":
        sw = "ar/"
    items = []
    for p, en, ar in NAV:
        href = R + ("" if p == "index" else p + ".html")
        if L == "ar":
            href = "./" if p == "index" else p + ".html"
        cur = ' aria-current="page"' if p == page else ""
        items.append(f'<li><a href="{href or "./"}"{cur}>{t(en, ar)}</a></li>')
    home = "./" if L == "en" else "./"
    contact = "contact.html"
    portal = R + "portal/"
    return f'''<body>
<a class="skip" href="#main">{t("Skip to content", "تخطَّ إلى المحتوى")}</a>
<header class="site-header" id="top-bar">
  <div class="wrap header-row">
    <a class="brand" href="{home}" aria-label="FIRSTLIGHT, {t('home', 'الرئيسية')}">{mark(30)}<span class="wordmark">FIRSTLIGHT</span></a>
    <button type="button" class="menu-btn" id="menu-btn" aria-controls="site-nav" aria-expanded="false" aria-label="{t('Open menu', 'افتح القائمة')}" data-open="{t('Open menu', 'افتح القائمة')}" data-close="{t('Close menu', 'أغلق القائمة')}"><span></span><span></span></button>
    <nav id="site-nav" aria-label="{t('Main', 'التنقل الرئيسي')}">
      <ul class="nav">
        {''.join(items)}
      </ul>
      <div class="nav-tools">
        <a class="lang" href="{sw}" hreflang="{'ar' if L=='en' else 'en'}" lang="{'ar' if L=='en' else 'en'}" data-set-lang="{'ar' if L=='en' else 'en'}">{t('عربي', 'EN')}</a>
        <a class="portal" href="{portal}">{t('Client Portal', 'بوابة العميل')}</a>
        <a class="btn btn-sm" href="{contact}">{t('Book a free consultation', 'احجز استشارة مجانية')}</a>
      </div>
    </nav>
  </div>
</header>
<main id="main">
'''


def footer(page, L):
    t = lambda en, ar: en if L == "en" else ar
    R = "" if L == "en" else "../"
    nav = "".join(f'<li><a href="{("./" if p=="index" else p+".html")}">{t(en, ar)}</a></li>' for p, en, ar in NAV)
    return f'''</main>
<footer class="site-footer">
  <div class="wrap foot-grid">
    <div class="foot-brand">
      <div class="lockup">{mark(54)}<div><div class="wordmark lg">FIRSTLIGHT</div><div class="tagline">DIGITAL CREATIVE STUDIO</div></div></div>
      <p class="muted">{t("Websites and online stores for businesses in Egypt and the Gulf.", "مواقع ومتاجر إلكترونية للأعمال في مصر والخليج.")}</p>
    </div>
    <nav aria-label="{t('Footer', 'روابط التذييل')}"><ul class="foot-links">{nav}<li><a href="{R}portal/">{t('Client Portal', 'بوابة العميل')}</a></li></ul></nav>
    <div class="foot-contact">
      <p><a href="tel:{PHONE_TEL}" dir="ltr">{PHONE_DISPLAY}</a></p>
      <p><a href="{WA}" target="_blank" rel="noopener">{t('WhatsApp', 'واتساب')}<span class="sr"> {t('(opens in a new tab)', '(يفتح في تبويب جديد)')}</span></a></p>
      <p><a href="mailto:{EMAIL}" dir="ltr">{EMAIL}</a></p>
    </div>
  </div>
  <div class="wrap foot-base"><p>&copy; 2026 FIRSTLIGHT. {t('All rights reserved.', 'جميع الحقوق محفوظة.')}</p></div>
</footer>
'''


def scripts(L, extra=""):
    R = "" if L == "en" else "../"
    return f'{extra}<script src="{R}js/site.js?v={VER}" defer></script>\n</body>\n</html>\n'


def cta_band(L):
    t = lambda en, ar: en if L == "en" else ar
    return f'''<section class="wrap band" aria-labelledby="band-h">
  <div class="band-in rv">
    {mark(40)}
    <h2 id="band-h" class="display-2">{t("Let's make your first light.", "لنصنع معاً بداية مشروعك.")}</h2>
    <p class="muted">{t("A free first conversation. No obligation, no pressure.", "أول حديث بيننا مجاني، بلا التزام وبلا ضغط.")}</p>
    <a class="btn" href="contact.html">{t("Book a free consultation", "احجز استشارة مجانية")} {ARROW}</a>
  </div>
</section>
'''

# ------------------------------------------------------------------ pages

def page_index(L):
    t = lambda en, ar: en if L == "en" else ar
    R = "" if L == "en" else "../"
    svc = [
        ("01", t("Website Design & Development", "تصميم وتطوير المواقع"),
         t("A site that makes a small business look established, loads fast on a phone, and turns visits into enquiries.",
           "موقع يجعل نشاطك الصغير يبدو راسخاً، ويفتح بسرعة على الهاتف، ويحوّل الزيارات إلى استفسارات.")),
        ("02", t("E-commerce", "المتاجر الإلكترونية"),
         t("An online store built around your products and how your customers actually buy.",
           "متجر إلكتروني مبني حول منتجاتك وطريقة شراء عملائك الفعلية.")),
        ("03", t("Website Enhancement", "تطوير المواقع القائمة"),
         t("A clearer, faster, better-looking version of the site you already have, without starting over.",
           "نسخة أوضح وأسرع وأجمل من موقعك الحالي، دون البدء من الصفر.")),
    ]
    cards = "".join(f'''<li class="svc rv"><span class="idx">{n}</span><h3>{h}</h3><p>{p}</p><p class="quote-note">{t("Quoted individually", "تسعير مستقل لكل مشروع")}</p><a class="link" href="services.html">{t("Details", "التفاصيل")} {ARROW}</a></li>''' for n, h, p in svc)
    works = [
        ("sahra", "Sahra", t("Online store, modest fashion", "متجر إلكتروني، أزياء محتشمة"), R + "img/w-sahra.webp", t("A structured cognac leather bag on a pedestal in warm studio light", "حقيبة جلدية بلون الكونياك على قاعدة تحت إضاءة استوديو دافئة"), 1100, 733),
        ("mirsa", "Mirsa Residences", t("Property showcase", "عرض عقاري"), R + "img/w-mirsa.webp", t("A walnut-panelled villa living room in warm brown tones", "غرفة معيشة في فيلا بألواح الجوز بدرجات بنية دافئة"), 1200, 800),
        ("dune", "Dune House", t("Booking site, boutique stay", "موقع حجز، إقامة بوتيك"), R + "img/w-dune.webp", t("A plum-toned guest room with white bedding and woven details", "غرفة ضيافة بدرجات البرقوق وفراش أبيض وتفاصيل منسوجة"), 1200, 800),
    ]
    wk = "".join(f'''<li class="wk rv"><a href="work.html#{s}"><div class="shot"><img src="{img}" alt="{alt}" width="{w}" height="{h}" loading="lazy" decoding="async"></div><div class="wk-meta"><span class="tag">{t("Concept", "عمل تصوري")}</span><h3>{n}</h3><p class="muted">{k}</p></div></a></li>''' for s, n, k, img, alt, w, h in works)
    steps = [(t("Discover", "نفهم"), t("We listen first: your business, your customers, what the site has to do.", "نبدأ بالاستماع: نشاطك، عملاؤك، وما يجب أن يحققه الموقع.")),
             (t("Design", "نصمّم"), t("Structure, look and wording, shown to you before anything is built.", "الهيكل والمظهر والصياغة، نعرضها عليك قبل أي بناء.")),
             (t("Build", "نبني"), t("A fast, clean site that works from a small phone to a wide screen.", "موقع سريع ونظيف يعمل من الهاتف الصغير حتى الشاشة العريضة.")),
             (t("Launch", "نُطلق"), t("We publish, hand over the keys, and explain it in plain language.", "ننشر الموقع، ونسلّمك مفاتيحه، ونشرح كل شيء بلغة بسيطة."))]
    st = "".join(f'<li class="step rv"><span class="idx">0{i+1}</span><h3>{h}</h3><p>{p}</p></li>' for i, (h, p) in enumerate(steps))
    why = [(t("Ownership stays with you", "الملكية تبقى لك"), t("Your domain, hosting and accounts are in your name. We build and hand over.", "النطاق والاستضافة والحسابات بأسمك. نحن نبني ونسلّم.")),
           (t("Plain-language reporting", "تقارير بلغة بسيطة"), t("Short updates you can read in a minute, with no jargon.", "تحديثات قصيرة تُقرأ في دقيقة، بلا مصطلحات معقّدة.")),
           (t("Reviewed by a person", "مراجعة بشرية"), t("Every project is checked by the founder before it reaches you.", "كل مشروع يراجعه المؤسس بنفسه قبل أن يصلك."))]
    wy = "".join(f'<li class="rv"><h3>{h}</h3><p>{p}</p></li>' for h, p in why)
    return f'''<section class="hero" aria-labelledby="hero-h">
  <div class="wrap hero-in">
    <div class="hero-copy">
      <p class="eyebrow">DIGITAL CREATIVE STUDIO</p>
      <h1 id="hero-h" class="display-1">{t("Websites and online stores, crafted to sell.", "نصمم مواقع ومتاجر إلكترونية تبيع بفخامة.")}</h1>
      <p class="lede">{t("For businesses that want to look established online and turn visits into enquiries and orders.", "لأصحاب الأعمال الذين يريدون حضوراً راسخاً على الإنترنت، وزيارات تتحول إلى استفسارات وطلبات.")}</p>
      <div class="actions"><a class="btn" href="contact.html">{t("Book a free consultation", "احجز استشارة مجانية")} {ARROW}</a><a class="btn btn-ghost" href="work.html">{t("View our work", "شاهد أعمالنا")}</a></div>
    </div>
    <div class="hero-art">{sun_art()}</div>
  </div>
  <div class="horizon" aria-hidden="true"></div>
</section>

<div class="tone-light">
<section class="wrap statement" aria-label="{t('Positioning', 'ما نقدمه')}">
  <p class="display-3 rv">{t("We make fewer things, and make them better. A clear site, a calm shop, a design that feels like it belongs to you.", "نصنع أقل، ونصنع أفضل. موقع واضح، متجر هادئ، وتصميم يشبهك.")}</p>
</section>
</div>

<section class="wrap section" aria-labelledby="svc-h">
  <div class="sec-head"><p class="eyebrow">{t("Services", "الخدمات")}</p><h2 id="svc-h" class="display-2">{t("What we do", "ماذا نفعل")}</h2></div>
  <ul class="svc-grid" role="list">{cards}</ul>
</section>

<section class="wrap section" aria-labelledby="work-h">
  <div class="sec-head"><p class="eyebrow">{t("Selected work", "أعمال مختارة")}</p><h2 id="work-h" class="display-2">{t("Built to show our standard", "أعمال تُظهر مستوانا")}</h2><p class="muted">{t("Three concept projects. They are not client work and carry no client results.", "ثلاثة مشاريع تصورية. ليست أعمال عملاء ولا تحمل نتائج عملاء.")}</p></div>
  <ul class="wk-grid" role="list">{wk}</ul>
  <p class="more"><a class="link" href="work.html">{t("All projects", "كل المشاريع")} {ARROW}</a></p>
</section>

<div class="tone-light">
<section class="wrap section" aria-labelledby="proc-h">
  <div class="sec-head"><p class="eyebrow">{t("Process", "طريقة العمل")}</p><h2 id="proc-h" class="display-2">{t("Four steps, no surprises", "أربع خطوات بلا مفاجآت")}</h2></div>
  <ol class="steps" role="list">{st}</ol>
</section>
</div>

<section class="wrap section" aria-labelledby="why-h">
  <div class="sec-head"><p class="eyebrow">{t("Why FIRSTLIGHT", "لماذا FIRSTLIGHT")}</p><h2 id="why-h" class="display-2">{t("A studio you can hold to account", "استوديو تستطيع محاسبته")}</h2></div>
  <ul class="why" role="list">{wy}</ul>
  <p class="aside rv">{t("We use AI tools to move faster on drafts and routine work. People make the decisions and check the result.", "نستخدم أدوات الذكاء الاصطناعي لنُنجز المسودات والأعمال الروتينية أسرع. أما القرارات ومراجعة النتيجة فبيد أشخاص.")}</p>
</section>

<!-- PLACEHOLDER: testimonial slot. Hidden until a real, approved client quote exists.
     To use: remove the hidden attribute and fill the quote, client name, business, and link.
     Supply: quote text (EN + AR), client name, business, written permission to publish. -->
<section class="wrap section proof" data-placeholder="testimonial" hidden aria-label="{t('Client testimonial', 'رأي عميل')}">
  <figure class="quote"><blockquote><p>[Client quote, EN / AR]</p></blockquote><figcaption>[Client name], [Business]</figcaption></figure>
</section>
<!-- PLACEHOLDER: metrics slot. Hidden until a real, verifiable result exists.
     To use: remove the hidden attribute and replace the three dd values.
     Supply: up to 3 real numbers with what they measure and the period (no estimates). -->
<section class="wrap section proof" data-placeholder="metrics" hidden aria-label="{t('Results', 'النتائج')}">
  <dl class="metrics"><div><dt>[Metric label]</dt><dd>[Value]</dd></div><div><dt>[Metric label]</dt><dd>[Value]</dd></div><div><dt>[Metric label]</dt><dd>[Value]</dd></div></dl>
</section>

{cta_band(L)}'''


def page_services(L):
    t = lambda en, ar: en if L == "en" else ar
    S = [
        ("website", t("Website Design & Development", "تصميم وتطوير المواقع"),
         t("A website that makes your business look established and gives visitors one clear next step.", "موقع يجعل نشاطك يبدو راسخاً، ويمنح الزائر خطوة تالية واضحة."),
         [t("Page structure and wording direction", "هيكل الصفحات واتجاه الصياغة"), t("Custom visual design in your brand", "تصميم بصري مخصص بهويتك"),
          t("Mobile-first build, fast and accessible", "بناء يبدأ من الهاتف، سريع وسهل الاستخدام"), t("Basic search-engine setup", "إعداد أساسي لمحركات البحث"), t("Handover and a plain-language guide", "تسليم ودليل بلغة بسيطة")],
         t("Clinics, firms, studios and small businesses that need a credible home online.", "العيادات والشركات والاستوديوهات والأنشطة الصغيرة التي تحتاج حضوراً موثوقاً على الإنترنت.")),
        ("store", t("E-commerce", "المتاجر الإلكترونية"),
         t("An online store shaped around your products, so customers find, trust and order.", "متجر إلكتروني مبني حول منتجاتك، ليجد العميل ويثق ويطلب."),
         [t("Catalogue and product page design", "تصميم الكتالوج وصفحات المنتجات"), t("Cart and checkout flow", "مسار السلة والدفع"),
          t("Order and enquiry handling set-up", "إعداد استقبال الطلبات والاستفسارات"), t("Mobile-first, image-optimised pages", "صفحات تبدأ من الهاتف وصور محسّنة"), t("Handover and training on running it", "تسليم وتدريب على إدارته")],
         t("Brands and makers selling products directly: fashion, home, beauty, food.", "العلامات والحرفيون الذين يبيعون منتجاتهم مباشرة: أزياء، منزل، عناية، طعام.")),
        ("enhance", t("Website Enhancement", "تطوير المواقع القائمة"),
         t("A clearer, faster, better-looking version of the site you already have.", "نسخة أوضح وأسرع وأجمل من موقعك الحالي."),
         [t("Written review of what holds the site back", "مراجعة مكتوبة لما يعيق الموقع"), t("Layout, copy and navigation fixes", "تحسين التخطيط والنصوص والتنقل"),
          t("Speed and mobile improvements", "تحسين السرعة والعرض على الهاتف"), t("Accessibility and search clean-up", "تحسين سهولة الاستخدام والبحث"), t("A before and after summary", "ملخص قبل وبعد")],
         t("Businesses with a site that works but looks dated, loads slowly or fails on phones.", "أنشطة لديها موقع يعمل لكنه قديم الشكل أو بطيء أو لا يناسب الهاتف.")),
    ]
    blocks = ""
    for i, (sid, h, out, dl, who) in enumerate(S):
        lis = "".join(f"<li>{x}</li>" for x in dl)
        blocks += f'''<article class="svc-row rv" id="{sid}"><div class="svc-num"><span class="idx">0{i+1}</span></div><div class="svc-body"><h2 class="display-3">{h}</h2><p class="lede">{out}</p>
<div class="two"><div><h3 class="label">{t("What you get", "ما تحصل عليه")}</h3><ul class="ticks">{lis}</ul></div><div><h3 class="label">{t("Who it is for", "لمن هذه الخدمة")}</h3><p>{who}</p><p class="quote-note">{t("Quoted individually", "تسعير مستقل لكل مشروع")}</p></div></div></div></article>'''
    return f'''<section class="page-head wrap"><p class="eyebrow">{t("Services", "الخدمات")}</p><h1 class="display-1">{t("Three services, each scoped to you.", "ثلاث خدمات، كل منها على مقاس مشروعك.")}</h1><p class="lede">{t("Every project is different, so every project is quoted individually after a short conversation. Ask in the chat and we reply with a clear quote.", "كل مشروع مختلف، لذلك يُسعَّر كل مشروع على حدة بعد حديث قصير. اسألنا في الشات وسنرد بعرض واضح.")}</p></section>
<section class="wrap services-list">{blocks}</section>
{cta_band(L)}'''


def page_work(L):
    t = lambda en, ar: en if L == "en" else ar
    R = "" if L == "en" else "../"
    cs = [
        ("sahra", "Sahra", t("Online store, modest fashion", "متجر إلكتروني، أزياء محتشمة"), R + "img/w-sahra.webp",
         t("A structured cognac leather bag on a pedestal in warm studio light", "حقيبة جلدية بلون الكونياك على قاعدة تحت إضاءة استوديو دافئة"),
         t("Many fashion shops feel crowded on a phone, and shoppers leave before they find a piece.", "كثير من متاجر الأزياء تبدو مزدحمة على الهاتف، فيغادر المتسوق قبل أن يجد قطعته."),
         t("An editorial layout with few products per screen, large imagery, and a short path from category to product.", "تخطيط تحريري بمنتجات قليلة في الشاشة، وصور كبيرة، ومسار قصير من القسم إلى المنتج."),
         t("A complete concept shop with categories, product pages and an about page. Prices inside the demo are illustrative.", "متجر تصوري كامل بأقسام وصفحات منتجات وصفحة تعريف. الأسعار داخل العرض توضيحية."),
         R + "concepts/sahra/"),
        ("mirsa", "Mirsa Residences", t("Property showcase", "عرض عقاري"), R + "img/w-mirsa.webp",
         t("A walnut-panelled villa living room in warm brown tones", "غرفة معيشة في فيلا بألواح الجوز بدرجات بنية دافئة"),
         t("Property sites bury the facts, and buyers cannot compare units quickly.", "مواقع العقارات تُخفي المعلومات، ولا يستطيع المشتري مقارنة الوحدات بسرعة."),
         t("Each unit gets one clean page with the essentials up front, and an enquiry is always one step away.", "لكل وحدة صفحة نظيفة بالأساسيات في المقدمة، والاستفسار دائماً على بُعد خطوة."),
         t("A concept showcase with villas, apartments, location and individual residence pages.", "عرض تصوري بفلل وشقق وموقع وصفحات لكل وحدة."),
         R + "concepts/mirsa/"),
        ("dune", "Dune House", t("Booking site, boutique stay", "موقع حجز، إقامة بوتيك"), R + "img/w-dune.webp",
         t("A plum-toned guest room with white bedding and woven details", "غرفة ضيافة بدرجات البرقوق وفراش أبيض وتفاصيل منسوجة"),
         t("A small guesthouse has to make the stay feel real before anyone books.", "الضيافة الصغيرة يجب أن تُشعر الزائر بالإقامة قبل أن يحجز."),
         t("Rooms shown in full, clear directions for getting there, and a simple request form.", "غرف تُعرض كاملة، وإرشادات وصول واضحة، ونموذج طلب بسيط."),
         t("A concept stay site with rooms, directions and a booking request page.", "موقع إقامة تصوري بغرف وإرشادات وصفحة طلب حجز."),
         R + "concepts/dune/"),
    ]
    out = ""
    for i, (sid, name, kind, img, alt, prob, appr, res, link) in enumerate(cs):
        out += f'''<article class="case rv" id="{sid}"><a class="shot" href="{link}"><img src="{img}" alt="{alt}" width="1200" height="800" loading="{'eager' if i==0 else 'lazy'}" decoding="async"><span class="reveal"><span>{t("Open the concept", "افتح العمل التصوري")} {ARROW}</span></span></a>
<div class="case-body"><span class="tag">{t("Concept", "عمل تصوري")}</span><p class="eyebrow">0{i+1} &middot; {kind}</p><h2 class="display-3">{name}</h2>
<dl class="cs"><div><dt>{t("Problem", "المشكلة")}</dt><dd>{prob}</dd></div><div><dt>{t("Approach", "منهجنا")}</dt><dd>{appr}</dd></div><div><dt>{t("What it shows", "ما يُظهره")}</dt><dd>{res}</dd></div></dl></div></article>'''
    return f'''<section class="page-head wrap"><p class="eyebrow">{t("Our Work", "أعمالنا")}</p><h1 class="display-1">{t("Concepts, built the way we would build yours.", "أعمال تصورية، نبنيها كما سنبني مشروعك.")}</h1><p class="lede">{t("These are concept projects we designed to show our standard. The brands are invented. They are not client projects and carry no client results. Real projects will appear here once clients approve them.", "هذه مشاريع تصورية صممناها لنُظهر مستوانا. العلامات مختلقة، وليست مشاريع عملاء ولا تحمل نتائج عملاء. ستظهر المشاريع الحقيقية هنا بعد موافقة أصحابها.")}</p></section>
<div class="tone-light"><section class="wrap cases">{out}</section></div>
<!-- PLACEHOLDER: real client case study. Hidden until a client approves publication.
     To use: copy a .case block above, replace the Concept tag with the client name, remove hidden here.
     Supply: client name, written permission, 2-4 real photos or screenshots, the problem, what we did, one real result. -->
<section class="wrap section proof" data-placeholder="case-study" hidden><p>[Real client case study goes here]</p></section>
<p class="wrap note muted">{t("Photography: Pexels, free licence.", "التصوير: Pexels برخصة مجانية.")}</p>
{cta_band(L)}'''


def page_process(L):
    t = lambda en, ar: en if L == "en" else ar
    S = [(t("Discover", "نفهم"), t("A free first conversation. We ask about your business, your customers and what the site must achieve. You leave with a clear picture of what we would build and a quote for it.", "حديث أول مجاني. نسأل عن نشاطك وعملائك وما يجب أن يحققه الموقع. تخرج بصورة واضحة لما سنبنيه وعرض سعر له.")),
         (t("Design", "نصمّم"), t("We map the pages, set the look and write the key wording. You see it and respond before anything is built, so changes are cheap and early.", "نرسم الصفحات ونحدد المظهر ونكتب الصياغة الأساسية. تراه وتعلّق عليه قبل البناء، فتكون التعديلات مبكرة وسهلة.")),
         (t("Build", "نبني"), t("We build it fast and clean, test it on real phones and screens, and share progress in short plain-language updates.", "نبنيه سريعاً ونظيفاً، ونختبره على هواتف وشاشات حقيقية، ونشاركك التقدم بتحديثات قصيرة وبسيطة.")),
         (t("Launch and handover", "الإطلاق والتسليم"), t("We publish, move everything into accounts in your name, and walk you through it. You keep full ownership.", "ننشر الموقع، وننقل كل شيء إلى حسابات بأسمك، ونشرحه لك. تبقى الملكية كاملة لك."))]
    li = "".join(f'<li class="tl rv"><span class="tl-num">0{i+1}</span><div><h2 class="display-3">{h}</h2><p class="lede">{p}</p></div></li>' for i, (h, p) in enumerate(S))
    return f'''<section class="page-head wrap"><p class="eyebrow">{t("Our Process", "طريقة عملنا")}</p><h1 class="display-1">{t("From first conversation to handover.", "من أول حديث حتى التسليم.")}</h1><p class="lede">{t("Four steps. Timing is agreed in the quote, because it depends on the project.", "أربع خطوات. المدة تُتفق عليها في عرض السعر لأنها تختلف من مشروع لآخر.")}</p></section>
<div class="tone-light"><section class="wrap tl-wrap"><ol class="timeline" role="list">{li}</ol></section></div>
{cta_band(L)}'''


def page_about(L):
    t = lambda en, ar: en if L == "en" else ar
    V = [(t("Fewer things, done better", "أقل وأفضل"), t("We would rather ship a calm, clear site than a crowded one.", "نفضّل موقعاً هادئاً وواضحاً على موقع مزدحم.")),
         (t("You own it", "أنت المالك"), t("Domain, hosting and accounts are yours from day one.", "النطاق والاستضافة والحسابات ملكك من اليوم الأول.")),
         (t("Plain words", "كلام بسيط"), t("We explain what we did and why, without jargon.", "نشرح ما فعلناه ولماذا، بلا مصطلحات معقّدة.")),
         (t("Honest proof", "إثبات صادق"), t("We show concept work as concept. Real results appear only when they are real.", "نعرض الأعمال التصورية على أنها تصورية. والنتائج الحقيقية تظهر فقط حين تكون حقيقية."))]
    vv = "".join(f'<li class="rv"><h3>{h}</h3><p>{p}</p></li>' for h, p in V)
    return f'''<section class="page-head wrap"><p class="eyebrow">{t("About", "من نحن")}</p><h1 class="display-1">{t("A small studio, led by its founder.", "استوديو صغير يقوده مؤسسه.")}</h1></section>
<div class="tone-light"><section class="wrap about-story">
  <div class="rv"><p class="lede">{t("FIRSTLIGHT builds websites and online stores for businesses that want to look established and sell more. It is founder-led: the person who talks to you in the first conversation is the person who reviews your project before it launches.", "تبني FIRSTLIGHT مواقع ومتاجر إلكترونية للأعمال التي تريد حضوراً راسخاً ومبيعات أكبر. يقودها مؤسسها: الشخص الذي يتحدث معك أول مرة هو من يراجع مشروعك قبل إطلاقه.")}</p>
  <p>{t("We work with AI tools where they make us faster, such as drafts and routine checks. Design decisions, wording and quality control stay with people.", "نستخدم أدوات الذكاء الاصطناعي حيث تسرّعنا، كالمسودات والفحوص الروتينية. أما قرارات التصميم والصياغة وضبط الجودة فتبقى بيد أشخاص.")}</p></div>
  <!-- PLACEHOLDER: founder portrait + short bio. Hidden until supplied.
       Supply: a portrait photo, the name as it should appear, 2-3 sentences of real background (EN + AR). -->
  <figure class="founder" data-placeholder="founder" hidden><div class="ph">[Founder photo]</div><figcaption>[Founder name], Founder</figcaption></figure>
</section></div>
<section class="wrap section" aria-labelledby="val-h"><div class="sec-head"><p class="eyebrow">{t("Values", "قيمنا")}</p><h2 id="val-h" class="display-2">{t("How we work", "كيف نعمل")}</h2></div><ul class="why" role="list">{vv}</ul></section>
{cta_band(L)}'''


def page_contact(L):
    t = lambda en, ar: en if L == "en" else ar
    types = [("website", t("Website", "موقع")), ("store", t("Online store", "متجر إلكتروني")), ("enhance", t("Improve my existing site", "تطوير موقعي الحالي")), ("other", t("Something else", "شيء آخر"))]
    topts = '<option value="">' + t("Choose one", "اختر") + "</option>" + "".join(f'<option value="{v}">{l}</option>' for v, l in types)
    budgets = [t("Not sure yet", "لست متأكداً بعد"), t("Small", "صغيرة"), t("Medium", "متوسطة"), t("Large", "كبيرة")]
    bopts = '<option value="">' + t("Choose one", "اختر") + "</option>" + "".join(f'<option>{b}</option>' for b in budgets)
    return f'''<section class="page-head wrap"><p class="eyebrow">{t("Contact", "تواصل")}</p><h1 class="display-1">{t("Tell us what you want to build.", "أخبرنا ماذا تريد أن تبني.")}</h1><p class="lede">{t("Start a chat below and we reply in the same place. Prefer a form, WhatsApp or email? Those are further down.", "ابدأ شاتاً بالأسفل وسنرد عليك في المكان نفسه. تفضّل نموذجاً أو واتساب أو بريداً؟ ستجدها بالأسفل.")}</p></section>
<section id="contact" class="wrap contact-grid" aria-label="{t('Contact', 'تواصل')}">
  <div class="panel">
    <h2 class="display-4">{t("Chat with us", "تحدّث معنا")}</h2>
    <p class="muted">{t("Write your enquiry here and we will reply in this same chat.", "اكتب استفسارك هنا وسنرد عليك في هذا الشات نفسه.")}</p>
    <div class="site-chat" id="site-chat">
      <div class="chat-log" id="chat-log" role="log" aria-live="polite" aria-label="{t('Conversation', 'المحادثة')}"></div>
      <form id="chat-start" class="chat-form" novalidate>
        <div class="field"><label for="c-name">{t("Your name", "اسمك")}</label><input id="c-name" name="name" type="text" required maxlength="120" autocomplete="name"></div>
        <div class="field"><label for="c-contact">{t("Phone or email (optional)", "الهاتف أو البريد (اختياري)")}</label><input id="c-contact" name="contact" type="text" maxlength="320" dir="ltr" autocomplete="tel"></div>
        <div class="field"><label for="c-msg">{t("Your enquiry", "استفسارك")}</label><textarea id="c-msg" name="message" rows="3" required maxlength="2000"></textarea></div>
        <button type="submit" class="btn chat-send">{t("Start the chat", "ابدأ المحادثة")}</button>
        <p class="muted small" id="chat-status" role="status" aria-live="polite"></p>
      </form>
      <form id="chat-reply" class="chat-form" hidden novalidate>
        <div class="chat-row"><input id="c-reply" name="message" type="text" maxlength="2000" autocomplete="off" aria-label="{t('Message', 'الرسالة')}"><button type="submit" class="btn">{t("Send", "إرسال")}</button></div>
        <p class="muted small" id="chat-reply-status" role="status" aria-live="polite"></p>
        <button type="button" class="chat-reset" id="chat-reset">{t("Start a new chat", "ابدأ محادثة جديدة")}</button>
      </form>
      <noscript><p class="muted small">{t("Or email us", "أو راسلنا")} <a href="mailto:{EMAIL}" dir="ltr">{EMAIL}</a></p></noscript>
    </div>
  </div>
  <div class="panel">
    <h2 class="display-4">{t("Reach us directly", "تواصل مباشر")}</h2>
    <p class="muted">{t("WhatsApp or email, whichever you prefer.", "واتساب أو بريد، ما يناسبك.")}</p>
    <div class="direct">
      <a class="btn" href="{WA}" target="_blank" rel="noopener">{t("Message us on WhatsApp", "راسلنا على واتساب")}<span class="sr"> {t('(opens in a new tab)', '(يفتح في تبويب جديد)')}</span></a>
      <a class="btn btn-ghost" href="mailto:{EMAIL}">{t("Email us", "راسلنا بالبريد")}</a>
    </div>
    <dl class="kv"><div><dt>{t("Phone", "الهاتف")}</dt><dd><a href="tel:{PHONE_TEL}" dir="ltr">{PHONE_DISPLAY}</a></dd></div><div><dt>{t("Email", "البريد")}</dt><dd><a href="mailto:{EMAIL}" dir="ltr">{EMAIL}</a></dd></div><div><dt>{t("Location", "الموقع")}</dt><dd>{t("Egypt", "مصر")}</dd></div></dl>
  </div>
</section>
<section class="wrap section" aria-labelledby="form-h">
  <div class="panel wide">
    <h2 id="form-h" class="display-4">{t("Or send a short enquiry", "أو أرسل استفساراً مختصراً")}</h2>
    <p class="muted">{t("It goes into the same chat, so you will see our reply on this page.", "يصل إلى الشات نفسه، فسترى ردنا في هذه الصفحة.")}</p>
    <form id="lead-form" class="lead-form" novalidate>
      <div class="grid2">
        <div class="field"><label for="f-name">{t("Name", "الاسم")} <span class="req" aria-hidden="true">*</span></label><input id="f-name" name="name" type="text" required maxlength="120" autocomplete="name"></div>
        <div class="field"><label for="f-email">{t("Email", "البريد الإلكتروني")}</label><input id="f-email" name="email" type="email" maxlength="200" dir="ltr" autocomplete="email"></div>
        <div class="field"><label for="f-phone">{t("Phone / WhatsApp", "الهاتف / واتساب")}</label><input id="f-phone" name="phone" type="tel" maxlength="40" dir="ltr" autocomplete="tel"></div>
        <div class="field"><label for="f-type">{t("Project type", "نوع المشروع")}</label><select id="f-type" name="type">{topts}</select></div>
        <div class="field"><label for="f-budget">{t("Budget range", "نطاق الميزانية")}</label><select id="f-budget" name="budget">{bopts}</select></div>
      </div>
      <div class="field"><label for="f-msg">{t("Message", "الرسالة")} <span class="req" aria-hidden="true">*</span></label><textarea id="f-msg" name="message" rows="5" required maxlength="1800"></textarea></div>
      <div class="hp" aria-hidden="true"><label>Company <input type="text" name="company" tabindex="-1" autocomplete="off"></label></div>
      <p class="muted small">{t("Add a phone, WhatsApp or email so we can reach you. Fields marked * are required.", "أضف هاتفاً أو واتساب أو بريداً لنتمكن من الرد. الحقول المعلّمة * مطلوبة.")}</p>
      <button type="submit" class="btn">{t("Send enquiry", "أرسل الاستفسار")} {ARROW}</button>
      <p id="form-status" class="form-status" role="status" aria-live="polite"></p>
    </form>
    <div id="form-ok" class="form-ok" hidden tabindex="-1">{mark(40)}<h3 class="display-4">{t("Thank you.", "شكراً لك.")}</h3><p>{t("We received your enquiry. Your message is in the chat above and we will reply there.", "وصلنا استفسارك. رسالتك الآن في الشات بالأعلى وسنرد عليك هناك.")}</p></div>
  </div>
</section>
'''


PAGE_FN = {"index": page_index, "services": page_services, "work": page_work, "process": page_process, "about": page_about, "contact": page_contact}


def chat_strings(L):
    t = lambda en, ar: en if L == "en" else ar
    d = {"chat.replyPh": t("Write a message...", "اكتب رسالة..."), "chat.failed": t("Could not send. Try again.", "تعذّر الإرسال. حاول مرة أخرى."),
         "chat.needName": t("Write your name first.", "اكتب اسمك أولاً."), "chat.needMessage": t("Write your enquiry first.", "اكتب استفسارك أولاً."),
         "form.needName": t("Write your name first.", "اكتب اسمك أولاً."), "form.needMsg": t("Write your message first.", "اكتب رسالتك أولاً."),
         "form.needContact": t("Add a phone, WhatsApp or email so we can reach you.", "أضف هاتفاً أو واتساب أو بريداً لنتمكن من الرد."),
         "form.type": t("Project type", "نوع المشروع"), "form.budget": t("Budget range", "نطاق الميزانية"),
         "form.contact": t("Contact", "التواصل")}
    return ('<script>window.FLWEB={lang:"%s",t:function(k){return (window.FLWEB.s||{})[k]||k},getLang:function(){return "%s"},s:%s};</script>\n'
            % (L, L, json.dumps(d, ensure_ascii=False)))


def write(path, s):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, "w", encoding="utf-8").write(s)


for L in ("en", "ar"):
    for p in PAGES:
        body = head(p, L) + header(p, L) + PAGE_FN[p](L) + footer(p, L)
        extra = ""
        if p == "contact":
            R = "" if L == "en" else "../"
            extra = (f'<meta name="api-base" content="{CHAT_API}">\n' if False else "") + chat_strings(L) + f'<script src="{R}chat.js?v={VER}" defer></script>\n'
        body += scripts(L, extra)
        if p == "contact":
            # chat.js reads the api-base meta; keep it in <head> exactly as before
            body = body.replace("</head>", f'<meta name="api-base" content="{CHAT_API}">\n</head>', 1)
        fn = ("index.html" if p == "index" else p + ".html")
        write(os.path.join(OUT, "ar" if L == "ar" else "", fn), body)

# redirect stubs: old case-study pages are linked from the concept sites
for old, tgt in [("work-sahra.html", "work.html#sahra"), ("work-mirsa.html", "work.html#mirsa"), ("work-dune.html", "work.html#dune"), ("star.html", "work.html")]:
    write(os.path.join(OUT, old), f'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>FIRSTLIGHT</title><meta name="robots" content="noindex"><link rel="canonical" href="{BASE}{tgt}"><meta http-equiv="refresh" content="0;url={tgt}"></head><body><p><a href="{tgt}">Continue</a></p></body></html>\n')

# sitemap, robots, favicon
urls = ""
for p in PAGES:
    fn = "" if p == "index" else p + ".html"
    for u in (BASE + fn, BASE + "ar/" + fn):
        urls += (f'<url><loc>{u}</loc><xhtml:link rel="alternate" hreflang="en" href="{BASE + fn}"/>'
                 f'<xhtml:link rel="alternate" hreflang="ar" href="{BASE + "ar/" + fn}"/></url>\n')
write(os.path.join(OUT, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + urls + '</urlset>\n')
write(os.path.join(OUT, "robots.txt"), f"User-agent: *\nAllow: /\nDisallow: /founder/\nDisallow: /gen/\n\nSitemap: {BASE}sitemap.xml\n")
write(os.path.join(OUT, "img", "favicon.svg"), '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><style>:root{--coral-900:#351016;--coral-400:#FF806A;--coral-100:#FFE5DE}.b{fill:var(--coral-900)}.d{fill:none;stroke:var(--coral-400);stroke-width:2.5}.r{fill:none;stroke:var(--coral-100);stroke-width:2.5;stroke-linecap:round}.s{fill:var(--coral-400)}.f{fill:none;stroke:var(--coral-400);stroke-width:2.2;stroke-linecap:round}</style><rect class="b" width="64" height="64"/><path class="d" d="M32 4 60 32 32 60 4 32Z"/><path class="r" d="M32 12v12"/><path class="s" d="M21 37a11 11 0 0 1 22 0Z"/><path class="r" d="M13 37h38"/><path class="f" d="M20 43h24" stroke-opacity=".7"/><path class="f" d="M25 47.5h14" stroke-opacity=".4"/><path class="f" d="M29 52h6" stroke-opacity=".2"/></svg>\n''')
print("built")
