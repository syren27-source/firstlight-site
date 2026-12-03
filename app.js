(function () {
  "use strict";
  var form = document.getElementById("lead-form");
  var status = document.getElementById("form-status");
  var apiBase = document.querySelector('meta[name="api-base"]').content || "";

  function params() {
    var q = new URLSearchParams(location.search);
    return {
      utmSource: q.get("utm_source") || "",
      utmMedium: q.get("utm_medium") || "",
      utmCampaign: q.get("utm_campaign") || "",
      page: location.pathname,
      referrer: document.referrer || ""
    };
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    status.className = "";
    status.textContent = "";
    if (!form.reportValidity()) return;
    var data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      phone: form.phone.value.trim(),
      serviceCategory: form.serviceCategory.value || null,
      message: form.message.value.trim(),
      consent: form.consent.checked,
      company: form.company.value,
      attribution: params()
    };
    var btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    fetch(apiBase + "/api/public/leads", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(data)
    }).then(function (res) {
      if (res.status === 201) {
        status.className = "ok";
        status.textContent = window.FLWEB ? FLWEB.t("form.ok") : "We received your request. We will contact you soon.";
        form.reset();
      } else {
        return res.json().then(function (j) {
          throw new Error((j.error && j.error.explanation) || (window.FLWEB ? FLWEB.t("form.fallback") : "Something went wrong."));
        });
      }
    }).catch(function () {
      status.className = "err";
      status.textContent = window.FLWEB ? FLWEB.t("form.err") : "There was a problem sending. Please try again later.";
    }).finally(function () {
      btn.disabled = false;
    });
  });
})();
