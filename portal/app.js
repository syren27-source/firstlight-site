// FIRSTLIGHT client portal (tree 6.3). Shows the client only what the API
// authorizes: project status, progress, milestones, delivered files and the
// messages actually sent to them. No drafts, no internals, no money amounts.
import { createApi, ApiError } from "./api.js";
import { STR, getLang, setLang, t, applyShell, LANGS } from "./i18n.js";

// ?demo=1 installs a local mock so the screens can be previewed without a
// backend. Every demo screen carries a visible DEMO banner; demo data never
// leaves the browser.
if (new URLSearchParams(location.search).get("demo") === "1") {
  const demoThread = [];
  const J = (v) => new Response(JSON.stringify(v), { status: 200, headers: { "content-type": "application/json" } });
  const projectView = {
    project: { id: "p1", name: "Website design & development", status: "ACTIVE" },
    milestones: [
      { name: "Discovery & scope", dueAt: "2026-11-10T00:00:00Z", completedAt: "2026-11-08T00:00:00Z" },
      { name: "Design direction", dueAt: "2026-11-24T00:00:00Z", completedAt: "2026-11-22T00:00:00Z" },
      { name: "Development", dueAt: "2026-12-15T00:00:00Z", completedAt: null },
      { name: "Final review & handover", dueAt: "2026-12-28T00:00:00Z", completedAt: null }
    ],
    delivered: [
      { artifact: { name: "Project brief.pdf" }, version: 1, deliveredAt: "2026-11-08T00:00:00Z", category: "Project document", url: "#" },
      { artifact: { name: "Design review.pdf" }, version: 2, deliveredAt: "2026-11-22T00:00:00Z", category: "Review document", url: "#" },
      { artifact: { name: "Handover pack.pdf" }, version: 1, deliveredAt: null, category: "Handover", url: null }
    ],
    communications: [
      { subject: "Design direction is ready", body: "Your latest project update is now available in the Files section.", sentAt: "2026-11-22T10:00:00Z", from: "STUDIO" },
      { subject: "Welcome to FIRSTLIGHT", body: "Your project workspace is set up. We will share every milestone here.", sentAt: "2026-11-05T10:00:00Z", from: "STUDIO" },
      { subject: "Portal message", body: "Thank you, I will review the update.", sentAt: "2026-11-23T09:00:00Z", channel: "PORTAL" }
    ],
    actionRequired: { text: "Review the shared design direction and provide your feedback." },
    payments: [
      { reference: "—", description: "Project payment", status: "PENDING", date: null, document: null }
    ]
  };
  window.fetch = async (input, init) => {
    const path = typeof input === "string" ? input : input.url;
    const method = (init && init.method) || "GET";
    if (path.includes("/api/me")) return J({ userId: "u-client", actorId: "u-client", tenantId: "firstlight", role: "CLIENT", actorType: "CLIENT", isFounder: false, capabilities: [] });
    if (method === "POST" && path.includes("/messages")) {
      try { demoThread.push(JSON.parse(init.body).body); } catch { /* ignore */ }
      return J({ ok: true });
    }
    if (path.includes("/api/portal/projects/p1")) return J({ ...projectView, thread: demoThread });
    if (path.includes("/api/portal/projects")) return J({ projects: [{ id: "p1", name: "Website design & development", status: "ACTIVE" }] });
    return J({});
  };
  document.body.classList.add("demo-mode");
  const banner = document.createElement("div");
  banner.style.cssText = "position:fixed;bottom:0;inset-inline:0;background:#d4a94e;color:#16130a;text-align:center;font-size:12px;padding:3px;z-index:50;";
  document.body.appendChild(banner);
  setTimeout(() => { banner.textContent = t().demo; }, 0);
}

const api = createApi(window.FL_API_BASE ?? "", () => sessionStorage.getItem("fl.tenant"));
const app = document.getElementById("app");

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (d) => d ? new Date(d).toLocaleDateString(t().dateLocale, { year: "numeric", month: "long", day: "numeric" }) : "—";
const statusAr = (s) => t().status[s] ?? s;
// Every status gets the same treatment: icon + word + colour (never colour alone).
const STATUS_META = {
  ACTIVE: { cls: "active", d: '<circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="1.9" opacity=".55"/>' },
  IN_PROGRESS: { cls: "active", d: '<circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="1.9" opacity=".55"/>' },
  COMPLETED: { cls: "done", d: '<path d="M4.5 12.5l4.6 4.6L19.5 6.8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' },
  DELIVERED: { cls: "done", d: '<path d="M4.5 12.5l4.6 4.6L19.5 6.8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' },
  PAID: { cls: "done", d: '<path d="M4.5 12.5l4.6 4.6L19.5 6.8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' },
  ON_HOLD: { cls: "hold", d: '<path d="M9.4 7.6v8.8M14.6 7.6v8.8" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>' },
  PENDING: { cls: "hold", d: '<path d="M12 7.2V12l3.2 2.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' },
  REVIEW: { cls: "hold", d: '<path d="M12 7.2V12l3.2 2.2" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' },
  DRAFT: { cls: "draft", d: '<path d="M12 8.4v7.2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="6.2" r="1.15" fill="currentColor" stroke="none"/>' },
  CANCELLED: { cls: "off", d: '<path d="M7 7l10 10M17 7L7 17" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/>' }
};
function statusPill(s) {
  const meta = STATUS_META[s] ?? { cls: "draft", d: '<circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/>' };
  return `<span class="status ${meta.cls}"><svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">${meta.d}</svg>${esc(statusAr(s))}</span>`;
}

const SPARK = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 1.4c.75 5.1 3.5 7.85 8.6 8.6-5.1.75-7.85 3.5-8.6 8.6-.75-5.1-3.5-7.85-8.6-8.6 5.1-.75 7.85-3.5 8.6-8.6z" fill="currentColor"/></svg>';
const ICONS = {
  overview: '<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>',
  project: '<path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h4l2 2.4h7A1.5 1.5 0 0 1 20 9.9v7.6a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/>',
  files: '<path d="M7 3.8h6.4L18 8.4v11a.8.8 0 0 1-.8.8H7a.8.8 0 0 1-.8-.8V4.6a.8.8 0 0 1 .8-.8z"/><path d="M13.2 3.8v4.8H18"/>',
  messages: '<path d="M4.5 6.5A2.5 2.5 0 0 1 7 4h10a2.5 2.5 0 0 1 2.5 2.5v6A2.5 2.5 0 0 1 17 15H9.8L5.4 19v-4.1A2.5 2.5 0 0 1 4.5 12.5z"/>',
  payments: '<rect x="3.6" y="6" width="16.8" height="12" rx="2"/><path d="M3.6 9.8h16.8M7 14.6h4"/>',
  handover: '<path d="M4 9.2 12 4.8l8 4.4v8.6a1.2 1.2 0 0 1-1.2 1.2H5.2A1.2 1.2 0 0 1 4 17.8z"/><path d="M9.4 12.4l2.1 2.1 3.4-3.7"/>'
};
function navIcon(name) {
  return `<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
}

const NAV = ["overview", "project", "files", "messages", "payments", "handover"];

function langPick() {
  return `<span class="langpick">${LANGS.map((l) =>
    `<a href="#" data-lang="${l}" ${getLang() === l ? 'aria-current="true"' : 'aria-current="false"'}>${l === "ar" ? "AR" : "EN"}</a>`).join("")}</span>`;
}
document.addEventListener("click", (ev) => {
  const a = ev.target.closest ? ev.target.closest("[data-lang]") : null;
  if (a) { ev.preventDefault(); setLang(a.getAttribute("data-lang")); route(); }
});

let me = null;

function shell(inner, active) {
  applyShell();
  app.innerHTML = `
    <div class="layout">
      <div class="nav-scrim" id="nav-scrim"></div>
      <aside class="side" id="sidenav">
        <div class="sidecard">
          <p class="brand">${SPARK}<span class="brandtext">FIRSTLIGHT<span class="brandsub">${esc(t().portal)}</span></span></p>
          <nav class="sidenav" aria-label="${esc(t().portal)}">
            ${NAV.map((n) => `<a href="#/${n === "overview" ? "" : n}" class="${active === n ? "on" : ""}">${navIcon(n === "project" ? "project" : n)}<span>${esc(t().nav[n])}</span></a>`).join("")}
          </nav>
          <div class="spacenote"><strong>${esc(t().clientSpace)}</strong><span>${esc(t().privateByDesign)}</span></div>
        </div>
      </aside>
      <div class="maincol">
        <header class="topline">
          <button type="button" class="menu-btn" id="menu-btn" aria-label="${getLang() === "ar" ? "\u0627\u0641\u062a\u062d \u0627\u0644\u0642\u0627\u0626\u0645\u0629" : "Open menu"}" aria-controls="sidenav" aria-expanded="false"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
          <span>${langPick()}</span>
          <span class="securepill">${esc(t().secure)}</span>
          <button id="logout" type="button" class="ghostbtn">${esc(t().logout)}</button>
        </header>
        <main class="wrap">${inner}</main>
        <footer class="foot">FIRSTLIGHT · ${esc(t().portal).toUpperCase()}</footer>
      </div>
    </div>`;
  const layout = document.querySelector(".layout"), btn = document.getElementById("menu-btn"), side = document.getElementById("sidenav"), scrim = document.getElementById("nav-scrim");
  if (layout && btn && side) {
    const set = (open) => {
      layout.classList.toggle("nav-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("nav-locked", open);
      if (open) side.querySelector("a")?.focus(); else if (document.activeElement && side.contains(document.activeElement)) btn.focus();
    };
    btn.addEventListener("click", () => set(!layout.classList.contains("nav-open")));
    scrim?.addEventListener("click", () => set(false));
    side.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && layout.classList.contains("nav-open")) set(false); });
  }
  const lo = document.getElementById("logout");
  if (lo) lo.addEventListener("click", async () => {
    try { await api.logout(); } catch { /* offline logout is fine */ }
    sessionStorage.removeItem("fl.tenant");
    renderLogin();
  });
}

function pageHead(title, sub) {
  return `<h1 class="page">${esc(title)}</h1><p class="pagesub">${esc(sub)}</p>`;
}

// ---- data helpers ------------------------------------------------------

async function loadProjects() {
  const data = await api.portalProjects();
  const projects = data.projects ?? [];
  const active = projects.find((p) => p.status === "ACTIVE") ?? projects[0] ?? null;
  return { projects, active };
}

async function loadView(projectId) {
  return api.portalProject(projectId);
}

function derive(view) {
  const ms = view?.milestones ?? [];
  const done = ms.filter((m) => m.completedAt).length;
  const progress = ms.length ? Math.round((done / ms.length) * 100) : 0;
  const next = ms.find((m) => !m.completedAt) ?? null;
  const comms = [...(view?.communications ?? [])].sort((a, b) => new Date(b.sentAt) - new Date(a.sentAt));
  return {
    progress,
    stage: next ? next.name : (ms.length ? t().complete : "—"),
    expected: next?.dueAt ? fmt(next.dueAt) : t().toBeConfirmed,
    latest: comms[0] ?? null,
    comms
  };
}

function errPage(e, retry) {
  if (e instanceof ApiError && e.status === 401) return renderLogin();
  shell(`<p class="err" role="alert">${esc(t().offline)}</p>`, retry);
}

// ---- screens -----------------------------------------------------------

async function renderOverview() {
  let projects, active, view;
  try {
    ({ projects, active } = await loadProjects());
    view = active ? await loadView(active.id) : null;
  } catch (e) { return errPage(e, "overview"); }
  const d = derive(view);
  const action = view?.actionRequired ?? null;
  shell(`
    ${pageHead(t().nav.overview, t().overviewSub)}
    ${!active ? `<div class="panel"><p class="muted">${esc(t().noProjects)}</p></div>` : `
    <div class="stat3">
      <div class="panel stat"><p class="statlabel">${esc(t().statStatus)}</p><p class="statval">${statusPill(active.status)}</p></div>
      <div class="panel stat"><p class="statlabel">${esc(t().statProgress)}</p><p class="statval num">${d.progress}%</p></div>
      <div class="panel stat"><p class="statlabel">${esc(t().statDelivery)}</p><p class="statval">${esc(d.expected)}</p></div>
    </div>
    <div class="grid2">
      <div class="panel tall">
        <h2 class="panelhead">${esc(t().latestUpdate)}</h2>
        <p class="panelsub">${esc(t().latestUpdateSub)}</p>
        ${d.latest ? `<p class="update-subject">${esc(d.latest.subject)}</p><p class="muted">${esc(d.latest.body)}</p><p class="muted small">${fmt(d.latest.sentAt)}</p>` : `<p class="muted">${esc(t().noUpdate)}</p>`}
      </div>
      <div class="sidecol">
        <div class="panel">
          <h2 class="panelhead">${esc(t().actionRequired)}</h2>
          ${action ? `<p class="actiontext">${esc(action.text)}</p><p class="panelsub">${esc(t().actionSub)}</p><a class="cta smallcta" href="#/action">${esc(t().viewAction)}</a>` : `<p class="muted">${esc(t().noAction)}</p>`}
        </div>
        <div class="panel">
          <h2 class="panelhead">${esc(t().needHelp)}</h2>
          <p class="muted">${esc(t().needHelpSub)}</p>
          <a class="cta smallcta" href="#/messages">${esc(t().openMessages)}</a>
        </div>
      </div>
    </div>`}`, "overview");
}

async function renderProject() {
  let active, view;
  try {
    ({ active } = await loadProjects());
    view = active ? await loadView(active.id) : null;
  } catch (e) { return errPage(e, "project"); }
  const d = derive(view);
  const ms = view?.milestones ?? [];
  shell(`
    ${pageHead(t().nav.project, t().projectSub)}
    ${!active ? `<div class="panel"><p class="muted">${esc(t().noProjects)}</p></div>` : `
    <div class="grid2">
      <div class="panel tall">
        <h2 class="panelhead">${esc(t().myProjectCard)}</h2>
        <p class="panelsub">${esc(t().myProjectCardSub)}</p>
        <dl class="kv">
          <div><dt>${esc(t().projLabel)}</dt><dd>${esc(active.name)}</dd></div>
          <div><dt>${esc(t().stageLabel)}</dt><dd>${esc(d.stage)}</dd></div>
          <div><dt>${esc(t().progressLabel)}</dt><dd class="num">${d.progress}%</dd></div>
          <div><dt>${esc(t().deliveryLabel)}</dt><dd>${esc(d.expected)}</dd></div>
        </dl>
      </div>
      <div class="panel tall">
        <h2 class="panelhead">${esc(t().milestones)}</h2>
        ${ms.length === 0 ? `<p class="muted">${esc(t().noMilestones)}</p>` : `<ul class="mslist">${ms.map((m) => `
          <li class="${m.completedAt ? "done" : ""}">
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${m.completedAt ? '<circle cx="12" cy="12" r="9" opacity=".4"/><path d="M8 12.4l2.6 2.6L16 9.4"/>' : '<circle cx="12" cy="12" r="9"/>'}</svg>
            <span>${esc(m.name)}</span>
            <span class="muted small">${m.completedAt ? fmt(m.completedAt) : (m.dueAt ? fmt(m.dueAt) : "")}</span>
          </li>`).join("")}</ul>`}
      </div>
    </div>`}`, "project");
}

async function renderFiles() {
  let active, view;
  try {
    ({ active } = await loadProjects());
    view = active ? await loadView(active.id) : null;
  } catch (e) { return errPage(e, "files"); }
  const files = view?.delivered ?? [];
  shell(`
    ${pageHead(t().nav.files, t().filesSub)}
    <div class="panel tall">
      <h2 class="panelhead">${esc(t().filesCard)}</h2>
      <p class="panelsub">${esc(t().filesCardSub)}</p>
      ${files.length === 0 ? `<p class="muted">${esc(t().noFiles)}</p>` : `
      <div class="tablewrap"><table class="table">
        <thead><tr><th>${esc(t().thFile)}</th><th>${esc(t().thCategory)}</th><th>${esc(t().thUpdated)}</th><th>${esc(t().thAction)}</th></tr></thead>
        <tbody>${files.map((f) => `
          <tr>
            <td class="strong">${esc(f.artifact?.name ?? "")}</td>
            <td>${esc(f.category ?? t().docCategory)}</td>
            <td>${f.deliveredAt ? fmt(f.deliveredAt) : esc(t().pendingWord)}</td>
            <td>${f.url ? `<a class="linkbtn" href="${esc(f.url)}">${esc(t().download)}</a>` : "—"}</td>
          </tr>`).join("")}</tbody>
      </table></div>`}
    </div>`, "files");
}

async function renderMessages() {
  let active, view;
  try {
    ({ active } = await loadProjects());
    view = active ? await loadView(active.id) : null;
  } catch (e) { return errPage(e, "messages"); }
  const d = derive(view);
  const thread = view?.thread ?? [];
  shell(`
    ${pageHead(t().nav.messages, t().messagesSub)}
    <div class="panel tall">
      <h2 class="panelhead">${esc(t().messagesCard)}</h2>
      <p class="panelsub">${esc(t().messagesCardSub)}</p>
      <div class="thread">
        ${d.comms.length === 0 && thread.length === 0 ? `<p class="muted">${esc(t().noMessages)}</p>` : ""}
        ${d.comms.map((c) => c.channel === "PORTAL"
          ? `<div class="bubble me"><p>${esc(c.body)}</p><p class="muted small">${fmt(c.sentAt)}</p></div>`
          : `<div class="bubble them"><p class="bubble-subject">${esc(c.subject)}</p><p>${esc(c.body)}</p><p class="muted small">${fmt(c.sentAt)}</p></div>`).join("")}
        ${thread.map((m) => `<div class="bubble me"><p>${esc(m)}</p></div>`).join("")}
      </div>
      <form id="composer" class="composer">
        <textarea id="msgbody" rows="3" placeholder="${esc(t().writeMsg)}" aria-label="${esc(t().writeMsg)}"></textarea>
        <p id="sendnote" class="err small" role="alert" hidden></p>
        <div class="composer-actions"><button class="cta smallcta" type="submit">${esc(t().sendMsg)}</button></div>
      </form>
    </div>`, "messages");
  const form = document.getElementById("composer");
  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const ta = document.getElementById("msgbody");
    const body = ta.value.trim();
    if (!body) return;
    const note = document.getElementById("sendnote");
    note.hidden = true;
    try {
      await api.portalMessage(active.id, body);
      renderMessages();
    } catch {
      note.textContent = t().sendFail;
      note.hidden = false;
    }
  });
}

async function renderPayments() {
  let active, view;
  try {
    ({ active } = await loadProjects());
    view = active ? await loadView(active.id) : null;
  } catch (e) { return errPage(e, "payments"); }
  // Status only, never amounts (finance stays founder-reserved).
  const payments = view?.payments ?? [];
  shell(`
    ${pageHead(t().nav.payments, t().paymentsSub)}
    <div class="panel tall">
      <h2 class="panelhead">${esc(t().paymentsCard)}</h2>
      <p class="panelsub">${esc(t().paymentsCardSub)}</p>
      <div class="tablewrap"><table class="table">
        <thead><tr><th>${esc(t().thRef)}</th><th>${esc(t().thDesc)}</th><th>${esc(t().thStatus)}</th><th>${esc(t().thDate)}</th><th>${esc(t().thDoc)}</th></tr></thead>
        <tbody>${payments.length === 0 ? `
          <tr class="emptyrow"><td>—</td><td>${esc(t().noPayments)}</td><td>—</td><td>—</td><td>—</td></tr>` : payments.map((p) => `
          <tr>
            <td>${esc(p.reference ?? "—")}</td>
            <td class="strong">${esc(p.description ?? "")}</td>
            <td>${statusPill(p.status ?? "PENDING")}</td>
            <td>${p.date ? fmt(p.date) : "—"}</td>
            <td>${p.document ? `<a class="linkbtn" href="${esc(p.document)}">${esc(t().download)}</a>` : "—"}</td>
          </tr>`).join("")}</tbody>
      </table></div>
      <p class="muted small note">${esc(t().paymentsNote)}</p>
    </div>`, "payments");
}

async function renderHandover() {
  let active, view;
  try {
    ({ active } = await loadProjects());
    view = active ? await loadView(active.id) : null;
  } catch (e) { return errPage(e, "handover"); }
  const files = (view?.delivered ?? []).filter((f) => f.deliveredAt);
  const completed = active?.status === "COMPLETED";
  shell(`
    ${pageHead(t().nav.handover, t().handoverSub)}
    <div class="panel tall">
      <h2 class="panelhead">${esc(t().handoverCard)}</h2>
      <p class="panelsub">${esc(t().handoverCardSub)}</p>
      ${!active || !completed ? `<p class="muted">${esc(t().handoverEmpty)}</p>` : `
      <dl class="kv">
        <div><dt>${esc(t().projLabel)}</dt><dd>${esc(active.name)}</dd></div>
        <div><dt>${esc(t().deliverableLbl)}</dt><dd>${files.length ? esc(files.map((f) => f.artifact?.name ?? "").filter(Boolean).join("، ")) : "—"}</dd></div>
        <div><dt>${esc(t().contactLbl)}</dt><dd>FIRSTLIGHT</dd></div>
        <div><dt>${esc(t().warrantyLbl)}</dt><dd>${esc(t().warrantyVal)}</dd></div>
      </dl>
      <button class="ghostbtn" type="button" disabled>${esc(t().viewPdf)}</button>`}
    </div>`, "handover");
}

async function renderAction() {
  let active, view;
  try {
    ({ active } = await loadProjects());
    view = active ? await loadView(active.id) : null;
  } catch (e) { return errPage(e, "action"); }
  const action = view?.actionRequired ?? null;
  shell(`
    ${pageHead(t().actionTitle, t().actionPageSub)}
    <div class="panel tall">
      <h2 class="panelhead">${esc(t().actionRequired)}</h2>
      <p class="panelsub">${esc(t().actionSub)}</p>
      ${action ? `
      <p><span class="status hold"><svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 7.2V12l3.2 2.2"/></svg>${esc(t().waitingPill)}</span></p>
      <p class="actiontext">${esc(action.text)}</p>
      <p class="muted small">${esc(t().requestedBy)}</p>
      <div class="btnrow">
        <a class="cta smallcta" href="#/files">${esc(t().openFiles)}</a>
        <a class="ghostbtn" href="#/messages">${esc(t().messageTeam)}</a>
      </div>` : `<p class="muted">${esc(t().noAction)}</p>`}
    </div>`, null);
}

function renderLogin(message) {
  applyShell();
  app.innerHTML = `
    <div class="center"><form class="loginbox" id="login">
      <p class="brand" style="font-size:1.5rem;">${SPARK}<span>FIRSTLIGHT</span></p>
      <h1>${esc(t().portal)}</h1>
      <p style="text-align:center;">${langPick()}</p>
      ${message ? `<p class="err" role="alert">${esc(message)}</p>` : ""}
      <label>${esc(t().email)}<input name="email" type="email" required autocomplete="email" dir="ltr"></label>
      <label>${esc(t().password)}<input name="password" type="password" required autocomplete="current-password" dir="ltr"></label>
      <button class="cta" type="submit">${esc(t().signin)}</button>
    </form></div>`;
  document.getElementById("login").addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const fd = new FormData(ev.target);
    try {
      await api.login(fd.get("email"), fd.get("password"));
      me = await api.me();
      sessionStorage.setItem("fl.tenant", me.tenantId);
      route();
    } catch (e) {
      renderLogin(e instanceof ApiError && e.status === 401 ? t().badLogin : t().problem);
    }
  });
}

const ROUTES = {
  "": renderOverview,
  "project": renderProject,
  "files": renderFiles,
  "messages": renderMessages,
  "payments": renderPayments,
  "handover": renderHandover,
  "action": renderAction
};

async function route() {
  try {
    me = await api.me();
    sessionStorage.setItem("fl.tenant", me.tenantId);
  } catch {
    return renderLogin();
  }
  const name = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean)[0] ?? "";
  const fn = ROUTES[name] ?? renderOverview;
  return fn();
}

window.addEventListener("hashchange", route);
route();
