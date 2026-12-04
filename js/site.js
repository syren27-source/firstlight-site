/* FIRSTLIGHT site behaviour: header, mobile menu, scroll reveal, slow parallax, contact form.
   Everything is additive: with JS off the page is fully readable. No libraries. */
(function () {
  "use strict";
  var doc = document, reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hdr = doc.getElementById("top-bar");

  // remember the language choice (pages are separate static files per language)
  doc.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-set-lang]");
    if (a) { try { localStorage.setItem("fl.lang", a.getAttribute("data-set-lang")); } catch (x) {} }
  });

  // sticky header turns translucent after a little scroll
  function onScroll() { if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 24); }
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  // mobile menu
  var btn = doc.getElementById("menu-btn"), nav = doc.getElementById("site-nav");
  if (btn && nav) {
    function setMenu(open) {
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", btn.getAttribute(open ? "data-close" : "data-open"));
      nav.classList.toggle("open", open);
      hdr.classList.toggle("menu-open", open);
      doc.body.style.overflow = open ? "hidden" : "";
    }
    btn.addEventListener("click", function () { setMenu(btn.getAttribute("aria-expanded") !== "true"); });
    doc.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); btn.focus(); } });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    matchMedia("(min-width:981px)").addEventListener("change", function () { setMenu(false); });
  }

  // scroll reveal: only elements below the fold are hidden, and only after JS runs
  var items = [].slice.call(doc.querySelectorAll(".rv"));
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el, i) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92) return; // already visible, leave alone
      el.classList.add("rv-pre");
      el.style.transitionDelay = Math.min(i % 4, 3) * 80 + "ms";
      io.observe(el);
    });
    // safety net: never leave content hidden (slow scroll, captures, print)
    setTimeout(function () { items.forEach(function (el) { el.classList.add("in"); }); }, 3000);
    window.addEventListener("beforeprint", function () { items.forEach(function (el) { el.classList.add("in"); }); });
  }

  // slow parallax on the hero sun and diamond
  var par = doc.querySelector("[data-parallax]");
  if (par && !reduce) {
    var k = parseFloat(par.getAttribute("data-parallax")) || 0.1, tick = false;
    window.addEventListener("scroll", function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () { par.style.transform = "translate3d(0," + Math.min(window.scrollY, 900) * k + "px,0)"; tick = false; });
    }, { passive: true });
  }

  // contact: the short form hands its content to the live chat, so there is one inbox
  var form = doc.getElementById("lead-form");
  if (form) {
    var T = function (k) { return (window.FLWEB && window.FLWEB.t(k)) || k; };
    var st = doc.getElementById("form-status"), ok = doc.getElementById("form-ok");
    form.addEventListener("submit", function (e) {
      e.preventDefault(); st.textContent = ""; st.className = "form-status";
      [].forEach.call(form.querySelectorAll("[aria-invalid]"), function (x) { x.removeAttribute("aria-invalid"); });
      function bad(el, key) { st.textContent = T(key); el.setAttribute("aria-invalid", "true"); el.focus(); }
      var f = form.elements, name = f.name.value.trim(), msg = f.message.value.trim();
      var email = f.email.value.trim(), phone = f.phone.value.trim();
      if (f.company.value) return; // honeypot
      if (name.length < 2) { bad(f.name, "form.needName"); return; }
      if (!email && !phone) { bad(f.phone, "form.needContact"); return; }
      if (email && !f.email.checkValidity()) { bad(f.email, "form.needContact"); return; }
      if (!msg) { bad(f.message, "form.needMsg"); return; }
      var lines = [msg];
      if (f.type.value) lines.push(T("form.type") + ": " + f.type.options[f.type.selectedIndex].text);
      if (f.budget.value) lines.push(T("form.budget") + ": " + f.budget.value);
      var chat = doc.getElementById("chat-start"), reply = doc.getElementById("chat-reply");
      var contactLine = [phone, email].filter(Boolean).join(" / ");
      var text = name + " (" + contactLine + ")\n" + lines.join("\n");
      if (chat && !chat.hidden) {
        doc.getElementById("c-name").value = name;
        doc.getElementById("c-contact").value = contactLine;
        doc.getElementById("c-msg").value = lines.join("\n");
        chat.requestSubmit();
      } else if (reply && !reply.hidden) { // a chat is already open: send into it
        doc.getElementById("c-reply").value = text;
        reply.requestSubmit();
      } else { st.textContent = T("chat.failed"); return; }
      // chat.js posts it; show the success state once the thread is open and the message is sent
      var tries = 0, w = setInterval(function () {
        tries++;
        var sent = chat.hidden && !doc.getElementById("c-reply").value;
        if (sent) { clearInterval(w); form.hidden = true; ok.hidden = false; ok.focus(); }
        else if (tries > 30) { clearInterval(w); st.textContent = T("chat.failed"); }
      }, 300);
    });
  }
})();
