import { STR, t, getLang, setLang } from "./i18n.js?v=20261204f";
import { createApi, ApiError } from "./api.js?v=20261204f";
import { icon, star } from "./icons.js?v=20261204f";

const api = createApi(window.FL_API_BASE ?? "", () => sessionStorage.getItem("fl.tenant"));

// ?demo=1 installs a local mock so the screens can be previewed without a
// backend. Every demo screen carries a visible DEMO banner; demo data never
// leaves the browser.
if (new URLSearchParams(location.search).get("demo") === "1") {
  const J = (v) => new Response(JSON.stringify(v), { status: 200, headers: { "content-type": "application/json" } });
  const demoProjects = [
    { id: "p1", name: "مشروع العميل الأول", clientId: "c1", client: { name: "عميل أول" }, serviceCategory: "WEBSITE_DEVELOPMENT", status: "IN_PROGRESS", createdAt: new Date(Date.now() - 86400000 * 3).toISOString(), updatedAt: new Date(Date.now() - 3600000).toISOString() },
    { id: "p2", name: "متجر إلكتروني", clientId: "c2", client: { name: "عميل تاني" }, serviceCategory: "ECOMMERCE_DEVELOPMENT", status: "IN_PROGRESS", createdAt: new Date(Date.now() - 86400000 * 9).toISOString(), updatedAt: new Date(Date.now() - 86400000).toISOString() },
    { id: "p3", name: "تحسين موقع قائم", clientId: "c3", client: { name: "عميل تالت" }, serviceCategory: "WEBSITE_ENHANCEMENT", status: "COMPLETED", createdAt: new Date(Date.now() - 86400000 * 20).toISOString(), updatedAt: new Date(Date.now() - 86400000 * 2).toISOString() }
  ];
  window.fetch = async (input, init) => {
    const path = typeof input === "string" ? input : input.url;
    if (path.includes("/api/finance/")) {
      const method = (init && init.method) || "GET";
      const body = init && init.body ? JSON.parse(init.body) : {};
      const M = (minor) => ({ currency: "EGP", pounds: String(Math.round(minor / 100)), display: "EGP " + Math.round(minor / 100).toLocaleString("en-US", { maximumFractionDigits: 0 }), displayAr: Math.round(minor / 100).toLocaleString("en-US", { maximumFractionDigits: 0 }) + " ج.م" });
      const toMinor = (v) => { const x = String(v ?? "").replace(/,/g, "").trim(); if (!/^\d+(\.\d{1,2})?$/.test(x)) return null; return Math.round(Number(x) * 100); };
      const err = (status, code, message) => new Response(JSON.stringify({ error: { code, message } }), { status, headers: { "content-type": "application/json" } });
      const F = (window.__demoFin ||= { quotes: [
        { id: "dq1", title: "Starter website", status: "ACCEPTED", minor: 1500000, createdAt: new Date(Date.now() - 86400000 * 4).toISOString() },
        { id: "dq2", title: "Online store", status: "SENT", minor: 4200000, createdAt: new Date(Date.now() - 86400000 * 2).toISOString() }
      ], invoices: [
        { id: "di1", number: "DEMO-0001", status: "PART_PAID", minor: 1500000, paid: 500000, createdAt: new Date(Date.now() - 86400000 * 3).toISOString() }
      ] });
      const qv = (q) => ({ id: q.id, title: q.title, status: q.status, amountsVisible: true, amount: M(q.minor), createdAt: q.createdAt });
      const iv = (v) => ({ id: v.id, number: v.number, status: v.status, amountsVisible: true, amount: M(v.minor), paid: M(v.paid), outstanding: M(v.minor - v.paid), createdAt: v.createdAt });
      if (path.endsWith("/numbering/approve")) return err(403, "DEMO_ONLY", "Demo preview: nothing can be approved here.");
      if (path.endsWith("/numbering")) return J({ prefix: "FL", next: 1, formatApproved: false, example: "FL-" + new Date().getFullYear() + "-0001" });
      if (path.endsWith("/quotes") && method === "GET") return J({ quotes: F.quotes.map(qv) });
      if (path.endsWith("/quotes") && method === "POST") { const m = toMinor(body.amount); if (m === null || !body.title) return err(400, "INVALID_FIELD", "invalid"); const q = { id: "dq" + (F.quotes.length + 1) + Date.now() % 1000, title: body.title, status: "DRAFT", minor: m, createdAt: new Date().toISOString() }; F.quotes.unshift(q); return J(qv(q)); }
      let mm = path.match(/\/quotes\/([^/]+)\/status$/);
      if (mm) { const q = F.quotes.find((x) => x.id === mm[1]); if (!q) return err(404, "NOT_FOUND", "no"); q.status = body.status; return J({ id: q.id, status: q.status }); }
      if (path.endsWith("/invoices") && method === "GET") return J({ invoices: F.invoices.map(iv) });
      if (path.endsWith("/invoices") && method === "POST") {
        let m = toMinor(body.amount);
        if (body.quoteId) { const q = F.quotes.find((x) => x.id === body.quoteId); if (!q || q.status !== "ACCEPTED") return err(409, "QUOTE_NOT_ACCEPTED", "no"); if (m === null) m = q.minor; }
        if (m === null) return err(400, "INVALID_FIELD", "invalid");
        const v = { id: "di" + (F.invoices.length + 1) + Date.now() % 1000, number: null, status: "DRAFT", minor: m, paid: 0, createdAt: new Date().toISOString() }; F.invoices.unshift(v); return J(iv(v));
      }
      mm = path.match(/\/invoices\/([^/]+)\/(issue|payments|void)$/);
      if (mm) {
        const v = F.invoices.find((x) => x.id === mm[1]); if (!v) return err(404, "NOT_FOUND", "no");
        if (mm[2] === "issue") return err(409, "NUMBER_FORMAT_NOT_APPROVED", "format not approved");
        if (mm[2] === "void") { if (v.paid > 0) return err(409, "HAS_PAYMENTS", "has payments"); v.status = "VOID"; return J(iv(v)); }
        const m = toMinor(body.amount); if (m === null || m <= 0) return err(400, "INVALID_FIELD", "invalid");
        if (v.paid + m > v.minor) return err(409, "OVERPAYMENT", "over"); v.paid += m; v.status = v.paid >= v.minor ? "PAID" : "PART_PAID"; return J(iv(v));
      }
      return err(404, "NOT_FOUND", "no");
    }
    if (path.includes("/api/me")) return J({ userId: "u-founder", actorId: "u-founder", tenantId: "firstlight", role: "OWNER", actorType: "FOUNDER", isFounder: true, capabilities: [] });
    if (path.includes("/api/jobs/j1/checkpoints")) return J([{ id: "c1", jobId: "j1", label: "تجميع المحتوى", createdAt: new Date(Date.now() - 3600000).toISOString() }, { id: "c2", jobId: "j1", label: "بناء الصفحة الرئيسية", createdAt: new Date().toISOString() }]);
    if (path.includes("/api/jobs/j2/checkpoints")) return J([{ id: "c3", jobId: "j2", label: "مراجعة نهائية", createdAt: new Date(Date.now() - 7200000).toISOString() }]);
    if (path.includes("/api/jobs/") && path.includes("/checkpoints")) return J([]);
    if (path.includes("/api/jobs/status")) return J({ counts: { RUNNING: 1, SUCCEEDED: 1 } });
    if (path.includes("/jobs")) return J({ jobs: [
      { id: "j1", projectId: "p1", kind: "build", status: "RUNNING", attempt: 1, maxAttempts: 5, workerId: "laptop-1", availableAt: null, startedAt: new Date().toISOString(), completedAt: null, leaseUntil: null, lastError: null },
      { id: "j2", projectId: "p1", kind: "review", status: "SUCCEEDED", attempt: 1, maxAttempts: 3, workerId: "laptop-1", availableAt: null, startedAt: null, completedAt: new Date().toISOString(), leaseUntil: null, lastError: null }
    ] });
    if (path.includes("/api/projects") && !path.includes("/tasks") && !path.includes("/files") && !path.includes("/context") && !path.includes("/communications") && !path.includes("/jobs") && !path.includes("/portal-access")) return J({ projects: demoProjects });
    if (path.includes("/tasks")) return J({ tasks: [{ id: "k1", title: "تصميم الصفحة الرئيسية", status: "IN_PROGRESS" }, { id: "k2", title: "مراجعة المحتوى", status: "DRAFT" }] });
    if (path.includes("/api/leads")) return J({ leads: [
      { id: "l1", clientName: "أحمد محمود", channel: "WHATSAPP", status: "CONTACTED" },
      { id: "l2", clientName: "سارة علي", channel: "INSTAGRAM", status: "NEW" },
      { id: "l3", clientName: "شركة النور", channel: "WEBSITE", status: "QUALIFIED" },
      { id: "l4", clientName: "مطعم بحري", channel: "WHATSAPP", status: "NEW" },
      { id: "l5", clientName: "معرض أثاث", channel: "REFERRAL", status: "CONTACTED" }
    ] });
    if (path.includes("/api/clients")) return J({ clients: [
      { id: "c1", name: "عميل أول", status: "ACTIVE", email: "client1@example.com", countryCode: "EG", createdAt: new Date(Date.now() - 86400000 * 30).toISOString() },
      { id: "c2", name: "عميل تاني", status: "ACTIVE", email: "client2@example.com", countryCode: "EG", createdAt: new Date(Date.now() - 86400000 * 12).toISOString() }
    ] });
    if (path.includes("/files")) return J({ files: [
      { id: "f1", projectId: "p1", name: "design-home-v2.pdf", version: 2, sizeBytes: 284000, deliveredAt: new Date().toISOString(), createdAt: new Date(Date.now() - 86400000).toISOString() },
      { id: "f2", projectId: "p1", name: "brief.md", version: 1, sizeBytes: 4200, deliveredAt: null, createdAt: new Date(Date.now() - 86400000 * 2).toISOString() }
    ] });
    if (path.includes("/context")) return J({ context: { brief: "موقع تعريفي لشركة، ٥ صفحات، هوية بسيطة، تسليم على استضافة العميل." } });
    if (path.includes("/api/integrations")) return J({ integrations: [{ id: "i1", kind: "GITHUB", status: "ACTIVE", createdAt: new Date(Date.now() - 86400000 * 5).toISOString() }] });
    if (path.includes("/kill-switches")) return J({ switches: [{ id: "k1", scope: "AGENT", scopeKey: "researcher", reason: "مراجعة جودة", active: false, createdAt: new Date(Date.now() - 86400000).toISOString() }] });
    if (path.includes("/audit/verify")) return J({ ok: true, checked: 128 });
    if (path.includes("/api/approvals") && !path.includes("/inbox")) return J({ approvals: [
      { id: "a1", kind: "FOUNDER", scope: "CLIENT_COMMUNICATION", title: "إرسال تحديث للعميل", status: "PENDING", requestedAt: new Date().toISOString(), payload: { communicationId: "c2", channel: "WHATSAPP" } }
    ] });
    if (path.includes("/api/usage/summary")) return J({ today: { byKind: { "ai.copy": 4200, "ai.image": 7 }, byProvider: { google: 4207 }, caps: { google: 1500 } }, total: { events: 9, units: 4207 } });
    if (path.includes("/api/agents")) return J({ agents: [
      { id: "ag1", stableKey: "coordinator", name: "أحمد المنسق", version: 1, status: "APPROVED", modelProfile: "gemini-flash-lite" },
      { id: "ag2", stableKey: "researcher", name: "الباحث", version: 2, status: "DRAFT", modelProfile: "gemini-flash-lite" }
    ], permissions: [{ agentId: "ag1", permissionKey: "task:write" }, { agentId: "ag1", permissionKey: "project:read" }], activations: [{ agentId: "ag1", projectId: "p1", isActive: true }] });
    if (path.includes("/api/approvals/inbox")) return J({ inbox: [{ id: "a1", kind: "FOUNDER", scope: "CLIENT_COMMUNICATION", title: "إرسال تحديث للعميل", status: "PENDING", requestedAt: new Date().toISOString() }] });
    if (path.includes("/decision")) return J({ status: "APPROVED" });
    if (path.includes("/api/notifications")) return J({ notifications: [
      { eventType: "approval.requested", createdAt: new Date().toISOString() },
      { eventType: "job.succeeded", createdAt: new Date(Date.now() - 5400000).toISOString() },
      { eventType: "task.completed", createdAt: new Date(Date.now() - 86400000).toISOString() },
      { eventType: "approval.decided", createdAt: new Date(Date.now() - 86400000 * 2).toISOString() },
      { eventType: "job.failed", createdAt: new Date(Date.now() - 86400000 * 3).toISOString() },
      { eventType: "task.completed", createdAt: new Date(Date.now() - 86400000 * 4).toISOString() },
      { eventType: "job.succeeded", createdAt: new Date(Date.now() - 86400000 * 4).toISOString() },
      { eventType: "approval.requested", createdAt: new Date(Date.now() - 86400000 * 6).toISOString() }
    ] });
    if (path.match(/\/api\/communications\/[^/]+\/submit/)) return J({ status: "PENDING_APPROVAL" });
    if (path.match(/\/api\/communications\/[^/]+\/send/)) return J({ status: "SENT" });
    if (path.includes("/api/communications")) return J({ communications: [
      { id: "c1", projectId: "p1", projectName: "موقع شركة النور", channel: "EMAIL", subject: "تحديث المشروع: التصميم جاهز", body: "أهلاً بيك،\nخلصنا التصميم الأولي للصفحة الرئيسية. تقدر تشوفه في البوابة وتقولنا رأيك.", status: "DRAFT", approvalId: null, approvalStatus: null, sentAt: null, createdAt: new Date().toISOString() },
      { id: "c2", projectId: "p2", projectName: "متجر حلا الإلكتروني", channel: "WHATSAPP", subject: "تأكيد موعد التسليم", body: "التسليم هيكون يوم الخميس الجاي إن شاء الله.", status: "PENDING_APPROVAL", approvalId: "a1", approvalStatus: "PENDING", sentAt: null, createdAt: new Date().toISOString() },
      { id: "c3", projectId: "p1", projectName: "موقع شركة النور", channel: "EMAIL", subject: "أهلاً بيك في FIRSTLIGHT", body: "شرفتنا بداية العمل معاك.", status: "SENT", approvalId: null, approvalStatus: null, sentAt: new Date().toISOString(), createdAt: new Date().toISOString() }
    ] });
    return J({});
  };
  const banner = document.createElement("div");
  banner.textContent = "DEMO — بيانات تجريبية مش حقيقية";
  banner.style.cssText = "position:fixed;bottom:0;inset-inline:0;background:#d4a94e;color:#16130a;text-align:center;font-size:12px;padding:3px;z-index:50;";
  document.body.appendChild(banner);
}

const app = document.getElementById("app");
// Sidebar order follows the founder app PDF: the ten original items, then the
// Files and Activity Log screens the tree now carries, then Settings last.
const SCREENS = ["dashboard", "team", "work", "crm", "projects", "approvals", "finance", "analytics", "inbox", "files", "activity", "settings"];
// Detail and sub-screens are real routes; the sidebar keeps its parent item lit.
const NAV_PARENT = { agent: "team", task: "work", customer: "crm", project: "projects", delivery: "projects", approval: "approvals", quote: "finance", invoices: "finance", notifications: "inbox", profile: "settings", integrations: "settings" };

let me = null;

function el(html) { const d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; }
// Older Android WebViews have no crypto.randomUUID; the idempotency key only
// has to be unique per submission.
function newKey() {
  try { if (crypto?.randomUUID) return crypto.randomUUID(); } catch { /* fall through */ }
  const rnd = () => Math.random().toString(36).slice(2, 10);
  return `fl-${Date.now().toString(36)}-${rnd()}${rnd()}`;
}

function esc(v) { return String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
function fmtDate(v) { if (!v) return "-"; try { return new Date(v).toLocaleString(getLang() === "ar" ? "ar-EG" : "en-GB", { dateStyle: "medium", timeStyle: "short" }); } catch { return String(v); } }

function route() {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const name = parts[0] && ROUTES[parts[0]] ? parts[0] : "dashboard";
  return { name, param: parts[1] ? decodeURIComponent(parts[1]) : null };
}
function screen() { return route().name; }

function stateBox(kind, msg) {
  const role = kind === "error" ? "alert" : "status";
  return `<div class="notice ${kind === "error" ? "error" : ""}" role="${role}">${esc(msg)}</div>`;
}

async function load(fn) {
  try { return { data: await fn() }; }
  catch (e) {
    if (e instanceof ApiError && e.status === 0) return { error: t().state.offline };
    if (e instanceof ApiError && (e.status === 401 || e.status === 403)) return { error: e.message, auth: true };
    return { error: t().state.error };
  }
}

function navHtml(active) {
  const n = t().nav;
  const lit = NAV_PARENT[active] ?? active;
  const links = SCREENS.map((s) =>
    `<a class="navlink" href="#/${s}" ${s === lit ? 'aria-current="page"' : ""}>${icon(s)}<span>${esc(n[s])}</span></a>`).join("");
  const role = getLang() === "ar" ? "\u0627\u0644\u0645\u0624\u0633\u0633" : "Founder";
  return `<nav id="sidenav" aria-label="main">
    <div class="brand">${star(28)}<span class="wordmark">FIRSTLIGHT</span><span class="sub">Founder App</span></div>
    ${links}
    <div class="panel"><span class="avatar" aria-hidden="true">OA</span><span class="who"><strong>Omar Adel</strong><span>${role}</span></span></div>
  </nav>`;
}

function topbarHtml() {
  const ar = getLang() === "ar";
  const d = new Date().toLocaleDateString(ar ? "ar-EG" : "en-GB", { day: "2-digit", month: "short", year: "numeric" });
  return `<div class="topbar">
    <button type="button" class="menu-btn" id="menu-btn" aria-label="${ar ? "\u0627\u0641\u062a\u062d \u0627\u0644\u0642\u0627\u0626\u0645\u0629" : "Open menu"}" aria-controls="sidenav" aria-expanded="false"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <label class="search"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4.2-4.2"/></svg>
      <input id="gsearch" type="search" autocomplete="off" placeholder="${ar ? "\u0627\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0634\u0627\u0634\u0627\u062a (Ctrl + K)" : "Search screens (Ctrl + K)"}" aria-label="${ar ? "\u0627\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0634\u0627\u0634\u0627\u062a" : "Search screens"}">
    </label>
    <div class="topmeta"><span class="pill online"><i></i>${ar ? "\u0645\u062a\u0635\u0644" : "Online"}</span><span class="datestamp">${esc(d)}</span><span class="pill founder">FOUNDER</span></div>
  </div>`;
}

function wireMenu() {
  const layout = document.querySelector(".layout");
  const btn = document.getElementById("menu-btn");
  const nav = document.getElementById("sidenav");
  const scrim = document.getElementById("nav-scrim");
  if (!layout || !btn || !nav) return;
  const set = (open) => {
    layout.classList.toggle("nav-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("nav-locked", open);
    if (open) nav.querySelector("a")?.focus(); else if (document.activeElement && nav.contains(document.activeElement)) btn.focus();
  };
  btn.addEventListener("click", () => set(!layout.classList.contains("nav-open")));
  scrim?.addEventListener("click", () => set(false));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && layout.classList.contains("nav-open")) set(false); });
}

function wireTopbar() {
  const inp = document.getElementById("gsearch");
  if (!inp) return;
  const jump = () => {
    const q = inp.value.trim().toLowerCase();
    if (!q) return;
    const hit = SCREENS.find((s) => s.includes(q) || String(t().nav[s] || "").toLowerCase().includes(q));
    if (hit) location.hash = "#/" + hit;
  };
  inp.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); jump(); } });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); inp.focus(); }
  });
}

async function render() {
  document.documentElement.dir = STR[getLang()].dir;
  // lang must be a real BCP-47 tag: hybrid is English-dominant, so it reports en.
  document.documentElement.lang = getLang() === "ar" ? "ar" : "en";
  const r = route();
  const s = r.name;
  if (!me) {
    const r = await load(() => api.me());
    if (r.data) {
      me = r.data;
      sessionStorage.setItem("fl.tenant", me.tenantId);
    } else { renderLogin(); return; }
  }
  app.innerHTML = "";
  app.appendChild(el(`<div class="layout">${navHtml(s)}<div class="nav-scrim" id="nav-scrim"></div><div class="content">${topbarHtml()}<main id="main"></main></div></div>`));
  wireTopbar();
  wireMenu();
  const main = app.querySelector("main");
  await ROUTES[s](main, r.param);
}

function renderLogin(msg) {
  document.documentElement.dir = STR[getLang()].dir;
  // lang must be a real BCP-47 tag: hybrid is English-dominant, so it reports en.
  document.documentElement.lang = getLang() === "ar" ? "ar" : "en";
  const L = t().login;
  app.innerHTML = "";
  const box = el(`<div class="center"><form class="loginbox">
    <h1>${esc(t().appName)}</h1>
    <h2 style="font-size:16px;text-align:center;">${esc(L.title)}</h2>
    ${msg ? `<div class="notice error" role="alert">${esc(msg)}</div>` : ""}
    <label>${esc(L.email)}<input name="email" type="email" autocomplete="username" required></label>
    <label>${esc(L.password)}<input name="password" type="password" autocomplete="current-password" required></label>
    <button class="primary" type="submit">${esc(L.submit)}</button>
  </form></div>`);
  box.querySelector("form").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const fd = new FormData(ev.target);
    const btn = ev.target.querySelector("button");
    btn.disabled = true; btn.textContent = L.loading;
    try {
      await api.login(fd.get("email"), fd.get("password"));
      me = null;
      await render();
    } catch {
      renderLogin(L.failed);
    }
  });
  app.appendChild(box);
}

// ---- status pills: icon + word + colour, never colour alone (D4) ----
const PILL_ICON = {
  ok: '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5"/></svg>',
  warn: '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.4"/><path d="M12 7.6V12l3 1.9"/></svg>',
  bad: '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  info: '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.4"/><path d="M12 11.4v5"/><circle cx="12" cy="8" r=".9" fill="currentColor" stroke="none"/></svg>'
};
function pill(kind, label) {
  const k = PILL_ICON[kind] ? kind : "info";
  return `<span class="badge ${k}">${PILL_ICON[k]}${esc(label)}</span>`;
}
const PROJECT_PILL = { IN_PROGRESS: "warn", ACTIVE: "warn", COMPLETED: "ok", DONE: "ok", DELIVERED: "ok", ON_HOLD: "info", DRAFT: "info", CANCELLED: "bad" };
function projectPill(status) {
  const s = String(status ?? "");
  return pill(PROJECT_PILL[s] ?? "info", t().pstatus[s] ?? s);
}

const CHART_DAYS = 7;
function dayBuckets(items, n) {
  const out = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    out.push({ day: d, count: 0 });
  }
  for (const it of items) {
    const when = new Date(it.createdAt ?? it.requestedAt ?? it.sentAt ?? 0);
    if (Number.isNaN(when.getTime())) continue;
    const day = new Date(when);
    day.setHours(0, 0, 0, 0);
    const hit = out.find((b) => b.day.getTime() === day.getTime());
    if (hit) hit.count += 1;
  }
  return out;
}

// Inline SVG column chart: no chart library, no external request, and every
// bar is a real count from the records passed in.
function columnChart(buckets) {
  const ar = getLang() === "ar";
  const w = 620, h = 190, padL = 30, padR = 8, padT = 14, padB = 26;
  const max = Math.max(1, ...buckets.map((b) => b.count));
  const step = (w - padL - padR) / buckets.length;
  const bw = Math.min(38, step * 0.46);
  const grid = [0, 0.5, 1].map((f) => {
    const y = padT + (1 - f) * (h - padT - padB);
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="rgba(255,178,157,.16)" stroke-width="1"/>
      <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="ax">${Math.round(max * f)}</text>`;
  }).join("");
  const bars = buckets.map((b, i) => {
    const bh = (b.count / max) * (h - padT - padB);
    const x = padL + i * step + (step - bw) / 2;
    const y = h - padB - bh;
    const label = b.day.toLocaleDateString(ar ? "ar-EG" : "en-GB", { weekday: "short" });
    return `<g><title>${esc(label)}: ${b.count}</title>
      <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(bh, b.count > 0 ? 3 : 0).toFixed(1)}" rx="5" fill="url(#barg)"/>
      <text x="${(x + bw / 2).toFixed(1)}" y="${h - 8}" text-anchor="middle" class="ax">${esc(label)}</text></g>`;
  }).join("");
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="${esc(t().dash.activity7)}">
    <defs><linearGradient id="barg" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#A52E36"/><stop offset="60%" stop-color="#E25454"/><stop offset="100%" stop-color="#FF806A"/>
    </linearGradient></defs>${grid}${bars}</svg>`;
}

const DONUT_COLORS = ["#FF806A", "#E25454", "#A52E36", "#FFB29D", "#83252D", "#621C23"];
function donut(rows, total) {
  let acc = 0;
  const stops = rows.map((r, i) => {
    const from = (acc / total) * 360;
    acc += r.count;
    const to = (acc / total) * 360;
    return `${DONUT_COLORS[i % DONUT_COLORS.length]} ${from.toFixed(2)}deg ${to.toFixed(2)}deg`;
  }).join(",");
  return `<div class="donutwrap"><div class="donut" style="background:conic-gradient(${stops})" role="img" aria-label="${esc(t().dash.sourcesTitle)}">
      <div class="donut-hole"><strong>${total}</strong><span>${esc(t().dash.sourcesTitle)}</span></div></div>
    <ul class="legend">${rows.map((r, i) => `<li><i style="background:${DONUT_COLORS[i % DONUT_COLORS.length]}"></i><span class="grow">${esc(r.label)}</span><b>${r.count}</b></li>`).join("")}</ul></div>`;
}

async function vDash(main) {
  const d = t().dash;
  main.innerHTML = `<div class="pagehead"><h1>${esc(d.welcome)}, Omar</h1><p class="sub">${esc(d.sub)}</p></div>`;
  const [projects, inbox, notifs, agents, leads] = await Promise.all([
    load(() => api.projects()), load(() => api.approvalsInbox()), load(() => api.notifications()),
    load(() => api.agents()), load(() => api.leads())
  ]);

  const projectList = projects.data?.projects ?? [];
  const activeProjects = projectList.filter((p) => ["ACTIVE", "IN_PROGRESS"].includes(String(p.status))).length;
  const inboxRows = inbox.data?.inbox ?? [];
  const pending = inboxRows.filter((r) => r.status === "PENDING").length;
  const notes = notifs.data?.notifications ?? [];
  const agentsWorking = new Set((agents.data?.activations ?? []).filter((a) => a.isActive).map((a) => a.agentId)).size;
  const leadList = leads.data?.leads ?? [];

  // Tasks in review: counted across the studio's projects from real task rows.
  let inReview = null;
  if (projectList.length > 0) {
    const taskSets = await Promise.all(projectList.slice(0, 8).map((p) => load(() => api.tasks(p.id))));
    inReview = taskSets.reduce((n, r) => n + (r.data?.tasks ?? []).filter((k) => ["REVIEW", "IN_REVIEW", "PENDING_REVIEW"].includes(String(k.status))).length, 0);
  }

  const kpis = [
    { n: projects.error ? "-" : String(activeProjects), lbl: d.activeProjects },
    { n: inReview === null ? "-" : String(inReview), lbl: d.inReview },
    { n: inbox.error ? "-" : String(pending), lbl: d.pending },
    { n: agents.error ? "-" : String(agentsWorking), lbl: d.agentsWorking }
  ];
  main.appendChild(el(`<div class="grid k4">${kpis.map((k) => `<div class="kpi"><div class="kpi-n">${esc(k.n)}</div><div class="kpi-l">${esc(k.lbl)}</div></div>`).join("")}</div>`));

  // Chart + lead sources
  const buckets = dayBuckets(notes, CHART_DAYS);
  const hasChart = buckets.some((b) => b.count > 0);
  const byChannel = {};
  for (const l of leadList) byChannel[l.channel ?? "OTHER"] = (byChannel[l.channel ?? "OTHER"] ?? 0) + 1;
  const chanRows = Object.entries(byChannel).sort((a, b) => b[1] - a[1]).map(([c, n]) => ({ label: t().chan[c] ?? c, count: n }));
  const leadTotal = chanRows.reduce((n, r) => n + r.count, 0);
  main.appendChild(el(`<div class="grid col2">
    <section class="panel"><div class="panel-head"><h2>${esc(d.activity7)}</h2></div>
      ${hasChart ? columnChart(buckets) : `<p class="empty">${esc(d.perfEmpty)}</p>`}</section>
    <section class="panel"><div class="panel-head"><h2>${esc(d.sourcesTitle)}</h2></div>
      ${leadTotal > 0 ? donut(chanRows, leadTotal) : `<p class="empty">${esc(d.sourcesEmpty)}</p>`}</section>
  </div>`));

  // Recent projects, recent activity, quick actions
  const recent = [...projectList].sort((a, b) => String(b.updatedAt ?? b.createdAt ?? "").localeCompare(String(a.updatedAt ?? a.createdAt ?? ""))).slice(0, 4);
  const activity = [...notes].sort((a, b) => String(b.createdAt ?? "").localeCompare(String(a.createdAt ?? ""))).slice(0, 5);
  const qa = [["projects", d.qaNewProject], ["inbox", d.qaInbox], ["approvals", d.qaApprovals], ["analytics", d.qaReports]];
  main.appendChild(el(`<div class="grid col3">
    <section class="panel"><div class="panel-head"><h2>${esc(d.recentProjects)}</h2><a class="more" href="#/projects">${esc(d.viewAll)}</a></div>
      ${projects.error ? stateBox("error", projects.error) : recent.length === 0 ? `<p class="empty">${esc(t().state.empty)}</p>` : `<ul class="list">${recent.map((p) => `<li><span class="grow"><strong>${esc(p.name)}</strong><span class="meta">${esc(p.client?.name ?? p.serviceCategory ?? "")}</span></span>${projectPill(p.status)}</li>`).join("")}</ul>`}</section>
    <section class="panel"><div class="panel-head"><h2>${esc(d.recentActivity)}</h2></div>
      ${notifs.error ? stateBox("error", notifs.error) : activity.length === 0 ? `<p class="empty">${esc(d.noActivity)}</p>` : `<ul class="timeline">${activity.map((n) => `<li><i></i><span class="grow">${esc(t().ev[n.eventType] ?? n.eventType ?? "")}</span><time>${esc(fmtDate(n.createdAt))}</time></li>`).join("")}</ul>`}</section>
    <section class="panel"><div class="panel-head"><h2>${esc(d.quickActions)}</h2></div>
      <div class="qa">${qa.map(([s, lbl]) => `<a href="#/${s}">${icon(s)}<span>${esc(lbl)}</span></a>`).join("")}</div></section>
  </div>`));

  for (const r of [projects, inbox, notifs, agents, leads]) if (r.error) main.appendChild(el(stateBox("error", r.error)));
}

const AGENT_STATUS = { DRAFT: { ar: "مسودة", en: "Draft" }, APPROVED: { ar: "معتمد", en: "Approved" }, SUSPENDED: { ar: "موقوف", en: "Suspended" }, RETIRED: { ar: "مستبدل", en: "Retired" } };
const agentStatusL = (s) => (AGENT_STATUS[s] ? AGENT_STATUS[s][getLang()] ?? s : s);
const AGENT_PILL = { APPROVED: "ok", DRAFT: "info", SUSPENDED: "warn", RETIRED: "bad" };
function agentPill(status) { const s = String(status ?? ""); return pill(AGENT_PILL[s] ?? "info", agentStatusL(s)); }

const STUDIO_ROLES = [
  { key: "a1_manager", label: { ar: "A1 المنسق", en: "A1 Manager" } },
  { key: "a2_sales", label: { ar: "A2 المبيعات", en: "A2 Sales" } },
  { key: "a3_design", label: { ar: "A3 التصميم", en: "A3 Design" } },
  { key: "a4_delivery", label: { ar: "A4 التسليم", en: "A4 Delivery" } }
];

async function vTeam(main) {
  const d = t().team;
  main.innerHTML = `<div class="pagehead"><h1>${esc(d.title)}</h1><p class="sub">${esc(t().agent.permissions)} · ${esc(t().agent.activations)}</p></div>`;
  const r = await load(() => api.agents());
  if (r.error) { main.appendChild(el(stateBox("error", r.error))); return; }
  const agents = r.data.agents ?? [];
  const have = new Set(agents.map((a) => a.stableKey));
  const missing = STUDIO_ROLES.filter((role) => !have.has(role.key));
  if (missing.length > 0) {
    const box = el(`<section class="panel" style="margin-bottom:14px;"><div class="panel-head"><h2>${esc(d.registerTitle)}</h2></div>
      <p class="dimtext">${esc(d.registerNote)}</p>
      <p class="mono">${missing.map((role) => esc(role.label[getLang()] ?? role.label.en)).join(" · ")}</p>
      <button class="primary" id="reg-agents">${esc(d.registerBtn)}</button> <span class="dimtext" id="reg-msg" role="status"></span></section>`);
    main.appendChild(box);
    box.querySelector("#reg-agents").addEventListener("click", async (ev) => {
      ev.target.disabled = true;
      const msg = box.querySelector("#reg-msg");
      msg.textContent = t().state.loading;
      for (const role of missing) {
        const rr = await load(() => api.agentRegister(role.key));
        if (rr.error) { msg.textContent = rr.error; ev.target.disabled = false; return; }
      }
      msg.textContent = d.registered;
      setTimeout(() => vTeam(main), 600);
    });
  }
  if (agents.length === 0) { if (missing.length === 0) main.appendChild(el(stateBox("info", d.empty))); return; }
  const perms = {}; for (const p of r.data.permissions ?? []) perms[p.agentId] = (perms[p.agentId] ?? 0) + 1;
  const acts = {}; for (const a of r.data.activations ?? []) if (a.isActive) acts[a.agentId] = (acts[a.agentId] ?? 0) + 1;
  main.appendChild(el(`<div class="grid k3">${agents.map((a) => `<a class="panel agentcard" href="#/agent/${encodeURIComponent(a.id)}">
      <div class="row"><span class="avatar">${esc((a.name ?? "?").slice(0, 2))}</span><span class="grow"><strong>${esc(a.name)}</strong><span class="meta">${esc(a.stableKey)} · v${a.version}</span></span></div>
      <div class="row spread"><span class="mono">${perms[a.id] ?? 0} ${esc(d.perms)}</span><span class="mono">${acts[a.id] ?? 0} ${esc(d.projects)}</span>${agentPill(a.status)}</div>
    </a>`).join("")}</div>`));
}

async function vAgentDetail(main, id) {
  const d = t().agent;
  const back = `<a class="back" href="#/team">${icon("team")}<span>${esc(d.back)}</span></a>`;
  const [ar, pr, xr, cr] = await Promise.all([load(() => api.agents()), load(() => api.projects()), load(() => api.agentActivity(id)), load(() => api.agentChat(id))]);
  if (ar.error) { main.innerHTML = back; main.appendChild(el(stateBox("error", ar.error))); return; }
  const agent = (ar.data.agents ?? []).find((a) => a.id === id);
  if (!agent) { main.innerHTML = back; main.appendChild(el(stateBox("info", t().state.empty))); return; }
  const perms = (ar.data.permissions ?? []).filter((p) => p.agentId === id);
  const acts = (ar.data.activations ?? []).filter((a) => a.agentId === id);
  const projects = pr.data?.projects ?? [];
  const projName = {}; for (const p of projects) projName[p.id] = p.name;
  const running = acts.some((a) => a.isActive);
  const chatMsgs = cr.data?.messages ?? [];
  const chatReady = agent.status === "ACTIVE" && cr.data?.aiAvailable !== false;
  const chatBody = cr.error
    ? `<p class="empty">${esc(d.chatOff)}</p>`
    : chatMsgs.length === 0
      ? `<p class="empty">${esc(d.chatEmpty)}</p>`
      : chatMsgs.map((mm) => `<div class="chatmsg ${mm.role === "FOUNDER" ? "me" : "ai"}"><div class="chatbubble">${esc(mm.body)}</div><span class="chatmeta mono">${fmtDate(mm.createdAt)}${mm.model ? ` · ${esc(mm.model)}` : ""}</span></div>`).join("");
  main.innerHTML = `${back}
    <div class="pagehead"><h1>${esc(agent.name)}</h1><p class="sub">${esc(agent.stableKey)} · ${esc(d.version)} ${agent.version}</p></div>
    <section class="panel" style="margin-bottom:14px;"><div class="panel-head"><h2>${esc(d.controls)}</h2>${agent.status === "DRAFT" ? pill("info", d.stateDraft) : running ? pill("ok", d.stateRunning) : pill("info", d.statePaused)}</div>
      <div class="row" style="gap:8px;margin-bottom:12px;">
        ${agent.status === "DRAFT" ? `<button class="primary" id="ag-approve">${esc(d.approve)}</button>` : running ? `<button id="ag-pause">${esc(d.pause)}</button>` : `<button class="primary" id="ag-resume">${esc(d.resume)}</button>`}
        <span class="dimtext" id="ag-ctl-msg" role="status"></span>
      </div>
      <details class="runbox"><summary class="mono">${esc(d.runSection)}</summary>
      <form id="ag-instruct">
        <label class="mono" for="ag-proj">${esc(d.instructProject)}</label>
        <select id="ag-proj" required>${projects.length === 0 ? `<option value="" disabled selected>${esc(d.noProjectOpt)}</option>` : projects.map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("")}</select>
        ${projects.length === 0 ? `<p class="dimtext" style="margin:8px 0 0;">${esc(d.noProjectHint)} <a href="#/projects">${esc(d.noProjectLink)}</a></p>` : ""}
        <label class="mono" for="ag-prompt" style="margin-top:8px;">${esc(d.instructPrompt)}</label>
        <textarea id="ag-prompt" rows="3" maxlength="32000" required placeholder="${esc(d.instructPh)}"></textarea>
        <div style="margin-top:8px;"><button class="primary" type="submit" ${projects.length === 0 ? "disabled" : ""}>${esc(d.run)}</button> <span class="dimtext" id="ag-run-msg" role="status"></span></div>
      </form>
      </details>
    </section>
    <section class="panel" style="margin-bottom:14px;">
      <div class="panel-head"><h2>${esc(d.chat)}</h2>${chatReady ? pill("ok", d.chatOn) : pill("info", agent.status !== "ACTIVE" ? d.chatNeedsApproval : d.chatOff)}</div>
      <div id="ag-chat" class="chatthread">${chatBody}</div>
      <form id="ag-chat-form" style="margin-top:10px;">
        <textarea id="ag-chat-input" rows="2" maxlength="4000" placeholder="${esc(d.chatPh)}" ${chatReady ? "" : "disabled"}></textarea>
        <div class="row" style="gap:8px;margin-top:8px;">
          <button class="primary" type="submit" ${chatReady ? "" : "disabled"}>${esc(d.chatSend)}</button>
          <span class="dimtext" id="ag-chat-msg" role="status"></span>
        </div>
        <p class="dimtext" style="margin:8px 0 0;">${esc(d.chatPrivacy)}</p>
      </form>
    </section>
    <div class="grid col2">
      <section class="panel"><div class="panel-head"><h2>${esc(d.permissions)}</h2><span class="hint">${perms.length}</span></div>
        ${perms.length === 0 ? `<p class="empty">${esc(d.noPerms)}</p>` : `<ul class="list">${perms.map((p) => `<li><span class="grow mono">${esc(p.permissionKey)}</span></li>`).join("")}</ul>`}</section>
      <section class="panel"><div class="panel-head"><h2>${esc(d.activations)}</h2></div>
        <div class="row spread" style="margin-bottom:10px;">${agentPill(agent.status)}<span class="mono">${esc(d.model)}: ${esc(agent.modelProfile ?? "-")}</span></div>
        ${acts.length === 0 ? `<p class="empty">${esc(d.noActs)}</p>` : `<ul class="list">${acts.map((a) => `<li><span class="grow">${esc(projName[a.projectId] ?? d.tenantWide)}</span>${a.isActive ? pill("ok", t().pstatus.ACTIVE) : pill("info", t().pstatus.ON_HOLD)}</li>`).join("")}</ul>`}</section>
    </div>
    <section class="panel" style="margin-top:14px;"><div class="panel-head"><h2>${esc(d.activity)}</h2></div><div id="ag-feed"></div></section>
    <div class="notice" role="status">${esc(d.gated)}</div>`;
  const feed = main.querySelector("#ag-feed");
  if (xr.error) feed.innerHTML = `<p class="empty">${esc(d.feedOff)}</p>`;
  else {
    const execs = xr.data.executions ?? [];
    const logs = xr.data.logs ?? [];
    if (execs.length === 0 && logs.length === 0) feed.innerHTML = `<p class="empty">${esc(d.noActivity)}</p>`;
    else {
      const logList = logs.map((l) => `<li><span class="grow"><span class="mono">${esc(l.eventType)}</span> <span class="dimtext">${esc(projName[(execs.find((e) => e.id === l.executionId) ?? {}).projectId] ?? "")}</span></span><span class="mono">${fmtDate(l.createdAt)}</span></li>`).join("");
      const execList = execs.map((e) => `<li><span class="grow"><span class="mono">${esc(projName[e.projectId] ?? e.projectId)}</span>${e.taskId ? ` <span class="dimtext mono">${esc(e.taskId)}</span>` : ""}</span>${jobPill(e.status)}<span class="mono">${fmtDate(e.startedAt ?? e.completedAt)}</span></li>`).join("");
      feed.innerHTML = `${execs.length > 0 ? `<h3 class="mono">${esc(d.runs)}</h3><ul class="list">${execList}</ul>` : ""}${logs.length > 0 ? `<h3 class="mono" style="margin-top:10px;">${esc(d.events)}</h3><ul class="list">${logList}</ul>` : ""}`;
    }
  }
  const ctlMsg = main.querySelector("#ag-ctl-msg");
  main.querySelector("#ag-approve")?.addEventListener("click", async (ev) => {
    ev.target.disabled = true;
    const r = await load(() => api.agentApprove(id));
    if (r.error) { ctlMsg.textContent = r.error; ev.target.disabled = false; }
    else vAgentDetail(main, id);
  });
  main.querySelector("#ag-pause")?.addEventListener("click", async (ev) => {
    ev.target.disabled = true;
    const r = await load(() => api.agentPause(id, "founder pause from app"));
    if (r.error) { ctlMsg.textContent = r.error; ev.target.disabled = false; }
    else vAgentDetail(main, id);
  });
  main.querySelector("#ag-resume")?.addEventListener("click", async (ev) => {
    ev.target.disabled = true;
    const r = await load(() => api.agentResume(id));
    if (r.error) { ctlMsg.textContent = r.error; ev.target.disabled = false; }
    else vAgentDetail(main, id);
  });
  main.querySelector("#ag-instruct")?.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const msg = main.querySelector("#ag-run-msg");
    const btn = ev.target.querySelector("button[type=submit]");
    btn.disabled = true;
    msg.textContent = "";
    try {
      await api.agentRun({
        agentId: id,
        projectId: main.querySelector("#ag-proj").value,
        taskClass: "founder_instruction",
        prompt: main.querySelector("#ag-prompt").value,
        idempotencyKey: newKey()
      });
      msg.textContent = d.runStarted;
      setTimeout(() => vAgentDetail(main, id), 600);
    } catch (e) {
      msg.textContent = (e instanceof ApiError && e.code === "AI_UNAVAILABLE") ? d.aiOff : (e instanceof ApiError ? e.message : t().state.error);
      btn.disabled = false;
    }
  });
  const chatBox = main.querySelector("#ag-chat");
  if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
  main.querySelector("#ag-chat-form")?.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const note = main.querySelector("#ag-chat-msg");
    const input = main.querySelector("#ag-chat-input");
    const btn = ev.target.querySelector("button[type=submit]");
    const text = input.value.trim();
    if (!text) return;
    btn.disabled = true; input.disabled = true; note.textContent = d.chatThinking;
    try {
      await api.agentChatSend(id, text);
      vAgentDetail(main, id);
    } catch (e) {
      note.textContent = (e instanceof ApiError && e.code === "AI_UNAVAILABLE") ? d.aiOff
        : (e instanceof ApiError && e.code === "NOT_READY") ? d.chatNeedsApproval
        : (e instanceof ApiError && e.code === "QUOTA_EXHAUSTED") ? d.quotaStop
        : (e instanceof ApiError ? e.message : t().state.error);
      btn.disabled = false; input.disabled = false;
    }
  });
}

const JOB_STATUS = { QUEUE_ADMITTED: { ar: "في الطابور", en: "Queued" }, RUNNING: { ar: "شغال", en: "Running" }, SUCCEEDED: { ar: "خلص", en: "Done" }, FAILED: { ar: "فشل", en: "Failed" }, CANCELLED: { ar: "متلغي", en: "Cancelled" } };
const jobStatusL = (s) => (JOB_STATUS[s] ? JOB_STATUS[s][getLang()] ?? s : s);
const JOB_PILL = { SUCCEEDED: "ok", RUNNING: "warn", FAILED: "bad", CANCELLED: "info", QUEUE_ADMITTED: "info" };
const TASK_PILL = { DONE: "ok", COMPLETED: "ok", IN_PROGRESS: "warn", REVIEW: "warn", IN_REVIEW: "warn", BLOCKED: "bad", CANCELLED: "bad" };
function jobPill(s) { const k = String(s ?? ""); return pill(JOB_PILL[k] ?? "info", jobStatusL(k)); }
function taskPill(s) { const k = String(s ?? ""); return pill(TASK_PILL[k] ?? "info", t().pstatus[k] ?? k); }

async function vWork(main) {
  const d = t().work;
  main.innerHTML = `<div class="pagehead"><h1>${esc(d.title)}</h1><p class="sub">${esc(d.jobsTitle)}</p></div>`;
  const r = await load(() => api.projects());
  if (r.error) { main.appendChild(el(stateBox("error", r.error))); return; }
  if (r.data.projects.length === 0) { main.appendChild(el(stateBox("info", t().state.empty))); return; }
  const sel = el(`<div class="panel" style="margin-bottom:14px;"><label class="row spread" style="gap:12px;"><span class="mono">${esc(d.pickProject)}</span>
    <select style="max-width:320px;">${r.data.projects.map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("")}</select></label></div>`);
  main.appendChild(sel);
  const host = el("<div></div>");
  main.appendChild(host);
  async function showAll(pid) {
    host.innerHTML = stateBox("info", t().state.loading);
    const [jr, tr] = await Promise.all([load(() => api.projectJobs(pid)), load(() => api.tasks(pid))]);
    host.innerHTML = "";
    const jobs = jr.data?.jobs ?? [];
    host.appendChild(el(`<section class="panel" style="margin-bottom:14px;"><div class="panel-head"><h2>${esc(d.jobsTitle)}</h2><span class="hint">${jobs.length}</span></div>
      ${jr.error ? stateBox("error", jr.error) : jobs.length === 0 ? `<p class="empty">${esc(d.noJobs)}</p>` : `<table><thead><tr><th>${esc(d.jobKind)}</th><th>${esc(d.jobStatus)}</th><th>${esc(d.jobAttempt)}</th><th>${esc(d.jobWorker)}</th><th>${esc(d.lastProgress)}</th></tr></thead><tbody id="jobs-body"></tbody></table>`}</section>`));
    if (!jr.error && jobs.length > 0) {
      const cps = await Promise.all(jobs.map((j) => load(() => api.jobCheckpoints(j.id))));
      const rowsHtml = jobs.map((j, i) => {
        const list = cps[i].data ? (Array.isArray(cps[i].data) ? cps[i].data : cps[i].data.checkpoints ?? []) : [];
        const last = list.length > 0 ? list[list.length - 1] : null;
        const prog = cps[i].error ? "-" : last ? `${esc(last.label)} · ${fmtDate(last.createdAt)}` : esc(d.noProgress);
        return `<tr><td class="mono">${esc(j.kind)}</td><td>${jobPill(j.status)}</td><td class="mono">${j.attempt}/${j.maxAttempts}</td><td class="mono">${esc(j.workerId ?? "-")}</td><td class="small">${prog}</td></tr>`;
      }).join("");
      host.querySelector("#jobs-body").innerHTML = rowsHtml;
    }
    const tasks = tr.data?.tasks ?? [];
    host.appendChild(el(`<section class="panel"><div class="panel-head"><h2>${esc(d.taskTitle)}</h2><span class="hint">${tasks.length}</span></div>
      <button id="nt-toggle">${esc(d.addTask)}</button>
      <form id="nt-form" hidden style="margin-top:10px;">
        <label class="mono">${esc(d.taskName)}</label><input id="nt-title" required maxlength="300">
        <label class="mono">${esc(d.taskDesc)}</label><textarea id="nt-desc" rows="2" maxlength="4000"></textarea>
        <div class="grid col2"><div><label class="mono">${esc(d.taskPrio)}</label><input id="nt-prio" type="number" min="0" max="100" value="50"></div>
        <div><label class="mono">${esc(d.taskDue)}</label><input id="nt-due" type="date"></div></div>
        <button class="primary" type="submit">${esc(t().common.save)}</button> <span class="dimtext" id="nt-msg" role="status"></span>
      </form>
      <div id="task-list" style="margin-top:10px;">
      ${tr.error ? stateBox("error", tr.error) : tasks.length === 0 ? `<p class="empty">${esc(t().state.empty)}</p>` : `<ul class="list">${tasks.map((k) => `<li><a class="grow rowlink" href="#/task/${encodeURIComponent(pid + "|" + k.id)}"><strong>${esc(k.title)}</strong></a>${taskPill(k.status)}</li>`).join("")}</ul>`}
      </div></section>`));
    const ntForm = host.querySelector("#nt-form");
    host.querySelector("#nt-toggle").addEventListener("click", () => { ntForm.hidden = !ntForm.hidden; });
    ntForm.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const msg = host.querySelector("#nt-msg");
      const due = host.querySelector("#nt-due").value;
      const r2 = await load(() => api.createTask(pid, {
        title: host.querySelector("#nt-title").value,
        description: host.querySelector("#nt-desc").value || undefined,
        priority: Number(host.querySelector("#nt-prio").value),
        ...(due ? { dueAt: new Date(due + "T00:00:00Z").toISOString() } : {})
      }));
      if (r2.error) msg.textContent = r2.error; else { msg.textContent = t().common.saved; setTimeout(() => showAll(pid), 500); }
    });
  }
  sel.querySelector("select").addEventListener("change", (ev) => showAll(ev.target.value));
  await showAll(r.data.projects[0].id);
}

const TASK_NEXT = {
  DRAFT: ["READY", "CANCELLED"], READY: ["ASSIGNED", "CANCELLED"],
  ASSIGNED: ["IN_PROGRESS", "READY", "BLOCKED", "CANCELLED"],
  IN_PROGRESS: ["BLOCKED", "QA_PENDING", "FAILED", "CANCELLED"],
  BLOCKED: ["READY", "ASSIGNED", "CANCELLED"],
  QA_PENDING: ["IN_PROGRESS", "SECURITY_PENDING", "APPROVAL_PENDING", "FAILED"],
  SECURITY_PENDING: ["IN_PROGRESS", "APPROVAL_PENDING", "FAILED"],
  APPROVAL_PENDING: ["IN_PROGRESS", "COMPLETED", "FAILED"],
  COMPLETED: [], FAILED: [], CANCELLED: []
};

async function vTaskDetail(main, param) {
  const d = t().task;
  const [pid, tid] = String(param ?? "").split("|");
  const back = `<a class="back" href="#/work">${icon("work")}<span>${esc(d.back)}</span></a>`;
  const [tr, pr, mr, ar] = await Promise.all([load(() => api.tasks(pid)), load(() => api.projects()), load(() => api.members()), load(() => api.agents())]);
  if (tr.error) { main.innerHTML = back; main.appendChild(el(stateBox("error", tr.error))); return; }
  const task = (tr.data.tasks ?? []).find((k) => k.id === tid);
  if (!task) { main.innerHTML = back; main.appendChild(el(stateBox("info", t().state.empty))); return; }
  const proj = (pr.data?.projects ?? []).find((p) => p.id === pid);
  const people = (mr.data?.members ?? []).map((m2) => ({ id: m2.humanIdentityId, actorType: "HUMAN", name: m2.name }));
  const agents = (ar.data?.agents ?? []).filter((a) => a.status === "ACTIVE").map((a) => ({ id: a.id, actorType: "AGENT", name: a.name }));
  const targets = [...people, ...agents];
  const nameOf = {}; for (const tg of targets) nameOf[tg.id] = tg.name;
  const assignments = (task.assignments ?? []);
  const nexts = TASK_NEXT[task.status] ?? [];
  const finished = task.status === "COMPLETED" || task.status === "CANCELLED" || task.status === "FAILED";
  main.innerHTML = `${back}
    <div class="pagehead"><h1>${esc(task.title)}</h1><p class="sub">${esc(proj?.name ?? pid)}</p></div>
    <div class="grid col2">
      <section class="panel"><div class="panel-head"><h2>${esc(d.status)}</h2></div>
        <div style="margin-bottom:10px;">${taskPill(task.status)}</div>
        ${nexts.length === 0 ? "" : `<div class="row" style="gap:8px;flex-wrap:wrap;">${nexts.map((s) => `<button data-st="${s}" class="${s === "CANCELLED" ? "" : ""}">${esc(t().taskStatus[s] ?? s)}</button>`).join("")}</div>`}
        <div class="dimtext" id="td-msg" role="status"></div></section>
      <section class="panel"><div class="panel-head"><h2>${esc(d.assignees)}</h2></div>
        ${assignments.length === 0 ? `<p class="empty">${esc(d.noAssignees)}</p>` : `<ul class="list">${assignments.map((a) => `<li><span class="grow">${esc(nameOf[a.identityId] ?? a.identityId)}</span><span class="mono small">${esc(a.actorType)}</span><button data-un="${esc(a.identityId)}">${esc(d.unassign)}</button></li>`).join("")}</ul>`}
        ${finished || targets.length === 0 ? "" : `<div class="row" style="gap:8px;margin-top:8px;"><select id="td-who" class="grow">${targets.map((tg) => `<option value="${esc(tg.id)}|${tg.actorType}">${esc(tg.name)} (${tg.actorType === "AGENT" ? esc(d.agentKind) : esc(d.humanKind)})</option>`).join("")}</select><button id="td-assign">${esc(d.assign)}</button></div>`}
      </section>
    </div>
    ${finished ? "" : `<section class="panel" style="margin-top:14px;"><div class="panel-head"><h2>${esc(t().common.edit)}</h2></div>
      <form id="td-form">
        <label class="mono">${esc(t().work.taskName)}</label><input id="td-title" required maxlength="300" value="${esc(task.title ?? "")}">
        <label class="mono">${esc(t().work.taskDesc)}</label><textarea id="td-desc" rows="3" maxlength="4000">${esc(task.description ?? "")}</textarea>
        <label class="mono">${esc(t().work.taskPrio)}</label><input id="td-prio" type="number" min="0" max="100" value="${task.priority ?? 50}">
        <button class="primary" type="submit">${esc(t().common.save)}</button>
      </form></section>`}`;
  const msg = main.querySelector("#td-msg");
  main.querySelectorAll("[data-st]").forEach((b) => b.addEventListener("click", async () => {
    b.disabled = true;
    const r = await load(() => api.taskStatus(tid, b.dataset.st));
    if (r.error) { msg.textContent = r.error; b.disabled = false; } else vTaskDetail(main, param);
  }));
  main.querySelectorAll("[data-un]").forEach((b) => b.addEventListener("click", async () => {
    b.disabled = true;
    const r = await load(() => api.unassignTask(tid, b.dataset.un));
    if (r.error) { msg.textContent = r.error; b.disabled = false; } else vTaskDetail(main, param);
  }));
  main.querySelector("#td-assign")?.addEventListener("click", async () => {
    const [identityId, actorType] = main.querySelector("#td-who").value.split("|");
    const r = await load(() => api.assignTask(tid, identityId, actorType));
    if (r.error) msg.textContent = r.error; else vTaskDetail(main, param);
  });
  main.querySelector("#td-form")?.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const r = await load(() => api.updateTask(tid, {
      title: main.querySelector("#td-title").value,
      description: main.querySelector("#td-desc").value || null,
      priority: Number(main.querySelector("#td-prio").value)
    }));
    if (r.error) msg.textContent = r.error; else { msg.textContent = t().common.saved; setTimeout(() => vTaskDetail(main, param), 500); }
  });
}

const LEAD_PILL = { NEW: "info", CONTACTED: "warn", QUALIFIED: "warn", CONVERTED: "ok", LOST: "bad" };
function leadPill(s) { const k = String(s ?? ""); return pill(LEAD_PILL[k] ?? "info", k); }
const SERVICE_LABEL = {
  WEBSITE_DEVELOPMENT: { ar: "تطوير موقع", en: "Website development" },
  ECOMMERCE_DEVELOPMENT: { ar: "متجر إلكتروني", en: "Online store" },
  WEBSITE_ENHANCEMENT: { ar: "تحسين موقع", en: "Website improvement" }
};
const serviceL = (s) => (SERVICE_LABEL[s] ? SERVICE_LABEL[s][getLang()] ?? s : String(s ?? ""));

function fmtBytes(n) {
  if (n === null || n === undefined) return "-";
  const u = ["B", "KB", "MB", "GB"];
  let v = Number(n), i = 0;
  while (v >= 1024 && i < u.length - 1) { v /= 1024; i++; }
  return `${v.toFixed(i === 0 ? 0 : 1)} ${u[i]}`;
}

async function vCrm(main) {
  const d = t().crm;
  main.innerHTML = `<div class="pagehead"><h1>${esc(d.title)}</h1><p class="sub">${esc(t().dash.sourcesTitle)}</p></div>`;
  const [lr, cr] = await Promise.all([load(() => api.leads()), load(() => api.clients())]);
  if (lr.error) { main.appendChild(el(stateBox("error", lr.error))); return; }
  const leads = lr.data.leads ?? [];
  const clients = cr.data?.clients ?? [];
  const conv = leads.filter((l) => l.status === "CONVERTED").length;
  main.appendChild(el(`<div class="grid k3">
    <div class="kpi"><div class="kpi-n">${leads.length}</div><div class="kpi-l">${esc(d.leadsK)}</div></div>
    <div class="kpi"><div class="kpi-n">${conv}</div><div class="kpi-l">${esc(d.convK)}</div></div>
    <div class="kpi"><div class="kpi-n">${cr.error ? "-" : clients.length}</div><div class="kpi-l">${esc(t().customer.clientKind)}</div></div>
  </div>`));
  const formPanel = el(`<section class="panel" style="margin-bottom:14px;"><div class="row" style="gap:8px;">
    <button id="cf-lead">${esc(d.addLead)}</button><button id="cf-client">${esc(d.addClient)}</button><span class="dimtext" id="cf-msg" role="status"></span></div>
    <form id="cf-lead-form" hidden style="margin-top:10px;">
      <label class="mono">${esc(d.leadName)}</label><input id="cl-name" required maxlength="200">
      <div class="grid col2"><div><label class="mono">${esc(d.channel)}</label><select id="cl-channel">${Object.keys(t().chan).map((c) => `<option value="${c}">${esc(t().chan[c])}</option>`).join("")}</select></div>
      <div><label class="mono">${esc(d.source)}</label><input id="cl-source" maxlength="200"></div></div>
      <div class="grid col2"><div><label class="mono">${esc(d.phone)}</label><input id="cl-phone" maxlength="40" dir="ltr"></div>
      <div><label class="mono">${esc(d.email)}</label><input id="cl-email" type="email" maxlength="320" dir="ltr"></div></div>
      <button class="primary" type="submit">${esc(t().common.save)}</button>
    </form>
    <form id="cf-client-form" hidden style="margin-top:10px;">
      <label class="mono">${esc(d.clientName)}</label><input id="cc-name" required maxlength="200">
      <div class="grid col2"><div><label class="mono">${esc(d.phone)}</label><input id="cc-phone" maxlength="40" dir="ltr"></div>
      <div><label class="mono">${esc(d.email)}</label><input id="cc-email" type="email" maxlength="320" dir="ltr"></div></div>
      <label class="mono">${esc(t().customer.country)}</label><input id="cc-country" maxlength="2" dir="ltr" placeholder="EG">
      <button class="primary" type="submit">${esc(t().common.save)}</button>
    </form></section>`);
  main.appendChild(formPanel);
  const msg = formPanel.querySelector("#cf-msg");
  const leadForm = formPanel.querySelector("#cf-lead-form");
  const clientForm = formPanel.querySelector("#cf-client-form");
  formPanel.querySelector("#cf-lead").addEventListener("click", () => { leadForm.hidden = !leadForm.hidden; clientForm.hidden = true; });
  formPanel.querySelector("#cf-client").addEventListener("click", () => { clientForm.hidden = !clientForm.hidden; leadForm.hidden = true; });
  leadForm.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    msg.textContent = "";
    const r = await load(() => api.createLead({
      clientName: formPanel.querySelector("#cl-name").value,
      channel: formPanel.querySelector("#cl-channel").value,
      source: formPanel.querySelector("#cl-source").value || undefined,
      phone: formPanel.querySelector("#cl-phone").value || undefined,
      email: formPanel.querySelector("#cl-email").value || undefined
    }));
    if (r.error) msg.textContent = r.error; else { msg.textContent = t().common.saved; setTimeout(() => vCrm(main), 500); }
  });
  clientForm.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    msg.textContent = "";
    const r = await load(() => api.createClient({
      name: formPanel.querySelector("#cc-name").value,
      phone: formPanel.querySelector("#cc-phone").value || undefined,
      email: formPanel.querySelector("#cc-email").value || undefined,
      countryCode: formPanel.querySelector("#cc-country").value || undefined
    }));
    if (r.error) msg.textContent = r.error; else { msg.textContent = t().common.saved; setTimeout(() => vCrm(main), 500); }
  });
  if (leads.length === 0) { main.appendChild(el(stateBox("info", t().state.empty))); return; }
  main.appendChild(el(`<section class="panel"><div class="panel-head"><h2>${esc(d.title)}</h2></div>
    <table><thead><tr><th>${esc(d.name)}</th><th>${esc(d.channel)}</th><th>${esc(d.status)}</th><th></th></tr></thead>
    <tbody>${leads.map((l) => `<tr><td><a href="#/customer/${encodeURIComponent(l.id)}">${esc(l.clientName)}</a></td><td class="mono">${esc(t().chan[l.channel] ?? l.channel)}</td><td>${leadPill(l.status)}</td><td class="end"><a class="rowlink" href="#/customer/${encodeURIComponent(l.id)}">${esc(t().common.open)}</a></td></tr>`).join("")}</tbody></table></section>`));
}

async function vCustomerDetail(main, id) {
  const d = t().customer;
  const back = `<a class="back" href="#/crm">${icon("crm")}<span>${esc(d.back)}</span></a>`;
  const [lr, cr, pr] = await Promise.all([load(() => api.leads()), load(() => api.clients()), load(() => api.projects())]);
  const lead = (lr.data?.leads ?? []).find((l) => l.id === id);
  const client = (cr.data?.clients ?? []).find((c) => c.id === id);
  if (!lead && !client) { main.innerHTML = back; main.appendChild(el(stateBox("info", t().state.empty))); return; }
  const name = lead ? lead.clientName : client.name;
  const projects = (pr.data?.projects ?? []).filter((p) => (client && (p.clientId === client.id || p.client?.id === client.id)) || (!client && p.client?.name === name));
  main.innerHTML = `${back}
    <div class="pagehead"><h1>${esc(name)}</h1><p class="sub">${esc(lead ? d.lead : d.clientKind)}</p></div>
    <div class="grid col2">
      <section class="panel"><div class="panel-head"><h2>${esc(d.contact)}</h2></div>
        <dl class="kv">
          ${lead ? `<dt>${esc(t().common.channel)}</dt><dd>${esc(t().chan[lead.channel] ?? lead.channel)}</dd>` : ""}
          ${client?.email ? `<dt>${esc(d.email)}</dt><dd>${esc(client.email)}</dd>` : ""}
          ${client?.countryCode ? `<dt>${esc(d.country)}</dt><dd>${esc(client.countryCode)}</dd>` : ""}
          <dt>${esc(t().common.status)}</dt><dd>${lead ? leadPill(lead.status) : pill("ok", client.status ?? "")}</dd>
        </dl></section>
      <section class="panel"><div class="panel-head"><h2>${esc(d.projects)}</h2><span class="hint">${projects.length}</span></div>
        ${projects.length === 0 ? `<p class="empty">${esc(d.noProjects)}</p>` : `<ul class="list">${projects.map((p) => `<li><a class="grow rowlink" href="#/project/${encodeURIComponent(p.id)}"><strong>${esc(p.name)}</strong><span class="meta">${esc(serviceL(p.serviceCategory))}</span></a>${projectPill(p.status)}</li>`).join("")}</ul>`}</section>
    </div>
    <section class="panel" style="margin-top:14px;"><div class="panel-head"><h2>${esc(t().common.actions)}</h2></div><div id="cust-actions"></div></section>`;
  const act = main.querySelector("#cust-actions");
  if (lead) renderLeadActions(main, act, lead);
  else renderClientEdit(main, act, client);
}

const LEAD_NEXT = { NEW: ["REVIEWING", "CONTACTED", "DISQUALIFIED"], REVIEWING: ["NEW", "CONTACTED", "DISQUALIFIED"], CONTACTED: ["QUALIFIED", "DISQUALIFIED"], QUALIFIED: ["DISQUALIFIED"], DISQUALIFIED: ["NEW"], CONVERTED: [] };

function renderLeadActions(main, act, lead) {
  const d = t().customer;
  const nexts = LEAD_NEXT[lead.status] ?? [];
  act.innerHTML = `
    <div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:12px;">
      ${nexts.map((s) => `<button data-st="${s}">${esc(t().leadStatus[s] ?? s)}</button>`).join("")}
      ${lead.status !== "CONVERTED" && lead.status !== "DISQUALIFIED" ? `<button class="primary" id="la-convert">${esc(d.convert)}</button>` : ""}
      <button id="la-edit">${esc(t().common.edit)}</button>
      <span class="dimtext" id="la-msg" role="status"></span>
    </div>
    <form id="la-note"><label class="mono">${esc(d.addNote)}</label>
      <div class="row" style="gap:8px;"><input class="grow" id="la-note-text" maxlength="4000" placeholder="${esc(d.notePh)}"><button type="submit">${esc(t().common.save)}</button></div>
    </form>
    <form id="la-edit-form" hidden style="margin-top:10px;">
      <label class="mono">${esc(t().crm.leadName)}</label><input id="le-name" required maxlength="200">
      <div class="grid col2"><div><label class="mono">${esc(t().crm.phone)}</label><input id="le-phone" maxlength="40" dir="ltr"></div>
      <div><label class="mono">${esc(t().crm.email)}</label><input id="le-email" type="email" maxlength="320" dir="ltr"></div></div>
      <label class="mono">${esc(t().crm.source)}</label><input id="le-source" maxlength="200">
      <button class="primary" type="submit">${esc(t().common.save)}</button>
    </form>`;
  const msg = act.querySelector("#la-msg");
  act.querySelectorAll("[data-st]").forEach((b) => b.addEventListener("click", async () => {
    b.disabled = true;
    const r = await load(() => api.leadStatus(lead.id, b.dataset.st));
    if (r.error) { msg.textContent = r.error; b.disabled = false; } else vCustomerDetail(main, lead.id);
  }));
  act.querySelector("#la-convert")?.addEventListener("click", async (ev) => {
    if (!confirm(d.convertQ)) return;
    ev.target.disabled = true;
    const r = await load(() => api.leadConvert(lead.id));
    if (r.error) { msg.textContent = r.error; ev.target.disabled = false; } else { msg.textContent = t().crm.converted; setTimeout(() => vCustomerDetail(main, lead.id), 600); }
  });
  act.querySelector("#la-note").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const inp = act.querySelector("#la-note-text");
    if (!inp.value.trim()) return;
    const r = await load(() => api.leadNote(lead.id, inp.value.trim()));
    if (r.error) msg.textContent = r.error; else { msg.textContent = t().common.saved; inp.value = ""; }
  });
  const editForm = act.querySelector("#la-edit-form");
  act.querySelector("#la-edit").addEventListener("click", async () => {
    if (!editForm.hidden) { editForm.hidden = true; return; }
    const r = await load(() => api.lead(lead.id));
    if (r.error) { msg.textContent = r.error; return; }
    editForm.querySelector("#le-name").value = r.data.clientName ?? "";
    editForm.querySelector("#le-phone").value = r.data.phone ?? "";
    editForm.querySelector("#le-email").value = r.data.email ?? "";
    editForm.querySelector("#le-source").value = r.data.source ?? "";
    editForm.hidden = false;
  });
  editForm.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const r = await load(() => api.updateLead(lead.id, {
      clientName: editForm.querySelector("#le-name").value,
      phone: editForm.querySelector("#le-phone").value || null,
      email: editForm.querySelector("#le-email").value || null,
      source: editForm.querySelector("#le-source").value || null
    }));
    if (r.error) msg.textContent = r.error; else { msg.textContent = t().common.saved; setTimeout(() => vCustomerDetail(main, lead.id), 500); }
  });
}

function renderClientEdit(main, act, client) {
  const d = t().customer;
  act.innerHTML = `
    <div class="row" style="gap:8px;margin-bottom:12px;"><button id="ce-toggle">${esc(t().common.edit)}</button><span class="dimtext" id="ce-msg" role="status"></span></div>
    <form id="ce-form" hidden>
      <label class="mono">${esc(t().crm.clientName)}</label><input id="ce-name" required maxlength="200" value="${esc(client.name ?? "")}">
      <label class="mono">${esc(d.legalName)}</label><input id="ce-legal" maxlength="300" value="${esc(client.legalName ?? "")}">
      <div class="grid col2"><div><label class="mono">${esc(t().crm.phone)}</label><input id="ce-phone" maxlength="40" dir="ltr" value="${esc(client.phone ?? "")}"></div>
      <div><label class="mono">${esc(t().crm.email)}</label><input id="ce-email" type="email" maxlength="320" dir="ltr" value="${esc(client.email ?? "")}"></div></div>
      <label class="mono">${esc(d.country)}</label><input id="ce-country" maxlength="2" dir="ltr" value="${esc(client.countryCode ?? "")}">
      <button class="primary" type="submit">${esc(t().common.save)}</button>
    </form>`;
  const msg = act.querySelector("#ce-msg");
  const form = act.querySelector("#ce-form");
  act.querySelector("#ce-toggle").addEventListener("click", () => { form.hidden = !form.hidden; });
  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const r = await load(() => api.updateClient(client.id, {
      name: form.querySelector("#ce-name").value,
      legalName: form.querySelector("#ce-legal").value || null,
      phone: form.querySelector("#ce-phone").value || null,
      email: form.querySelector("#ce-email").value || null,
      countryCode: form.querySelector("#ce-country").value || null
    }));
    if (r.error) msg.textContent = r.error; else { msg.textContent = t().common.saved; setTimeout(() => vCustomerDetail(main, client.id), 500); }
  });
}

async function vProjects(main) {
  const d = t().projects;
  main.innerHTML = `<div class="pagehead"><h1>${esc(d.title)}</h1><p class="sub">${esc(t().common.status)}</p></div>`;
  const [r, cr] = await Promise.all([load(() => api.projects()), load(() => api.clients())]);
  if (r.error) { main.appendChild(el(stateBox("error", r.error))); return; }
  const list = r.data.projects ?? [];
  const clients = cr.data?.clients ?? [];
  const addPanel = el(`<section class="panel" style="margin-bottom:14px;"><div class="row" style="gap:8px;">
    <button id="np-toggle">${esc(d.addProject)}</button><span class="dimtext" id="np-msg" role="status"></span></div>
    <form id="np-form" hidden style="margin-top:10px;">
      <label class="mono">${esc(d.projName)}</label><input id="np-name" required maxlength="200">
      <label class="mono">${esc(d.client)}</label><select id="np-client" required>${clients.length === 0 ? `<option value="" disabled selected>${esc(t().state.empty)}</option>` : clients.map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join("")}</select>
      <div class="grid col2"><div><label class="mono">${esc(d.service)}</label><select id="np-service">${["WEBSITE_DEVELOPMENT", "ECOMMERCE_DEVELOPMENT", "WEBSITE_ENHANCEMENT"].map((s) => `<option value="${s}">${esc(serviceL(s))}</option>`).join("")}</select></div>
      <div><label class="mono">${esc(d.infra)}</label><select id="np-infra">${["CLIENT_OWNED", "STUDIO_ARRANGED_CLIENT_PAID", "STUDIO_MANAGED_CONTRACTED"].map((s) => `<option value="${s}">${esc(t().infra[s] ?? s)}</option>`).join("")}</select></div></div>
      <button class="primary" type="submit" ${clients.length === 0 ? "disabled" : ""}>${esc(t().common.save)}</button>
      ${clients.length === 0 ? `<p class="dimtext">${esc(d.needClient)}</p>` : ""}
    </form></section>`);
  main.appendChild(addPanel);
  const npForm = addPanel.querySelector("#np-form");
  addPanel.querySelector("#np-toggle").addEventListener("click", () => { npForm.hidden = !npForm.hidden; });
  npForm.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const msg = addPanel.querySelector("#np-msg");
    const r2 = await load(() => api.createProject({
      name: addPanel.querySelector("#np-name").value,
      clientId: addPanel.querySelector("#np-client").value,
      serviceCategory: addPanel.querySelector("#np-service").value,
      infrastructureArrangement: addPanel.querySelector("#np-infra").value
    }));
    if (r2.error) msg.textContent = r2.error; else { msg.textContent = t().common.saved; setTimeout(() => vProjects(main), 500); }
  });
  if (list.length === 0) { main.appendChild(el(stateBox("info", t().state.empty))); return; }
  main.appendChild(el(`<div class="grid k3">${list.map((p) => `<a class="panel projcard" href="#/project/${encodeURIComponent(p.id)}">
      <div class="row spread"><strong>${esc(p.name)}</strong>${projectPill(p.status)}</div>
      <div class="meta">${esc(p.client?.name ?? p.clientId ?? "")}</div>
      <div class="row spread" style="margin-top:10px;"><span class="tag">${esc(serviceL(p.serviceCategory))}</span><span class="mono small">${fmtDate(p.updatedAt ?? p.createdAt)}</span></div>
    </a>`).join("")}</div>`));
}

async function vProjectDetail(main, id) {
  const d = t().projectDetail;
  const back = `<a class="back" href="#/projects">${icon("projects")}<span>${esc(t().common.back)}</span></a>`;
  const [pr, fr, tr, jr, ctx] = await Promise.all([
    load(() => api.projects()), load(() => api.projectFiles(id)), load(() => api.tasks(id)),
    load(() => api.projectJobs(id)), load(() => api.projectContext(id))
  ]);
  if (pr.error) { main.innerHTML = back; main.appendChild(el(stateBox("error", pr.error))); return; }
  const p = (pr.data.projects ?? []).find((x) => x.id === id);
  if (!p) { main.innerHTML = back; main.appendChild(el(stateBox("info", t().state.empty))); return; }
  const files = fr.data?.files ?? [];
  const tasks = tr.data?.tasks ?? [];
  const jobs = jr.data?.jobs ?? [];
  const brief = ctx.data?.context?.brief ?? null;
  main.innerHTML = `${back}
    <div class="pagehead"><h1>${esc(p.name)}</h1><p class="sub">${esc(p.client?.name ?? p.clientId ?? "")} · ${esc(serviceL(p.serviceCategory))}</p></div>
    <div class="row spread" style="margin-bottom:14px;">${projectPill(p.status)}<span><button id="pe-toggle">${esc(t().common.edit)}</button> <a class="cta small" href="#/delivery/${encodeURIComponent(id)}">${icon("files")}<span>${esc(d.delivery)}</span></a></span></div>
    <section class="panel" id="pe-panel" hidden style="margin-bottom:14px;"><div class="panel-head"><h2>${esc(t().common.edit)}</h2><span class="dimtext" id="pe-msg" role="status"></span></div>
      <form id="pe-form">
        <label class="mono">${esc(t().projects.projName)}</label><input id="pe-name" required maxlength="200" value="${esc(p.name ?? "")}">
        <div class="grid col2"><div><label class="mono">${esc(t().projects.service)}</label><select id="pe-service">${["WEBSITE_DEVELOPMENT", "ECOMMERCE_DEVELOPMENT", "WEBSITE_ENHANCEMENT"].map((s) => `<option value="${s}" ${p.serviceCategory === s ? "selected" : ""}>${esc(serviceL(s))}</option>`).join("")}</select></div>
        <div><label class="mono">${esc(t().projects.infra)}</label><select id="pe-infra">${["CLIENT_OWNED", "STUDIO_ARRANGED_CLIENT_PAID", "STUDIO_MANAGED_CONTRACTED"].map((s) => `<option value="${s}" ${p.infrastructureArrangement === s ? "selected" : ""}>${esc(t().infra[s] ?? s)}</option>`).join("")}</select></div></div>
        <button class="primary" type="submit">${esc(t().common.save)}</button>
      </form></section>
    <div class="grid col2">
      <section class="panel"><div class="panel-head"><h2>${esc(d.brief)}</h2></div>
        ${brief ? `<p class="body">${esc(brief)}</p>` : `<p class="empty">${esc(d.noBrief)}</p>`}</section>
      <section class="panel"><div class="panel-head"><h2>${esc(d.jobs)}</h2><span class="hint">${jobs.length}</span></div>
        ${jr.error ? stateBox("error", jr.error) : jobs.length === 0 ? `<p class="empty">${esc(d.noJobs)}</p>` : `<ul class="list">${jobs.map((j) => `<li><span class="grow mono">${esc(j.kind)}</span>${jobPill(j.status)}</li>`).join("")}</ul>`}</section>
    </div>
    <div class="grid col2">
      <section class="panel"><div class="panel-head"><h2>${esc(d.tasks)}</h2><span class="hint">${tasks.length}</span></div>
        ${tr.error ? stateBox("error", tr.error) : tasks.length === 0 ? `<p class="empty">${esc(d.noTasks)}</p>` : `<ul class="list">${tasks.map((k) => `<li><a class="grow rowlink" href="#/task/${encodeURIComponent(id + "|" + k.id)}"><strong>${esc(k.title)}</strong></a>${taskPill(k.status)}</li>`).join("")}</ul>`}</section>
      <section class="panel"><div class="panel-head"><h2>${esc(d.files)}</h2><span class="hint">${files.length}</span></div>
        ${fr.error ? stateBox("error", fr.error) : files.length === 0 ? `<p class="empty">${esc(d.noFiles)}</p>` : `<ul class="list">${files.map((f) => `<li><span class="grow"><strong class="mono">${esc(f.name)}</strong><span class="meta">v${f.version ?? 1} · ${esc(fmtBytes(f.sizeBytes))}</span></span>${f.deliveredAt ? pill("ok", t().delivery.delivered) : pill("info", t().delivery.pending)}</li>`).join("")}</ul>`}</section>
    </div>`;
  const pePanel = main.querySelector("#pe-panel");
  main.querySelector("#pe-toggle").addEventListener("click", () => { pePanel.hidden = !pePanel.hidden; });
  main.querySelector("#pe-form").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const msg = main.querySelector("#pe-msg");
    const r = await load(() => api.updateProject(id, {
      name: main.querySelector("#pe-name").value,
      serviceCategory: main.querySelector("#pe-service").value,
      infrastructureArrangement: main.querySelector("#pe-infra").value
    }));
    if (r.error) msg.textContent = r.error; else { msg.textContent = t().common.saved; setTimeout(() => vProjectDetail(main, id), 500); }
  });
}

async function vDelivery(main, param) {
  const d = t().delivery;
  main.innerHTML = `<div class="pagehead"><h1>${esc(d.title)}</h1><p class="sub">${esc(d.portalNote)}</p></div>`;
  const pr = await load(() => api.projects());
  if (pr.error) { main.appendChild(el(stateBox("error", pr.error))); return; }
  const list = pr.data.projects ?? [];
  if (list.length === 0) { main.appendChild(el(stateBox("info", t().state.empty))); return; }
  const current = list.find((p) => p.id === param) ?? list[0];
  const sel = el(`<div class="panel" style="margin-bottom:14px;"><label class="row spread" style="gap:12px;"><span class="mono">${esc(d.pick)}</span>
    <select style="max-width:320px;">${list.map((p) => `<option value="${esc(p.id)}" ${p.id === current.id ? "selected" : ""}>${esc(p.name)}</option>`).join("")}</select></label></div>`);
  main.appendChild(sel);
  sel.querySelector("select").addEventListener("change", (ev) => { location.hash = `#/delivery/${encodeURIComponent(ev.target.value)}`; });
  const host = el("<div></div>");
  main.appendChild(host);
  async function show(pid) {
    host.innerHTML = stateBox("info", t().state.loading);
    const fr = await load(() => api.projectFiles(pid));
    const files = fr.data?.files ?? [];
    const delivered = files.filter((f) => f.deliveredAt).length;
    host.innerHTML = "";
    host.appendChild(el(`<div class="grid col2">
      <section class="panel"><div class="panel-head"><h2>${esc(d.files)}</h2><span class="hint">${delivered}/${files.length}</span></div>
        ${fr.error ? stateBox("error", fr.error) : files.length === 0 ? `<p class="empty">${esc(d.noFiles)}</p>` : `<table><thead><tr><th>${esc(t().files.title)}</th><th>${esc(t().files.version)}</th><th>${esc(d.portal)}</th></tr></thead>
          <tbody>${files.map((f) => `<tr><td class="mono">${esc(f.name)}</td><td class="mono">v${f.version ?? 1}</td><td>${f.deliveredAt ? pill("ok", d.delivered) : pill("info", d.pending)}</td></tr>`).join("")}</tbody></table>`}</section>
      <section class="panel"><div class="panel-head"><h2>${esc(d.portal)}</h2></div>
        <p class="body">${esc(d.portalNote)}</p>
        <div class="row spread" style="margin-top:12px;">${files.length > 0 && delivered === files.length ? pill("ok", d.ready) : pill("info", d.notReady)}</div></section>
    </div>`));
  }
  await show(current.id);
}

async function vApprovals(main) {
  const d = t().approvals;
  const r = await load(() => api.approvalsInbox());
  main.innerHTML = `<div class="pagehead"><h1>${esc(d.title)}</h1><p class="sub">${r.error || !r.data ? "" : esc(t().common.actions)}</p></div>`;
  if (r.error) { main.appendChild(el(stateBox("error", r.error))); return; }
  const rows = (r.data.inbox ?? []).filter((x) => x.status === "PENDING");
  if (rows.length === 0) { main.appendChild(el(stateBox("info", d.empty))); return; }
  for (const row of rows) {
    const card = el(`<section class="panel" style="margin-bottom:12px;">
      <div class="row spread"><a class="grow rowlink" href="#/approval/${encodeURIComponent(row.id)}"><strong>${esc(row.title)}</strong></a><span class="tag">${esc(row.scope)}</span></div>
      <div class="meta" style="margin:6px 0 12px;">${esc(row.kind)} · ${fmtDate(row.requestedAt)}</div>
      <div class="row" style="gap:10px;"><input class="grow" placeholder="${esc(d.reason)}" aria-label="${esc(d.reason)}">
      <button class="primary" data-a="approve">${esc(d.approve)}</button><button data-a="reject">${esc(d.reject)}</button></div>
      <div class="msg" role="status"></div></section>`);
    async function decide(approved) {
      const reason = card.querySelector("input").value;
      const dr = await load(() => api.decide(row.id, approved, reason));
      card.querySelector(".msg").textContent = dr.error ? dr.error : d.decided;
      if (!dr.error) setTimeout(render, 700);
    }
    card.querySelector('[data-a="approve"]').addEventListener("click", () => decide(true));
    card.querySelector('[data-a="reject"]').addEventListener("click", () => decide(false));
    main.appendChild(card);
  }
}

async function vApprovalDetail(main, id) {
  const d = t().approvalDetail;
  const back = `<a class="back" href="#/approvals">${icon("approvals")}<span>${esc(d.back)}</span></a>`;
  const r = await load(() => api.approvals());
  if (r.error) { main.innerHTML = back; main.appendChild(el(stateBox("error", r.error))); return; }
  const list = r.data.approvals ?? [];
  const a = list.find((x) => x.id === id);
  if (!a) { main.innerHTML = back; main.appendChild(el(stateBox("info", t().state.empty))); return; }
  main.innerHTML = `${back}
    <div class="pagehead"><h1>${esc(a.title)}</h1><p class="sub">${esc(a.scope)}</p></div>
    <div class="row spread" style="margin-bottom:14px;">${a.status === "PENDING" ? pill("warn", d.pending) : pill(a.status === "APPROVED" ? "ok" : "bad", a.status)}</div>
    <div class="grid col2">
      <section class="panel"><div class="panel-head"><h2>${esc(d.kind)}</h2></div>
        <dl class="kv">
          <dt>${esc(d.kind)}</dt><dd>${esc(a.kind)}</dd>
          <dt>${esc(d.scope)}</dt><dd>${esc(a.scope)}</dd>
          <dt>${esc(d.requested)}</dt><dd>${esc(fmtDate(a.requestedAt))}</dd>
          ${a.decidedAt ? `<dt>${esc(d.decidedAt)}</dt><dd>${esc(fmtDate(a.decidedAt))}</dd>` : ""}
          ${a.reason ? `<dt>${esc(d.reason)}</dt><dd>${esc(a.reason)}</dd>` : ""}
        </dl></section>
      <section class="panel"><div class="panel-head"><h2>${esc(d.payload)}</h2></div>
        ${a.payload ? `<pre class="code">${esc(JSON.stringify(a.payload, null, 2))}</pre>` : `<p class="empty">${esc(t().common.none)}</p>`}</section>
    </div>`;
}

// ---- 7.2 finance (Gate 2 answered). EGP only; amounts come from the founder, nothing is calculated for him.
const QUOTE_PILL = { DRAFT: "info", SENT: "warn", ACCEPTED: "ok", REJECTED: "bad" };
const INVOICE_PILL = { DRAFT: "info", ISSUED: "warn", PART_PAID: "warn", PAID: "ok", VOID: "bad" };
function money(m) { return m ? esc(getLang() === "ar" ? m.displayAr : m.display) : "-"; }
function finError(e) {
  const d = t().fin;
  if (e instanceof ApiError && d.errors[e.code]) return d.errors[e.code];
  return e instanceof ApiError ? e.message : String(e);
}
function finNotice(main, msg) {
  let n = main.querySelector("#fin-msg");
  if (!n) { n = el(`<div id="fin-msg" class="notice error" role="alert"></div>`); main.prepend(n); }
  n.textContent = msg;
}

async function vFinance(main) {
  const d = t().fin;
  main.innerHTML = `<div class="pagehead"><h1>${esc(t().financeHub.title)}</h1><p class="sub">${esc(t().finance.title)}</p></div>
    <div class="notice" role="status">${esc(d.hubGate)}</div>
    <div class="grid col2">
      <section class="panel"><div class="panel-head"><h2>${esc(d.hubQuote)}</h2></div>
        <p class="body">${esc(d.hubQuoteNote)}</p>
        <a class="cta small" href="#/quote">${icon("finance")}<span>${esc(d.hubQuote)}</span></a></section>
      <section class="panel"><div class="panel-head"><h2>${esc(d.hubInvoices)}</h2></div>
        <p class="body">${esc(d.hubInvoicesNote)}</p>
        <a class="cta small" href="#/invoices">${icon("finance")}<span>${esc(d.hubInvoices)}</span></a></section>
    </div>
    <p class="body dimtext">${esc(d.tax)}</p>`;
}

async function vQuote(main) {
  const d = t().fin;
  const back = `<a class="back" href="#/finance">${icon("finance")}<span>${esc(t().common.back)}</span></a>`;
  const [cr, pr, qr] = await Promise.all([load(() => api.clients()), load(() => api.projects()), load(() => api.finQuotes())]);
  const clients = cr.data?.clients ?? [];
  const projects = pr.data?.projects ?? [];
  const quotes = qr.data?.quotes ?? [];
  const opt = (rows, label) => `<option value="">${esc(d.none)}</option>` + rows.map((r) => `<option value="${esc(r.id)}">${esc(r[label])}</option>`).join("");
  const actions = (q) => {
    const b = (to, label, cls = "") => `<button class="${cls}" data-q="${esc(q.id)}" data-to="${to}">${esc(label)}</button>`;
    if (q.status === "DRAFT") return b("SENT", d.markSent);
    if (q.status === "SENT") return b("ACCEPTED", d.markAccepted, "primary") + " " + b("REJECTED", d.markRejected);
    if (q.status === "REJECTED") return b("DRAFT", d.reopen);
    return `<button class="primary" data-mk="${esc(q.id)}">${esc(d.makeInvoice)}</button>`;
  };
  main.innerHTML = `${back}
    <div class="pagehead"><h1>${esc(t().quote.title)}</h1><p class="sub">${esc(t().finance.title)}</p></div>
    ${qr.error ? stateBox("error", qr.error) : ""}
    <p class="body dimtext">${esc(d.tax)}</p>
    <div class="grid">
      <section class="panel"><div class="panel-head"><h2>${esc(d.quoteNew)}</h2></div>
        <div class="row" style="gap:10px;flex-direction:column;align-items:stretch;">
          <label class="field"><span>${esc(d.title)}</span><input id="q-title" maxlength="200" autocomplete="off"></label>
          <label class="field"><span>${esc(d.client)}</span><select id="q-client">${opt(clients, "name")}</select></label>
          <label class="field"><span>${esc(d.project)}</span><select id="q-project">${opt(projects, "name")}</select></label>
          <label class="field"><span>${esc(d.amount)}</span><input id="q-price" inputmode="numeric" placeholder="${esc(d.amountPh)}" autocomplete="off"></label>
          <button class="primary" id="q-save">${esc(d.save)}</button>
        </div></section>
      <section class="panel"><div class="panel-head"><h2>${esc(d.quotes)}</h2></div>
        ${quotes.length === 0 ? `<p class="empty">${esc(d.noQuotes)}</p>` : `<div class="tscroll"><table><thead><tr><th>${esc(d.title)}</th><th>${esc(d.total)}</th><th>${esc(t().common.status)}</th><th>${esc(d.actions)}</th></tr></thead>
        <tbody>${quotes.map((q) => `<tr><td>${esc(q.title)}</td><td class="mono">${money(q.amount)}</td><td>${pill(QUOTE_PILL[q.status] ?? "info", d.status[q.status] ?? q.status)}</td><td>${actions(q)}</td></tr>`).join("")}</tbody></table></div>`}
      </section>
    </div>`;
  main.querySelector("#q-save").addEventListener("click", async () => {
    try {
      await api.finCreateQuote({ title: main.querySelector("#q-title").value.trim(), amount: main.querySelector("#q-price").value.trim(),
        clientId: main.querySelector("#q-client").value || undefined, projectId: main.querySelector("#q-project").value || undefined });
      await vQuote(main);
    } catch (e) { finNotice(main, finError(e)); }
  });
  main.querySelectorAll("button[data-q]").forEach((b) => b.addEventListener("click", async () => {
    try { await api.finQuoteStatus(b.dataset.q, b.dataset.to); await vQuote(main); }
    catch (e) {
      if (e instanceof ApiError && e.code === "APPROVAL_REQUIRED") { showApprovalNeeded(main, b.dataset.q, b.dataset.to); return; }
      finNotice(main, finError(e));
    }
  }));
  main.querySelectorAll("button[data-mk]").forEach((b) => b.addEventListener("click", async () => {
    try { await api.finCreateInvoice({ quoteId: b.dataset.mk }); location.hash = "#/invoices"; } catch (e) { finNotice(main, finError(e)); }
  }));
}

/**
 * A quote at or above the founder's threshold needs his recorded approval.
 * One tap here writes both steps (request + decision) and retries the send, so
 * the audit trail still shows the founder approving this exact quote.
 */
function showApprovalNeeded(main, quoteId, to) {
  const d = t().fin;
  let box = main.querySelector("#fin-approval");
  if (!box) { box = el(`<div id="fin-approval" class="notice" role="alert"></div>`); main.prepend(box); }
  box.innerHTML = `<div>${esc(d.approvalNeeded)}</div>
    <div class="row" style="gap:8px;margin-top:10px;"><button class="primary" id="ap-confirm">${esc(d.approvalConfirm)}</button><span class="dimtext" id="ap-msg" role="status"></span></div>`;
  box.querySelector("#ap-confirm").addEventListener("click", async (ev) => {
    ev.target.disabled = true;
    const msg = box.querySelector("#ap-msg");
    try {
      const req = await api.finQuoteApprovalRequest(quoteId);
      if (!req.requestId) { await api.finQuoteStatus(quoteId, to); await vQuote(main); return; }
      await api.decide(req.requestId, true, d.approvalReason);
      await api.finQuoteStatus(quoteId, to);
      await vQuote(main);
    } catch (e) {
      msg.textContent = finError(e);
      ev.target.disabled = false;
    }
  });
}

async function vInvoices(main) {
  const d = t().fin;
  const back = `<a class="back" href="#/finance">${icon("finance")}<span>${esc(t().common.back)}</span></a>`;
  const [ir, nr, pr] = await Promise.all([load(() => api.finInvoices()), load(() => api.finNumbering()), load(() => api.projects())]);
  const invoices = ir.data?.invoices ?? [];
  const num = nr.data;
  const projects = pr.data?.projects ?? [];
  const actions = (v) => {
    const b = (attr, label, cls = "") => `<button class="${cls}" ${attr}="${esc(v.id)}">${esc(label)}</button>`;
    const out = [];
    if (v.status === "DRAFT") out.push(b("data-issue", d.issue, "primary"), b("data-void", d.void));
    if (v.status === "ISSUED") out.push(b("data-pay", d.recordPayment, "primary"), b("data-void", d.void));
    if (v.status === "PART_PAID") out.push(b("data-pay", d.recordPayment, "primary"));
    return out.join(" ");
  };
  main.innerHTML = `${back}
    <div class="pagehead"><h1>${esc(t().invoices.title)}</h1><p class="sub">${esc(t().finance.title)}</p></div>
    ${ir.error ? stateBox("error", ir.error) : ""}
    <div class="notice" role="status">${num ? esc(num.formatApproved ? `${d.numApproved} ${num.example}` : d.numPending) : ""}
      ${num && !num.formatApproved ? `<div style="margin-top:10px;"><button id="num-approve" class="primary">${esc(getLang() === "ar" ? "اعتمد الشكل " + "FL-YYYY-NNNN" : "Approve format FL-YYYY-NNNN")}</button> <span class="dimtext" id="num-msg" role="status"></span></div>` : ""}</div>
    <p class="body dimtext">${esc(d.tax)}</p>
    <section class="panel"><div class="panel-head"><h2>${esc(d.newInvoice)}</h2></div>
      <div class="row" style="gap:10px;flex-wrap:wrap;align-items:flex-end;">
        <label class="field"><span>${esc(d.project)}</span><select id="i-project"><option value="">${esc(d.none)}</option>${projects.map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("")}</select></label>
        <label class="field"><span>${esc(d.amount)}</span><input id="i-amount" inputmode="numeric" placeholder="${esc(d.amountPh)}" autocomplete="off"></label>
        <button class="primary" id="i-new">${esc(d.createInvoice)}</button>
      </div></section>
    <section class="panel"><div class="panel-head"><h2>${esc(d.invoicesTitle)}</h2></div>
      ${invoices.length === 0 ? `<p class="empty">${esc(d.noInvoices)}</p>` : `<div class="tscroll"><table><thead><tr><th>${esc(d.number)}</th><th>${esc(d.total)}</th><th>${esc(d.paid)}</th><th>${esc(d.outstanding)}</th><th>${esc(t().common.status)}</th><th>${esc(d.actions)}</th></tr></thead>
      <tbody>${invoices.map((v) => `<tr><td class="mono">${v.number ? esc(v.number) : `<span class="dimtext">${esc(d.noNumber)}</span>`}</td>
        <td class="mono">${money(v.amount)}</td><td class="mono">${money(v.paid)}</td><td class="mono">${money(v.outstanding)}</td>
        <td>${pill(INVOICE_PILL[v.status] ?? "info", d.status[v.status] ?? v.status)}</td><td>${actions(v)}</td></tr>
        <tr class="inline-form" id="f-${esc(v.id)}" hidden><td colspan="6"></td></tr>`).join("")}</tbody></table></div>`}
    </section>`;
  const guard = (fn) => async (ev) => { try { await fn(ev); } catch (e) { finNotice(main, finError(e)); } };
  main.querySelector("#i-new").addEventListener("click", guard(async () => {
    await api.finCreateInvoice({ amount: main.querySelector("#i-amount").value.trim(), projectId: main.querySelector("#i-project").value || undefined });
    await vInvoices(main);
  }));
  main.querySelector("#num-approve")?.addEventListener("click", guard(async () => { await api.finApproveNumbering("FL"); await vInvoices(main); }));
  main.querySelectorAll("button[data-issue]").forEach((b) => b.addEventListener("click", guard(async () => { await api.finIssue(b.dataset.issue); await vInvoices(main); })));
  const openForm = (id, html, onSave) => {
    const row = main.querySelector(`#f-${CSS.escape(id)}`);
    row.hidden = false;
    row.firstElementChild.innerHTML = html;
    row.querySelector("[data-save]").addEventListener("click", guard(onSave));
    row.querySelector("[data-cancel]").addEventListener("click", () => { row.hidden = true; });
  };
  main.querySelectorAll("button[data-pay]").forEach((b) => b.addEventListener("click", () => openForm(b.dataset.pay,
    `<div class="row" style="gap:10px;flex-wrap:wrap;align-items:flex-end;"><label class="field"><span>${esc(d.paid)} (EGP)</span><input id="pay-a" inputmode="numeric" autocomplete="off"></label>
     <label class="field"><span>${esc(d.note)}</span><input id="pay-n" maxlength="500" autocomplete="off"></label>
     <button class="primary" data-save>${esc(d.savePayment)}</button><button data-cancel>${esc(d.cancel)}</button></div>`,
    async () => { await api.finPay(b.dataset.pay, { amount: main.querySelector("#pay-a").value.trim(), note: main.querySelector("#pay-n").value.trim() }); await vInvoices(main); })));
  main.querySelectorAll("button[data-void]").forEach((b) => b.addEventListener("click", () => openForm(b.dataset.void,
    `<div class="row" style="gap:10px;flex-wrap:wrap;align-items:flex-end;"><label class="field"><span>${esc(d.voidReason)}</span><input id="void-r" maxlength="500" autocomplete="off"></label>
     <button class="primary" data-save>${esc(d.confirmVoid)}</button><button data-cancel>${esc(d.cancel)}</button></div>`,
    async () => { await api.finVoid(b.dataset.void, main.querySelector("#void-r").value.trim() || "-"); await vInvoices(main); })));
}

async function vAnalytics(main) {
  const an = t().analytics;
  main.innerHTML = `<div class="pagehead"><h1>${esc(an.title)}</h1><p class="sub">${esc(an.today)}</p></div>`;
  const r = await load(() => api.usageSummary());
  if (r.error) { main.appendChild(el(stateBox("error", r.error))); return; }
  const s = r.data;
  if (s.total.events === 0) { main.appendChild(el(stateBox("info", an.empty))); return; }
  const kindRows = Object.entries(s.today.byKind).map(([k, v]) => `<tr><td class="mono">${esc(k)}</td><td class="mono">${esc(String(v))}</td></tr>`).join("");
  const provRows = Object.entries(s.today.byProvider).map(([p, v]) => {
    const cap = s.today.caps?.[p];
    return `<tr><td class="mono">${esc(p)}</td><td class="mono">${esc(String(v))}${cap ? ` / ${esc(String(cap))}` : ""}</td></tr>`;
  }).join("");
  main.appendChild(el(`<div class="grid k2">
    <div class="kpi"><div class="kpi-n">${esc(String(s.total.units))}</div><div class="kpi-l">${esc(an.totalUnits)}</div></div>
    <div class="kpi"><div class="kpi-n">${esc(String(s.total.events))}</div><div class="kpi-l">${esc(an.totalEvents)}</div></div>
  </div>
  <div class="grid col2">
    <section class="panel"><div class="panel-head"><h2>${esc(an.today)} · ${esc(an.byKind)}</h2></div>
      <table><thead><tr><th>${esc(an.byKind)}</th><th>${esc(an.units)}</th></tr></thead><tbody>${kindRows || `<tr><td colspan="2" class="empty-cell">${esc(an.emptyToday)}</td></tr>`}</tbody></table></section>
    <section class="panel"><div class="panel-head"><h2>${esc(an.byProvider)}</h2></div>
      <table><thead><tr><th>${esc(an.byProvider)}</th><th>${esc(an.units)} / ${esc(an.cap)}</th></tr></thead><tbody>${provRows || `<tr><td colspan="2" class="empty-cell">${esc(an.emptyToday)}</td></tr>`}</tbody></table></section>
  </div>`));
}

async function vInbox(main) {
  const d = t().inbox;
  main.innerHTML = `<div class="pagehead"><h1>${esc(d.title)}</h1><p class="sub">${esc(d.drafts)}</p></div>`;
  const [cr, nr] = await Promise.all([load(() => api.communications()), load(() => api.notifications())]);
  if (cr.error) { main.appendChild(el(stateBox("error", cr.error))); return; }
  const rows = cr.data.communications ?? [];
  if (rows.length === 0) {
    main.appendChild(el(stateBox("info", d.empty)));
  } else {
    for (const c of rows) {
      const state = c.status === "DRAFT" ? pill("info", d.drafts) : c.status === "SENT" ? pill("ok", d.sent) : c.approvalStatus === "APPROVED" ? pill("ok", d.approved) : pill("warn", d.waiting);
      const card = el(`<section class="panel" style="margin-bottom:12px;">
        <div class="row spread"><strong class="grow">${esc(c.subject)}</strong>${state}</div>
        <div class="meta" style="margin:6px 0;">${esc(c.projectName ?? "-")} · <span class="tag">${esc(c.channel)}</span> · ${fmtDate(c.createdAt)}</div>
        <details class="body"><summary>${esc(d.viewBody)}</summary><p style="white-space:pre-wrap;margin:8px 0 0;">${esc(c.body)}</p></details>
        <div class="row actions" style="margin-top:10px;gap:10px;"></div>
        <div class="msg" role="status"></div></section>`);
      const actions = card.querySelector(".actions");
      if (c.status === "DRAFT") {
        const eb = el(`<button>${esc(t().common.edit)}</button>`);
        eb.addEventListener("click", () => {
          card.querySelector("details.body").insertAdjacentHTML("afterend", `<form class="comm-edit" style="margin-top:10px;">
            <label class="mono">${esc(d.subjectLbl)}</label><input class="ce-subject" maxlength="300" value="${esc(c.subject)}">
            <label class="mono">${esc(d.bodyLbl)}</label><textarea class="ce-body" rows="6" maxlength="8000">${esc(c.body)}</textarea>
            <button class="primary" type="submit">${esc(t().common.save)}</button></form>`);
          const form = card.querySelector(".comm-edit");
          form.addEventListener("submit", async (ev) => {
            ev.preventDefault();
            const note = card.querySelector(".msg");
            const btn = form.querySelector("button[type=submit]");
            btn.disabled = true;
            try {
              await api.updateComm(c.id, { subject: form.querySelector(".ce-subject").value, body: form.querySelector(".ce-body").value });
              note.textContent = t().common.saved;
              setTimeout(render, 600);
            } catch (e) {
              note.textContent = (e instanceof ApiError && e.code === "NO_PROJECT") ? d.noProjectDraft
                : (e instanceof ApiError ? e.message : t().state.error);
              btn.disabled = false;
            }
          });
          eb.disabled = true;
        });
        actions.appendChild(eb);
        const b = el(`<button class="primary">${esc(d.submit)}</button>`);
        b.addEventListener("click", async () => {
          b.disabled = true;
          const r = await load(() => api.submitComm(c.id));
          card.querySelector(".msg").textContent = r.error ? r.error : d.submitted;
          if (!r.error) setTimeout(render, 700); else b.disabled = false;
        });
        actions.appendChild(b);
      } else if (c.status === "PENDING_APPROVAL" && c.approvalStatus === "APPROVED") {
        const b = el(`<button class="primary">${esc(d.send)}</button>`);
        b.addEventListener("click", async () => {
          b.disabled = true;
          const r = await load(() => api.sendComm(c.id));
          card.querySelector(".msg").textContent = r.error ? r.error : d.sentOk;
          if (!r.error) setTimeout(render, 700); else b.disabled = false;
        });
        actions.appendChild(b);
      }
      main.appendChild(card);
    }
  }
  const notifs = nr.data?.notifications ?? [];
  main.appendChild(el(`<section class="panel"><div class="panel-head"><h2>${esc(d.notifications)}</h2><a class="more" href="#/notifications">${esc(t().common.viewAll)}</a></div>
    ${notifs.length === 0 ? `<p class="empty">${esc(t().state.empty)}</p>` : `<ul class="timeline">${notifs.slice(0, 4).map((n) => `<li><i></i><span class="grow">${esc(t().ev[n.eventType] ?? n.eventType ?? "")}</span><time>${esc(fmtDate(n.createdAt ?? n.ts))}</time></li>`).join("")}</ul>`}</section>`));
}

async function vNotifications(main) {
  const d = t().notificationsPage;
  const back = `<a class="back" href="#/inbox">${icon("inbox")}<span>${esc(t().common.back)}</span></a>`;
  main.innerHTML = `${back}<div class="pagehead"><h1>${esc(d.title)}</h1><p class="sub">${esc(t().activity.derived)}</p></div>`;
  const r = await load(() => api.notifications());
  if (r.error) { main.appendChild(el(stateBox("error", r.error))); return; }
  const rows = r.data.notifications ?? [];
  if (rows.length === 0) { main.appendChild(el(stateBox("info", d.empty))); return; }
  main.appendChild(el(`<section class="panel"><table><thead><tr><th>${esc(d.event)}</th><th>${esc(d.delivery)}</th><th>${esc(d.time)}</th></tr></thead>
    <tbody>${rows.map((n) => `<tr><td>${esc(t().ev[n.eventType] ?? n.eventType ?? "")}</td><td class="mono">${esc(n.status ?? "-")}</td><td class="small">${esc(fmtDate(n.createdAt ?? n.ts))}</td></tr>`).join("")}</tbody></table></section>`));
}

async function vFiles(main) {
  const d = t().files;
  main.innerHTML = `<div class="pagehead"><h1>${esc(d.title)}</h1><p class="sub">${esc(t().projectDetail.files)}</p></div>`;
  const pr = await load(() => api.projects());
  if (pr.error) { main.appendChild(el(stateBox("error", pr.error))); return; }
  const projects = pr.data.projects ?? [];
  const all = [];
  for (const p of projects) {
    const fr = await load(() => api.projectFiles(p.id));
    for (const f of fr.data?.files ?? []) all.push({ ...f, projectName: p.name });
  }
  if (all.length === 0) { main.appendChild(el(stateBox("info", d.empty))); return; }
  main.appendChild(el(`<section class="panel"><table><thead><tr><th>${esc(d.title)}</th><th>${esc(t().common.project)}</th><th>${esc(d.version)}</th><th>${esc(d.size)}</th><th>${esc(d.uploaded)}</th><th>${esc(d.deliver)}</th></tr></thead>
    <tbody>${all.map((f) => `<tr><td class="mono">${esc(f.name)}</td><td>${esc(f.projectName)}</td><td class="mono">v${f.version ?? 1}</td><td class="mono">${esc(fmtBytes(f.sizeBytes))}</td><td class="small">${esc(fmtDate(f.createdAt))}</td><td>${f.deliveredAt ? pill("ok", t().delivery.delivered) : pill("info", t().delivery.pending)}</td></tr>`).join("")}</tbody></table></section>`));
}

async function vActivity(main) {
  const d = t().activity;
  main.innerHTML = `<div class="pagehead"><h1>${esc(d.title)}</h1><p class="sub">${esc(d.derived)}</p></div>`;
  const [nr, vr] = await Promise.all([load(() => api.notifications()), load(() => api.auditVerify())]);
  const ok = vr.data?.ok === true;
  main.appendChild(el(`<section class="panel" style="margin-bottom:14px;"><div class="panel-head"><h2>${esc(d.integrity)}</h2>
    ${vr.error ? pill("info", d.unavailable) : ok ? pill("ok", d.verified) : pill("bad", d.failed)}</div></section>`));
  const rows = nr.data?.notifications ?? [];
  if (nr.error) { main.appendChild(el(stateBox("error", nr.error))); return; }
  if (rows.length === 0) { main.appendChild(el(stateBox("info", d.empty))); return; }
  main.appendChild(el(`<section class="panel"><ul class="timeline">${rows.map((n) => `<li><i></i><span class="grow">${esc(t().ev[n.eventType] ?? n.eventType ?? "")}</span><time>${esc(fmtDate(n.createdAt ?? n.ts))}</time></li>`).join("")}</ul></section>`));
}

async function vIntegrations(main) {
  const d = t().integrations;
  const back = `<a class="back" href="#/settings">${icon("settings")}<span>${esc(t().common.back)}</span></a>`;
  main.innerHTML = `${back}<div class="pagehead"><h1>${esc(d.title)}</h1><p class="sub">${esc(d.switches)}</p></div>`;
  const [ir, kr, vr] = await Promise.all([load(() => api.integrations()), load(() => api.killSwitches()), load(() => api.auditVerify())]);
  const rows = ir.data?.integrations ?? [];
  const switches = kr.data?.switches ?? [];
  const ok = vr.data?.ok === true;
  main.appendChild(el(`<div class="grid col2">
    <section class="panel"><div class="panel-head"><h2>${esc(d.title)}</h2><span class="hint">${rows.length}</span></div>
      ${ir.error ? stateBox("error", ir.error) : rows.length === 0 ? `<p class="empty">${esc(d.empty)}</p>` : `<table><thead><tr><th>${esc(d.kind)}</th><th>${esc(t().common.status)}</th><th>${esc(d.created)}</th></tr></thead>
        <tbody>${rows.map((i) => `<tr><td class="mono">${esc(i.kind)}</td><td>${pill(String(i.status) === "ACTIVE" ? "ok" : "info", String(i.status ?? ""))}</td><td class="small">${esc(fmtDate(i.createdAt))}</td></tr>`).join("")}</tbody></table>`}</section>
    <section class="panel"><div class="panel-head"><h2>${esc(d.switches)}</h2></div>
      ${kr.error ? stateBox("error", kr.error) : switches.length === 0 ? `<p class="empty">${esc(d.noSwitches)}</p>` : `<ul class="list">${switches.map((k) => `<li><span class="grow"><strong class="mono">${esc(k.scope)}${k.scopeKey ? ` · ${esc(k.scopeKey)}` : ""}</strong><span class="meta">${esc(k.reason ?? "")}</span></span>${k.active ? pill("bad", "ON") : pill("info", "OFF")}</li>`).join("")}</ul>`}</section>
  </div>
  <section class="panel" style="margin-top:14px;"><div class="panel-head"><h2>${esc(d.verify)}</h2>
    ${vr.error ? pill("info", t().activity.unavailable) : ok ? pill("ok", d.ok) : pill("bad", d.broken)}</div></section>`));
}

async function vProfile(main) {
  const d = t().profile;
  const back = `<a class="back" href="#/settings">${icon("settings")}<span>${esc(t().common.back)}</span></a>`;
  main.innerHTML = `${back}<div class="pagehead"><h1>${esc(d.title)}</h1><p class="sub">${esc(d.founderNote)}</p></div>
    <div class="grid col2">
      <section class="panel"><div class="panel-head"><h2>${esc(d.title)}</h2></div>
        <dl class="kv">
          <dt>${esc(d.name)}</dt><dd>Omar Adel</dd>
          <dt>${esc(d.role)}</dt><dd>${esc(me.role)}${me.isFounder ? " · Founder" : ""}</dd>
          <dt>${esc(d.tenant)}</dt><dd class="mono">${esc(me.tenantId)}</dd>
          <dt>${esc(d.actor)}</dt><dd class="mono">${esc(me.actorId)}</dd>
        </dl></section>
      <section class="panel">
        <button id="p-logout" style="margin-top:12px;">${esc(d.signout)}</button></section>
    </div>`;
  main.querySelector("#p-logout").addEventListener("click", async () => { try { await api.logout(); } catch { /* offline logout is fine */ } me = null; sessionStorage.removeItem("fl.tenant"); renderLogin(); });
}

async function vSettings(main) {
  const d = t().settings, ss = t().settingsSub;
  main.innerHTML = `<div class="pagehead"><h1>${esc(d.title)}</h1><p class="sub">${esc(ss.profile)} · ${esc(ss.security)} · ${esc(ss.integrations)}</p></div>`;
  const subnav = el(`<div class="subnav">${[
    ["profile", ss.profile], ["studio", ss.studio], ["controls", ss.controls], ["team", ss.team], ["notifications", ss.notifications], ["security", ss.security], ["integrations", ss.integrations], ["data", ss.data]
  ].map(([k, l], i) => `<button class="subnav-item ${i === 0 ? "on" : ""}" data-sec="${k}">${esc(l)}</button>`).join("")}</div>`);
  main.appendChild(subnav);
  const host = el("<div></div>");
  main.appendChild(host);
  const sections = {
    profile: `<div class="grid col2">
      <section class="panel"><div class="panel-head"><h2>${esc(ss.profile)}</h2></div>
        <dl class="kv"><dt>${esc(d.you)}</dt><dd class="mono">${esc(me.actorId)} · ${esc(me.role)}</dd></dl>
        <a class="cta small" href="#/profile" style="margin-top:12px;">${icon("settings")}<span>${esc(t().profile.title)}</span></a></section>
      <section class="panel"><div class="panel-head"><h2>${esc(d.language)}</h2></div>
        <label class="field"><span>${esc(d.language)}</span><select id="lang"><option value="ar" ${getLang() === "ar" ? "selected" : ""}>العربية</option><option value="en" ${getLang() === "en" ? "selected" : ""}>English</option><option value="hybrid" ${getLang() === "hybrid" ? "selected" : ""}>Hybrid</option></select></label>
        <button id="logout" style="margin-top:12px;">${esc(d.logout)}</button></section>
    </div>`,
    studio: `<section class="panel"><div class="panel-head"><h2>${esc(ss.studio)}</h2></div>
      <dl class="kv"><dt>${esc(t().profile.tenant)}</dt><dd class="mono">${esc(me.tenantId)}</dd><dt>${esc(t().profile.role)}</dt><dd>${esc(me.role)}</dd></dl></section>`,
    team: `<section class="panel"><div class="panel-head"><h2>${esc(ss.team)}</h2></div>
      <p class="body">${esc(t().agent.gated)}</p>
      <a class="cta small" href="#/team" style="margin-top:12px;">${icon("team")}<span>${esc(t().nav.team)}</span></a></section>`,
    notifications: `<section class="panel"><div class="panel-head"><h2>${esc(ss.notifications)}</h2></div>
      <p class="body">${esc(t().notificationsPage.empty)}</p>
      <a class="cta small" href="#/notifications" style="margin-top:12px;">${icon("inbox")}<span>${esc(t().notificationsPage.title)}</span></a></section>`,
    security: `<section class="panel"><div class="panel-head"><h2>${esc(ss.security)}</h2></div>
      <p class="body">${esc(t().activity.integrity)}</p>
      <a class="cta small" href="#/activity" style="margin-top:12px;">${icon("activity")}<span>${esc(t().nav.activity)}</span></a></section>`,
    integrations: `<section class="panel"><div class="panel-head"><h2>${esc(ss.integrations)}</h2></div>
      <a class="cta small" href="#/integrations">${icon("settings")}<span>${esc(t().integrations.title)}</span></a></section>`,
    data: `<section class="panel"><div class="panel-head"><h2>${esc(ss.data)}</h2></div>
      <p class="body">${esc(t().files.empty)}</p>
      <a class="cta small" href="#/files" style="margin-top:12px;">${icon("files")}<span>${esc(t().nav.files)}</span></a></section>`
  };
  async function showControls() {
    const c = t().controls;
    host.innerHTML = `<section class="panel"><div class="panel-head"><h2>${esc(c.title)}</h2></div>
      <p class="body">${esc(c.note)}</p><div id="ctl-body">${stateBox("info", t().state.loading)}</div></section>`;
    const body = host.querySelector("#ctl-body");
    const r = await load(() => api.controls());
    if (r.error) { body.innerHTML = stateBox("error", r.error); return; }
    const v = r.data;
    body.innerHTML = `
      <label class="field" style="margin-top:12px;"><span>${esc(c.cap)}</span><input id="ctl-cap" type="number" min="0" max="100000" inputmode="numeric" value="${v.dailyAiCalls ?? ""}" placeholder="1400"></label>
      <p class="dimtext" style="margin:6px 0 0;">${esc(c.capHint)}</p>
      <label class="field" style="margin-top:14px;"><span>${esc(c.threshold)}</span><input id="ctl-threshold" type="number" min="0" max="100000000" inputmode="numeric" value="${v.approvalThresholdMinor === null ? "" : Math.round(v.approvalThresholdMinor / 100)}" placeholder="0"></label>
      <p class="dimtext" style="margin:6px 0 0;">${esc(c.thresholdHint)}</p>
      <div class="row" style="gap:8px;margin-top:14px;"><button class="primary" id="ctl-save">${esc(c.save)}</button><span class="dimtext" id="ctl-msg" role="status"></span></div>
      ${v.version ? `<p class="dimtext mono" style="margin-top:10px;">${esc(c.version)} ${v.version} · ${fmtDate(v.updatedAt)}</p>` : ""}`;
    body.querySelector("#ctl-save").addEventListener("click", async (ev) => {
      ev.target.disabled = true;
      const msg = body.querySelector("#ctl-msg");
      try {
        await api.saveControls({
          dailyAiCalls: body.querySelector("#ctl-cap").value,
          approvalThreshold: body.querySelector("#ctl-threshold").value
        });
        msg.textContent = c.saved;
        setTimeout(() => show("controls"), 700);
      } catch (e) {
        msg.textContent = e instanceof ApiError ? e.message : t().state.error;
        ev.target.disabled = false;
      }
    });
  }
  function show(k) {
    if (k === "controls") { showControls(); return; }
    host.innerHTML = sections[k];
    if (k === "profile") {
      host.querySelector("#lang")?.addEventListener("change", async (ev) => { setLang(ev.target.value); await render(); });
      host.querySelector("#logout").addEventListener("click", async () => { try { await api.logout(); } catch { /* offline logout is fine */ } me = null; sessionStorage.removeItem("fl.tenant"); renderLogin(); });
    }
  }
  subnav.addEventListener("click", (ev) => {
    const b = ev.target.closest(".subnav-item");
    if (!b) return;
    subnav.querySelectorAll(".subnav-item").forEach((x) => x.classList.toggle("on", x === b));
    show(b.getAttribute("data-sec"));
  });
  show("profile");
}

// Route table: sidebar screens plus their detail and sub-screens.
const ROUTES = { dashboard: vDash, team: vTeam, agent: vAgentDetail, work: vWork, task: vTaskDetail, crm: vCrm, customer: vCustomerDetail, projects: vProjects, project: vProjectDetail, delivery: vDelivery, approvals: vApprovals, approval: vApprovalDetail, finance: vFinance, quote: vQuote, invoices: vInvoices, analytics: vAnalytics, inbox: vInbox, notifications: vNotifications, files: vFiles, activity: vActivity, integrations: vIntegrations, settings: vSettings, profile: vProfile };

window.addEventListener("hashchange", render);
await render();
