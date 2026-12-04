// Site chat on the contact page. The visitor writes one message, the studio
// answers from the founder app, and the answer shows up here without a reload:
// the page polls the thread while it is open. The thread id plus a per-visitor
// secret token live in localStorage, so a returning visitor finds the same chat.
(function () {
  "use strict";
  var root = document.getElementById("site-chat");
  if (!root) return;

  var apiBase = (document.querySelector('meta[name="api-base"]') || {}).content || "";
  var KEY = "fl.chat";
  var POLL_MS = 6000;

  var logEl = document.getElementById("chat-log");
  var startForm = document.getElementById("chat-start");
  var replyForm = document.getElementById("chat-reply");
  var startStatus = document.getElementById("chat-status");
  var replyStatus = document.getElementById("chat-reply-status");
  var replyInput = document.getElementById("c-reply");
  var resetBtn = document.getElementById("chat-reset");
  var session = read();
  var timer = null;
  var busy = false;

  function t(key, fallback) {
    try {
      var v = window.FLWEB && window.FLWEB.t(key);
      return v && v !== key ? v : fallback;
    } catch (e) { return fallback; }
  }
  function read() {
    try { var raw = localStorage.getItem(KEY); return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* private mode */ } }
  function forget() { try { localStorage.removeItem(KEY); } catch (e) { /* private mode */ } }

  function locale() {
    try { return window.FLWEB && window.FLWEB.getLang() === "ar" ? "ar-EG" : "en-GB"; } catch (e) { return "en-GB"; }
  }
  function stamp(iso) {
    try { return new Date(iso).toLocaleString(locale(), { dateStyle: "short", timeStyle: "short" }); }
    catch (e) { return ""; }
  }

  function bubble(m) {
    var wrap = document.createElement("div");
    wrap.className = "chat-msg " + (m.author === "STUDIO" ? "studio" : "visitor");
    var body = document.createElement("p");
    body.textContent = m.body;
    var time = document.createElement("span");
    time.className = "chat-time";
    time.textContent = stamp(m.createdAt);
    wrap.appendChild(body);
    wrap.appendChild(time);
    return wrap;
  }

  function paint(messages) {
    logEl.innerHTML = "";
    (messages || []).forEach(function (m) { logEl.appendChild(bubble(m)); });
    logEl.scrollTop = logEl.scrollHeight;
  }

  function showThread(active) {
    startForm.hidden = !!active;
    replyForm.hidden = !active;
    root.classList.toggle("is-open", !!active);
  }

  function labels() {
    if (replyInput) replyInput.placeholder = t("chat.replyPh", "Write a message...");
  }

  function request(method, path, body) {
    return fetch(apiBase + path, {
      method: method,
      headers: body ? { "content-type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined
    }).then(function (res) {
      return res.json().catch(function () { return null; }).then(function (data) {
        return { ok: res.ok, status: res.status, data: data };
      });
    });
  }

  function stopPolling() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  function startPolling() {
    stopPolling();
    timer = setInterval(function () {
      if (document.hidden || busy) return;
      refresh();
    }, POLL_MS);
  }

  function refresh() {
    if (!session) return Promise.resolve();
    return request("GET", "/api/public/chat/" + encodeURIComponent(session.id) + "?token=" + encodeURIComponent(session.token))
      .then(function (res) {
        if (res.status === 404) { forget(); session = null; showThread(false); stopPolling(); return; }
        if (res.ok && res.data) paint(res.data.messages);
      })
      .catch(function () { /* offline: keep the thread as it is, next tick retries */ });
  }

  function begin(payload) {
    busy = true;
    if (startStatus) startStatus.textContent = "";
    request("POST", "/api/public/chat", payload).then(function (res) {
      busy = false;
      if (!res.ok || !res.data || !res.data.token) {
        if (startStatus) startStatus.textContent = t("chat.failed", "Could not send. Try again.");
        return;
      }
      session = { id: res.data.sessionId, token: res.data.token };
      save(session);
      paint(res.data.messages);
      showThread(true);
      labels();
      startPolling();
      if (replyInput) replyInput.focus();
    }).catch(function () {
      busy = false;
      if (startStatus) startStatus.textContent = t("chat.failed", "Could not send. Try again.");
    });
  }

  function sendReply(text) {
    if (!session || !text) return;
    busy = true;
    if (replyStatus) replyStatus.textContent = "";
    request("POST", "/api/public/chat/" + encodeURIComponent(session.id) + "/messages", { token: session.token, message: text })
      .then(function (res) {
        busy = false;
        if (!res.ok) {
          if (replyStatus) replyStatus.textContent = t("chat.failed", "Could not send. Try again.");
          return;
        }
        replyInput.value = "";
        return refresh();
      })
      .catch(function () {
        busy = false;
        if (replyStatus) replyStatus.textContent = t("chat.failed", "Could not send. Try again.");
      });
  }

  startForm.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var name = document.getElementById("c-name").value.trim();
    var contact = document.getElementById("c-contact").value.trim();
    var message = document.getElementById("c-msg").value.trim();
    if (name.length < 2) { if (startStatus) startStatus.textContent = t("chat.needName", "Write your name first."); return; }
    if (!message) { if (startStatus) startStatus.textContent = t("chat.needMessage", "Write your enquiry first."); return; }
    begin({ name: name, contact: contact, message: message, page: location.pathname, referrer: document.referrer || "" });
  });

  replyForm.addEventListener("submit", function (ev) {
    ev.preventDefault();
    sendReply(replyInput.value.trim());
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      forget(); session = null; stopPolling();
      paint([]);
      showThread(false);
      if (replyStatus) replyStatus.textContent = "";
      var n = document.getElementById("c-name");
      if (n) n.focus();
    });
  }

  document.addEventListener("click", function (ev) {
    if (ev.target && ev.target.closest && ev.target.closest("[data-lang]")) setTimeout(labels, 0);
  });
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && session) refresh();
  });

  labels();
  if (session) {
    showThread(true);
    refresh().then(startPolling);
  } else {
    showThread(false);
  }
})();
