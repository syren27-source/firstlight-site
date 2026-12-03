// FIRSTLIGHT founder app strings. Arabic is the primary language; English
// technical terms stay untranslated in hybrid mode, matching the founder's
// document preference.
export const STR = {
  ar: {
    appName: "FIRSTLIGHT", dir: "rtl",
    nav: { dashboard: "لوحة التحكم", team: "فريق الذكاء", work: "مركز العمل", crm: "العملاء المحتملون", projects: "المشاريع", approvals: "الموافقات", finance: "المالية", analytics: "التقارير", settings: "الإعدادات", inbox: "الرسائل" },
    login: { title: "تسجيل الدخول", email: "الإيميل", password: "الباسورد", submit: "دخول", failed: "الدخول فشل. اتأكد من الإيميل والباسورد.", loading: "بيسجل دخول..." },
    state: { loading: "بيحمّل...", empty: "مفيش حاجة هنا لسه.", offline: "مفيش اتصال بالسيرفر دلوقتي. هنحاول تاني لما ترجع الشبكة.", error: "حصل خطأ في تحميل البيانات.", retry: "حاول تاني" },
    dash: { title: "لوحة التحكم", projects: "مشاريع", pendingApprovals: "موافقات مستنياك", notifications: "تنبيهات", role: "الدور", tenant: "الاستوديو",
      welcome: "أهلاً بيك تاني", sub: "نظرة سريعة على الاستوديو", activeProjects: "مشاريع شغالة", inReview: "مهام في المراجعة", pending: "موافقات مستنياك", agentsWorking: "وكلاء شغالين",
      perfTitle: "معدل التسليم", perfEmpty: "مفيش بيانات كفاية لسه. الرسم بيتغذى من سجلات التنفيذ الحقيقية.",
      sourcesTitle: "مصادر العملاء المحتملين", sourcesEmpty: "مفيش عملاء محتملين متسجلين لسه.",
      recentProjects: "أحدث المشاريع", recentActivity: "أحدث النشاط", quickActions: "إجراءات سريعة",
      qaNewProject: "مشروع جديد", qaInbox: "الرسائل", qaApprovals: "الموافقات", qaReports: "التقارير",
      viewAll: "الكل", noActivity: "مفيش نشاط متسجل لسه.", progress: "التقدم", activity7: "النشاط آخر ٧ أيام" },
    pstatus: { ACTIVE: "شغال", IN_PROGRESS: "شغال", COMPLETED: "مكتمل", DELIVERED: "اتسلم", ON_HOLD: "متوقف مؤقتًا", DRAFT: "مسودة", CANCELLED: "متلغي" },
    chan: { WHATSAPP: "WhatsApp", INSTAGRAM: "Instagram", WEBSITE: "Website", REFERRAL: "Referral", EMAIL: "Email", PHONE: "Phone", OTHER: "Other" },
    ev: { "approval.requested": "طلب موافقة جديد", "approval.decided": "اتسجل قرار موافقة", "job.succeeded": "مهمة تنفيذ خلصت", "job.failed": "مهمة تنفيذ فشلت", "task.completed": "مهمة اكتملت" },
    team: { title: "فريق الذكاء الاصطناعي", empty: "مفيش وكلاء مسجلين لسه", name: "الوكيل", key: "المفتاح", version: "النسخة", status: "الحالة", perms: "الصلاحيات", projects: "مشاريع نشطة", registerTitle: "تسجيل وكلاء الاستوديو", registerNote: "التسجيل بينشئ الوكيل كمسودة؛ مبيشتغلش غير بعد ما تعتمده من شاشته. كل حاجة متسجلة في سجل التدقيق.", registerBtn: "سجّل الوكلاء", registered: "اتسجلوا كمسودات، اعتمدهم واحد واحد." },
    work: { title: "مركز العمل", pickProject: "اختار مشروع عشان تشوف مهامه", taskTitle: "المهمة", taskStatus: "الحالة", addTask: "أضف مهمة", taskName: "عنوان المهمة", taskDesc: "الوصف", taskPrio: "الأولوية (0-100)", taskDue: "تاريخ الاستحقاق", jobsTitle: "طابور التنفيذ الحقيقي", jobKind: "النوع", jobStatus: "الحالة", jobAttempt: "المحاولة", jobWorker: "الجهاز", lastProgress: "آخر تقدم", noJobs: "مفيش مهام تنفيذ للمشروع ده لسه", noProgress: "لسه مفيش تقدم متسجل" },
    crm: { title: "العملاء المحتملون", leadsK: "عملاء محتملون", convK: "اتحولوا لعملاء", name: "الاسم", status: "الحالة", channel: "القناة", convert: "تحويل لعميل", converted: "اتحول لعميل", addLead: "أضف ليد", addClient: "أضف عميل", leadName: "اسم الليد", clientName: "اسم العميل", phone: "التليفون", email: "الإيميل", source: "المصدر" },
    projects: { title: "المشاريع", status: "الحالة", client: "العميل", service: "الخدمة", addProject: "أضف مشروع", projName: "اسم المشروع", infra: "الاستضافة", needClient: "لازم عميل واحد على الأقل قبل إضافة مشروع." },
    approvals: { title: "الموافقات", approve: "موافق", reject: "ارفض", reason: "السبب (اختياري)", scope: "النطاق", decided: "اتسجل قرارك", empty: "مفيش طلبات مستنياك. أي حاجة محتاجة قرارك هتظهر هنا." },
    finance: { title: "المالية", pending: "الجزء المالي مقفول بقرار منك (D-018). مراجعتك لبوابة التصميم المالي هي اللي هتفتحه، ومفيش أي أرقام أو أسعار بتتحرك من غيرك." },
    analytics: { title: "التقارير والتحليلات", today: "استهلاك النهارده", byKind: "نوع الاستخدام", byProvider: "المزوّد", units: "وحدات", cap: "السقف", totalUnits: "إجمالي الوحدات", totalEvents: "عدد الأحداث", empty: "لسه مفيش أي استهلاك متسجل. أول ما الوكلاء يشتغلوا، الأرقام الحقيقية هتظهر هنا.", emptyToday: "مفيش استهلاك النهارده" },
    settings: { title: "الإعدادات", language: "اللغة", you: "انت", logout: "تسجيل خروج" },
    inbox: { title: "الرسائل", empty: "مفيش رسائل لسه.", drafts: "مسودات من فريق الذكاء", notifications: "التنبيهات", submit: "قدّم للموافقة", send: "أرسل", waiting: "مستنية موافقتك", approved: "اتوافق عليها — جاهزة للإرسال", sent: "اتبعتت", submitted: "اتقدمت للموافقة.", sentOk: "اتبعتت.", project: "المشروع", channel: "القناة", viewBody: "النص", subjectLbl: "الموضوع", bodyLbl: "نص الرسالة", noProjectDraft: "المسودة دي مش مربوطة بمشروع، فمش بتتعدل من هنا. اربطها بمشروع الأول." }
  },
  en: {
    appName: "FIRSTLIGHT", dir: "ltr",
    nav: { dashboard: "Dashboard", team: "AI Team", work: "Work Center", crm: "CRM", projects: "Projects", approvals: "Approvals", finance: "Finance", analytics: "Analytics & Reports", settings: "Settings", inbox: "Inbox" },
    login: { title: "Sign in", email: "Email", password: "Password", submit: "Sign in", failed: "Sign-in failed. Check your email and password.", loading: "Signing in..." },
    state: { loading: "Loading...", empty: "Nothing here yet.", offline: "Cannot reach the server right now. Retrying when the network is back.", error: "Something went wrong loading this.", retry: "Retry" },
    dash: { title: "Dashboard", projects: "Projects", pendingApprovals: "Approvals waiting on you", notifications: "Notifications", role: "Role", tenant: "Studio",
      welcome: "Welcome back", sub: "Studio overview", activeProjects: "Active projects", inReview: "Tasks in review", pending: "Approvals pending", agentsWorking: "Agents working",
      perfTitle: "Delivery throughput", perfEmpty: "Not enough data yet. This chart fills in from real job records.",
      sourcesTitle: "Lead sources", sourcesEmpty: "No leads recorded yet.",
      recentProjects: "Recent projects", recentActivity: "Recent activity", quickActions: "Quick actions",
      qaNewProject: "Create a project", qaInbox: "View inbox", qaApprovals: "Check approvals", qaReports: "View reports",
      viewAll: "View all", noActivity: "No activity recorded yet.", progress: "Progress", activity7: "Activity, last 7 days" },
    pstatus: { ACTIVE: "Active", IN_PROGRESS: "In progress", COMPLETED: "Completed", DELIVERED: "Delivered", ON_HOLD: "On hold", DRAFT: "Draft", CANCELLED: "Cancelled" },
    chan: { WHATSAPP: "WhatsApp", INSTAGRAM: "Instagram", WEBSITE: "Website", REFERRAL: "Referral", EMAIL: "Email", PHONE: "Phone", OTHER: "Other" },
    ev: { "approval.requested": "New approval request", "approval.decided": "Approval decided", "job.succeeded": "Execution job finished", "job.failed": "Execution job failed", "task.completed": "Task completed" },
    team: { title: "AI Team", empty: "No agents registered yet", name: "Agent", key: "Key", version: "Version", status: "Status", perms: "Permissions", projects: "Active projects", registerTitle: "Register the studio agents", registerNote: "Registering creates each agent as a draft; it only works after you approve it from its screen. Everything is recorded in the audit log.", registerBtn: "Register agents", registered: "Registered as drafts, approve them one by one." },
    work: { title: "Work Center", pickProject: "Pick a project to see its tasks", taskTitle: "Task", taskStatus: "Status", addTask: "Add task", taskName: "Task title", taskDesc: "Description", taskPrio: "Priority (0-100)", taskDue: "Due date", jobsTitle: "Real execution queue", jobKind: "Kind", jobStatus: "Status", jobAttempt: "Attempt", jobWorker: "Worker", lastProgress: "Latest progress", noJobs: "No execution jobs for this project yet", noProgress: "No progress recorded yet" },
    crm: { title: "CRM", leadsK: "Leads", convK: "Converted", name: "Name", status: "Status", channel: "Channel", convert: "Convert to client", converted: "Converted", addLead: "Add lead", addClient: "Add client", leadName: "Lead name", clientName: "Client name", phone: "Phone", email: "Email", source: "Source" },
    projects: { title: "Projects", status: "Status", client: "Client", service: "Service", addProject: "Add project", projName: "Project name", infra: "Hosting", needClient: "Add at least one client before adding a project." },
    approvals: { title: "Approvals", approve: "Approve", reject: "Reject", reason: "Reason (optional)", scope: "Scope", decided: "Decision recorded", empty: "Nothing waiting on you. Anything that needs your call shows up here." },
    finance: { title: "Finance", pending: "Finance is locked by your own decision (D-018). Your review of the finance design gate is what opens it, and no numbers or prices move without you." },
    analytics: { title: "Analytics & Reports", today: "Today's usage", byKind: "Usage kind", byProvider: "Provider", units: "Units", cap: "Cap", totalUnits: "Total units", totalEvents: "Events", empty: "No usage recorded yet. Once agents run, real numbers show up here.", emptyToday: "No usage today" },
    settings: { title: "Settings", language: "Language", you: "You", logout: "Sign out" },
    inbox: { title: "Inbox", empty: "No messages yet.", drafts: "Agent drafts", notifications: "Notifications", submit: "Submit for approval", send: "Send", waiting: "Waiting for your approval", approved: "Approved - ready to send", sent: "Sent", submitted: "Submitted for approval.", sentOk: "Sent.", project: "Project", channel: "Channel", viewBody: "Message text", subjectLbl: "Subject", bodyLbl: "Message text", noProjectDraft: "This draft is not linked to a project, so it cannot be edited here. Link it to a project first." }
  }
};
// Hybrid: English-dominant with a few Arabic phrases, per the founder's own
// description. Built from the English table so new screens need one translation.
STR.hybrid = Object.assign({}, STR.en, {
  nav: Object.assign({}, STR.en.nav, { approvals: "Approvals (موافقات)" }),
  dash: Object.assign({}, STR.en.dash, { quickActions: "Quick actions", perfEmpty: "مفيش بيانات كفاية لسه. الرسم بيتغذى من سجلات التنفيذ الحقيقية." }),
  state: Object.assign({}, STR.en.state, { empty: "مفيش حاجة هنا لسه." })
});

const LANGS = ["ar", "en", "hybrid"];
// Persisted: the founder's language choice survives reloads and app restarts.
// ?lang=en|ar|hybrid wins (deep links, screenshots), then the saved choice.
let lang = (() => {
  try {
    const q = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(q)) { localStorage.setItem("fl.lang", q); return q; }
  } catch { /* no URL */ }
  try { const l = localStorage.getItem("fl.lang"); return LANGS.includes(l) ? l : "ar"; } catch { return "ar"; }
})();
export function getLang() { return lang; }
export function setLang(l) { lang = LANGS.includes(l) ? l : "ar"; try { localStorage.setItem("fl.lang", lang); } catch { /* private mode */ } }
export function t() { return STR[lang]; }

// ---- screens added in the visual rebuild: detail views, files, activity,
// integrations, finance gate screens, founder profile. Kept in one block so a
// new screen needs exactly one place to add its copy.
const EXTRA = {
  ar: {
    nav: { dashboard: "لوحة التحكم", team: "فريق الذكاء", work: "مركز العمل", crm: "العملاء المحتملون", projects: "المشاريع", approvals: "الموافقات", finance: "المالية", analytics: "التقارير", settings: "الإعدادات", inbox: "الرسائل", files: "الملفات", activity: "سجل النشاط" },
    common: { back: "رجوع", status: "الحالة", actions: "إجراءات", project: "المشروع", client: "العميل", service: "الخدمة", channel: "القناة", created: "اتعمل", updated: "آخر تحديث", none: "مفيش", open: "افتح", viewAll: "الكل", of: "من", save: "حفظ", saved: "اتحفظ.", edit: "تعديل" },
    infra: { CLIENT_OWNED: "استضافة العميل", STUDIO_ARRANGED_CLIENT_PAID: "الاستوديو يرتب والعميل يدفع", STUDIO_MANAGED_CONTRACTED: "الاستوديو يدير" },
    leadStatus: { NEW: "جديد", REVIEWING: "تحت المراجعة", CONTACTED: "تم التواصل", QUALIFIED: "مؤهل", DISQUALIFIED: "مستبعد", CONVERTED: "اتحول" },
    agent: { title: "تفاصيل الوكيل", permissions: "الصلاحيات", activations: "التشغيل", model: "الموديل", version: "النسخة", noPerms: "مفيش صلاحيات مسجلة للوكيل ده.", noActs: "الوكيل مش شغال على أي مشروع دلوقتي.", gated: "تفعيل أو إيقاف وكيل قرار مؤسس وبيتسجل في سجل التدقيق، فالتغيير من هنا محتاج موافقة موثقة.", back: "رجوع للفريق", controls: "التحكم", pause: "إيقاف مؤقت", resume: "تشغيل", stateRunning: "شغال", statePaused: "متوقف", stateDraft: "مسودة", approve: "اعتماد الوكيل", instructProject: "المشروع", instructPrompt: "الأمر", instructPh: "اكتب الأمر اللي عايز الوكيل ينفذه...", run: "نفّذ", runStarted: "الأمر اتسجل وبدأ التنفيذ.", aiOff: "التنفيذ بالذكاء الاصطناعي مقفول لحد ما مفتاح المزود يتضاف، لكن التحكم والسجل شغالين.", chat: "شات الوكيل", chatPh: "اكتب رسالة للوكيل...", chatSend: "ابعت", chatThinking: "الوكيل بيفكر...", chatEmpty: "لسه مفيش رسائل. اكتب أول رسالة والوكيل هيرد هنا.", chatOn: "متصل", chatOff: "الذكاء الاصطناعي مقفول", chatNeedsApproval: "الوكيل محتاج اعتماد الأول", chatPrivacy: "الرسائل بتروح لموديل Gemini المجاني، فمتكتبش بيانات عملاء هنا.", quotaStop: "وصلت لحد الاستدعاءات اللي انت محدده لليوم. الشغل واقف لحد ما اليوم يخلص، ومفيش بديل مدفوع.", runSection: "تشغيل على مشروع (اختياري)", activity: "سجل نشاط الوكيل", noActivity: "مفيش نشاط مسجل للوكيل ده لسه.", runs: "التشغيلات", events: "الأحداث", tenantWide: "كل الاستوديو", noProjectOpt: "مفيش مشاريع لسه", noProjectHint: "الوكيل بيشتغل على مشروع. اعمل عميل ومشروع الأول، وبعدين ارجع هنا.", noProjectLink: "افتح المشاريع", feedOff: "سجل النشاط مش متاح دلوقتي، جرّب تحديث الصفحة." },
    task: { title: "تفاصيل المهمة", status: "الحالة", history: "سجل التغيير", noHistory: "الـ API الحالي بيرجّع المهمة وحالتها بس، مفيش سجل تغييرات للمهمة.", back: "رجوع لمركز العمل", assignees: "المسؤولين", noAssignees: "مفيش حد متعين على المهمة دي.", assign: "تعيين", unassign: "إلغاء التعيين", agentKind: "وكيل", humanKind: "شخص" },
    taskStatus: { DRAFT: "مسودة", READY: "جاهزة", ASSIGNED: "متعينة", IN_PROGRESS: "شغالة", BLOCKED: "محظورة", QA_PENDING: "مراجعة جودة", SECURITY_PENDING: "مراجعة أمان", APPROVAL_PENDING: "بانتظار موافقة", COMPLETED: "خلصت", FAILED: "فشلت", CANCELLED: "إلغاء" },
    customer: { title: "تفاصيل العميل", contact: "بيانات التواصل", projects: "المشاريع", noProjects: "مفيش مشاريع مرتبطة بالعميل ده.", email: "الإيميل", country: "البلد", lead: "عميل محتمل", clientKind: "عميل", back: "رجوع", legalName: "الاسم القانوني", convert: "تحويل لعميل", convertQ: "تحويل الليد ده لعميل؟ بينتسخ اسمه وبياناته لسجل العملاء.", addNote: "أضف ملاحظة", notePh: "اكتب ملاحظة..." },
    projectDetail: { title: "تفاصيل المشروع", brief: "البريف", noBrief: "مفيش بريف متسجل للمشروع ده.", tasks: "المهام", files: "الملفات", jobs: "طابور التنفيذ", noTasks: "مفيش مهام لسه.", noFiles: "مفيش ملفات مرفوعة لسه.", noJobs: "مفيش مهام تنفيذ للمشروع ده.", delivery: "افتح مركز التسليم" },
    delivery: { title: "مركز التسليم", pick: "اختار مشروع", files: "ملفات التسليم", noFiles: "مفيش ملفات متسلمة للمشروع ده.", delivered: "اتسلم", pending: "لسه", portal: "وصول البوابة", portalNote: "العميل بيشوف المشروع من البوابة بعد ما تديله وصول.", ready: "جاهز للتسليم", notReady: "لسه مش جاهز للتسليم" },
    approvalDetail: { title: "تفاصيل الموافقة", kind: "النوع", scope: "النطاق", requested: "اتطلبت", decidedAt: "اتقررت", reason: "السبب", payload: "التفاصيل", pending: "مستنية قرارك", back: "رجوع للموافقات" },
    financeHub: { title: "المالية", gate: "المالية مقفولة بقرارك (D-018). الشاشات جاهزة بصريًا، وكل الأرقام والأسعار مستنياك.", quote: "Quote Builder", quoteNote: "بتكتب السعر بنفسك كنص حر. مفيش حساب ولا ترقيم ولا إرسال.", invoices: "الفواتير والمدفوعات", invoicesNote: "كل فاتورة بتظهر بحالة محتاجة مراجعة لحد ما بوابة المالية تتوافق.", openQuote: "افتح Quote Builder", openInvoices: "افتح الفواتير" },
    quote: { title: "Quote Builder", gate: "مسودة بس. المالية مقفولة، فمفيش حفظ ولا ترقيم ولا إرسال.", client: "العميل", service: "الخدمة", priceText: "السعر (نص حر)", pricePh: "مثال: يبدأ من ١٥٬٠٠٠ جنيه", notes: "ملاحظات", preview: "معاينة", noPrice: "لسه مفيش سعر مكتوب", saveDisabled: "الحفظ مقفول لحد ما بوابة المالية تتوافق" },
    invoices: { title: "الفواتير والمدفوعات", review: "محتاجة مراجعة", gate: "مفيش فاتورة بتتصدر ولا مبلغ بيتحصل من غير قرارك.", col: "الفاتورة", issued: "تاريخ الإصدار", empty: "مفيش فواتير لسه. أول ما المالية تفتح، الفواتير الحقيقية هتظهر هنا." },
    notificationsPage: { title: "التنبيهات", empty: "مفيش تنبيهات لسه.", event: "الحدث", time: "الوقت", delivery: "التسليم" },
    files: { title: "الملفات", empty: "مفيش ملفات مرفوعة في الاستوديو لسه.", size: "الحجم", version: "النسخة", uploaded: "اترفع", deliver: "تسليم" },
    activity: { title: "سجل النشاط", empty: "مفيش نشاط متسجل لسه.", integrity: "سلامة سجل التدقيق", verified: "سلسلة التدقيق سليمة", failed: "سلسلة التدقيق فيها مشكلة", unavailable: "مش قادر أتحقق من السلسلة دلوقتي.", derived: "الأحداث تحت جاية من سجل التنبيهات الحقيقي." },
    integrations: { title: "التكاملات", empty: "مفيش تكاملات مسجلة.", kind: "النوع", created: "اتضاف", switches: "مفاتيح الإيقاف", noSwitches: "مفيش مفاتيح إيقاف مسجلة.", verify: "التحقق من سلسلة التدقيق", ok: "سليمة", broken: "في مشكلة" },
    profile: { title: "ملف المؤسس", name: "الاسم", role: "الدور", tenant: "الاستوديو", actor: "المعرّف", language: "اللغة", signout: "تسجيل خروج", founderNote: "انت الوحيد اللي بيوافق على تفعيل الوكلاء والخطوات الحساسة." },
    settingsSub: { profile: "الملف الشخصي", controls: "التحكم والحدود", studio: "الاستوديو", team: "الفريق والصلاحيات", notifications: "التنبيهات", security: "الأمان", integrations: "التكاملات", data: "البيانات والنسخ" },
    controls: { title: "التحكم والحدود", note: "الأرقام دي بتاعتك انت، وكل تعديل بيتسجل في سجل التدقيق بنسخة جديدة.", cap: "حد استدعاءات الذكاء الاصطناعي في اليوم", capHint: "الحد بيشتغل على طول: أول ما توصل له، الاستدعاءات بتقف لحد ما اليوم يخلص. مفيش بديل مدفوع.", threshold: "حد الموافقة (بالجنيه)", thresholdHint: "إرسال عرض سعر عند الحد ده أو فوقه بيوقف ويطلب موافقتك المسجلة الأول. تحت الحد بيتبعت على طول.", save: "احفظ", saved: "اتحفظ.", version: "النسخة" }
  },
  en: {
    nav: { dashboard: "Dashboard", team: "AI Team", work: "Work Center", crm: "CRM", projects: "Projects", approvals: "Approvals", finance: "Finance", analytics: "Analytics & Reports", settings: "Settings", inbox: "Inbox", files: "Files", activity: "Activity Log" },
    common: { back: "Back", status: "Status", actions: "Actions", project: "Project", client: "Client", service: "Service", channel: "Channel", created: "Created", updated: "Updated", none: "None", open: "Open", viewAll: "View all", of: "of", save: "Save", saved: "Saved.", edit: "Edit" },
    infra: { CLIENT_OWNED: "Client's hosting", STUDIO_ARRANGED_CLIENT_PAID: "Studio arranges, client pays", STUDIO_MANAGED_CONTRACTED: "Studio managed" },
    leadStatus: { NEW: "New", REVIEWING: "Reviewing", CONTACTED: "Contacted", QUALIFIED: "Qualified", DISQUALIFIED: "Disqualified", CONVERTED: "Converted" },
    agent: { title: "Agent details", permissions: "Permissions", activations: "Activations", model: "Model profile", version: "Version", noPerms: "No permissions recorded for this agent.", noActs: "This agent is not active on any project right now.", gated: "Activating or suspending an agent is a founder decision recorded in the audit log, so changes here need a recorded approval.", back: "Back to AI Team", controls: "Controls", pause: "Pause", resume: "Resume", stateRunning: "Running", statePaused: "Paused", stateDraft: "Draft", approve: "Approve agent", instructProject: "Project", instructPrompt: "Instruction", instructPh: "Write the instruction for the agent...", run: "Run", runStarted: "Instruction recorded and execution started.", aiOff: "AI runs are off until the provider key is added; controls and the activity log still work.", chat: "Agent chat", chatPh: "Write a message to the agent...", chatSend: "Send", chatThinking: "The agent is thinking...", chatEmpty: "No messages yet. Write the first one and the agent answers here.", chatOn: "Connected", chatOff: "AI is off", chatNeedsApproval: "Agent needs approval first", chatPrivacy: "Messages go to the free Gemini tier, so keep client data out of this thread.", quotaStop: "The daily AI call cap you set is reached. Work stops until the day resets, and there is no paid fallback.", runSection: "Run on a project (optional)", activity: "Agent activity", noActivity: "No activity recorded for this agent yet.", runs: "Runs", events: "Events", tenantWide: "Whole studio", noProjectOpt: "No projects yet", noProjectHint: "An agent works on a project. Create a client and a project first, then come back here.", noProjectLink: "Open Projects", feedOff: "The activity log is not available right now; refresh the page to try again." },
    task: { title: "Task details", status: "Status", history: "Change history", noHistory: "The current API returns the task and its status only; there is no per-task change history yet.", back: "Back to Work Center", assignees: "Assignees", noAssignees: "Nobody is assigned to this task.", assign: "Assign", unassign: "Unassign", agentKind: "agent", humanKind: "person" },
    taskStatus: { DRAFT: "Draft", READY: "Ready", ASSIGNED: "Assigned", IN_PROGRESS: "In progress", BLOCKED: "Blocked", QA_PENDING: "QA review", SECURITY_PENDING: "Security review", APPROVAL_PENDING: "Awaiting approval", COMPLETED: "Done", FAILED: "Failed", CANCELLED: "Cancel" },
    customer: { title: "Customer details", contact: "Contact", projects: "Projects", noProjects: "No projects linked to this customer.", email: "Email", country: "Country", lead: "Lead", clientKind: "Client", back: "Back", legalName: "Legal name", convert: "Convert to client", convertQ: "Convert this lead to a client? The name and contact details are copied to the client record.", addNote: "Add note", notePh: "Write a note..." },
    projectDetail: { title: "Project details", brief: "Brief", noBrief: "No brief recorded for this project.", tasks: "Tasks", files: "Files", jobs: "Execution queue", noTasks: "No tasks yet.", noFiles: "No files uploaded yet.", noJobs: "No execution jobs for this project.", delivery: "Open Delivery Center" },
    delivery: { title: "Delivery Center", pick: "Pick a project", files: "Delivery files", noFiles: "No delivered files for this project.", delivered: "Delivered", pending: "Pending", portal: "Portal access", portalNote: "The client sees the project in the portal once you grant access.", ready: "Ready to deliver", notReady: "Not ready to deliver" },
    approvalDetail: { title: "Approval details", kind: "Kind", scope: "Scope", requested: "Requested", decidedAt: "Decided", reason: "Reason", payload: "Details", pending: "Waiting for your decision", back: "Back to Approvals" },
    financeHub: { title: "Finance", gate: "Finance is locked by your own decision (D-018). These screens are built, and every number and price waits on you.", quote: "Quote Builder", quoteNote: "You write the price yourself as free text. No calculation, no numbering, no sending.", invoices: "Invoices & Payments", invoicesNote: "Every invoice shows a review-required state until the finance gate is approved.", openQuote: "Open Quote Builder", openInvoices: "Open Invoices & Payments" },
    quote: { title: "Quote Builder", gate: "Draft only. Finance is closed, so nothing is saved, numbered or sent.", client: "Client", service: "Service", priceText: "Price (free text)", pricePh: "e.g. starts at 15,000 EGP", notes: "Notes", preview: "Preview", noPrice: "No price written yet", saveDisabled: "Saving is closed until the finance gate is approved" },
    invoices: { title: "Invoices & Payments", review: "Review required", gate: "No invoice is issued and no amount is collected without your decision.", col: "Invoice", issued: "Issued", empty: "No invoices yet. Once finance opens, real invoices appear here." },
    notificationsPage: { title: "Notifications", empty: "No notifications yet.", event: "Event", time: "Time", delivery: "Delivery" },
    files: { title: "Files", empty: "No files uploaded in the studio yet.", size: "Size", version: "Version", uploaded: "Uploaded", deliver: "Delivery" },
    activity: { title: "Activity Log", empty: "No activity recorded yet.", integrity: "Audit log integrity", verified: "Audit chain verified", failed: "Audit chain has a problem", unavailable: "Could not verify the chain right now.", derived: "The events below come from the real notification log." },
    integrations: { title: "Integrations", empty: "No integrations registered.", kind: "Kind", created: "Added", switches: "Kill switches", noSwitches: "No kill switches recorded.", verify: "Audit chain check", ok: "Verified", broken: "Problem found" },
    profile: { title: "Founder profile", name: "Name", role: "Role", tenant: "Studio", actor: "Identity", language: "Language", signout: "Sign out", founderNote: "You are the only one who approves agent activation and privileged steps." },
    settingsSub: { profile: "Profile", controls: "Controls & limits", studio: "Studio", team: "Team & access", notifications: "Notifications", security: "Security", integrations: "Integrations", data: "Data & backups" },
    controls: { title: "Controls & limits", note: "These numbers are yours. Every change is written to the audit log as a new policy version.", cap: "Daily AI calls cap", capHint: "The cap applies immediately: when it is reached, calls stop until the day resets. There is no paid fallback.", threshold: "Approval threshold (EGP)", thresholdHint: "Sending a quote at or above this amount stops and asks for your recorded approval first. Below it, the quote goes out normally.", save: "Save", saved: "Saved.", version: "Version" }
  }
};
Object.assign(STR.ar, EXTRA.ar);
Object.assign(STR.en, EXTRA.en);
// Hybrid stays English-dominant with a few Arabic phrases, rebuilt here so it
// picks up every section added above.
STR.hybrid = Object.assign({}, STR.en, {
  nav: Object.assign({}, STR.en.nav, { approvals: "Approvals (موافقات)", files: "Files (ملفات)" }),
  dash: Object.assign({}, STR.en.dash, { quickActions: "Quick actions", perfEmpty: "مفيش بيانات كفاية لسه. الرسم بيتغذى من سجلات التنفيذ الحقيقية." }),
  state: Object.assign({}, STR.en.state, { empty: "مفيش حاجة هنا لسه." })
});

// ---- 7.2 finance slice (Gate 2 answered 2026-12-03). Pounds only: the piastre
// is an internal storage unit and never appears on screen.
STR.en.fin = {
  hubGate: "Finance is open for quotes, invoices and hand-recorded payments, in EGP. Amounts are visible to you only.",
  hubQuote: "Quotes", hubQuoteNote: "Write a quote with a price in pounds, move it from draft to sent to accepted.",
  hubInvoices: "Invoices & Payments", hubInvoicesNote: "Invoices from accepted quotes, with payment status you record by hand. No gateway, no bank link.",
  tax: "No tax lines: the agreed price is the total. This is the studio's own product choice, not a statement that an invoice may legally omit tax.",
  numPending: "The invoice number format is waiting for your approval. Until then invoices stay as drafts and cannot be issued.",
  numApproved: "Invoice numbers are continuous and never reused. Next number format:",
  quoteNew: "New quote", client: "Client", project: "Project", none: "None", title: "Title", amount: "Price (EGP)", amountPh: "e.g. 15000",
  save: "Save quote", quotes: "Quotes", noQuotes: "No quotes yet.", invoicesTitle: "Invoices", noInvoices: "No invoices yet.",
  number: "Number", total: "Total", paid: "Paid", outstanding: "Outstanding", actions: "Actions", noNumber: "Not issued",
  markSent: "Mark sent", approvalNeeded: "This quote is at or above your approval threshold. It needs your recorded approval before it can be sent.", approvalConfirm: "Approve and send", approvalTitle: "Send a quote at or above the approval threshold", approvalDesc: "Founder approval to send this quote, recorded from the quote screen.", approvalReason: "Founder confirmed from the quote screen", markAccepted: "Accepted", markRejected: "Rejected", reopen: "Back to draft", makeInvoice: "Create invoice",
  newInvoice: "New invoice", createInvoice: "Create draft invoice", issue: "Issue", recordPayment: "Record payment", savePayment: "Save payment",
  note: "Note (how it was paid)", void: "Void", voidReason: "Reason for voiding", confirmVoid: "Confirm void", cancel: "Cancel",
  status: { DRAFT: "Draft", SENT: "Sent", ACCEPTED: "Accepted", REJECTED: "Rejected", ISSUED: "Issued, unpaid", PART_PAID: "Part paid", PAID: "Paid", VOID: "Void" },
  errors: {
    NUMBER_FORMAT_NOT_APPROVED: "Your approval of the invoice number format is needed before an invoice can be issued.",
    OVERPAYMENT: "That is more than the outstanding amount.", HAS_PAYMENTS: "This invoice has payments. Voiding it would be a refund or write-off, which is your own decision outside the app.",
    QUOTE_NOT_ACCEPTED: "Only an accepted quote can become an invoice.", AMOUNT_REQUIRED: "Add an amount above zero first.", INVALID_FIELD: "Check the amount: whole pounds only, no decimals.",
    FORBIDDEN: "Only the founder can do this.", APPROVAL_REQUIRED: "This quote is at or above your approval threshold."
  },
  demo: "Demo data. Nothing here is real."
};
STR.ar.fin = {
  hubGate: "المالية مفتوحة للعروض والفواتير والمدفوعات اللي بتسجلها بإيدك، بالجنيه المصري. المبالغ ظاهرة ليك إنت بس.",
  hubQuote: "عروض الأسعار", hubQuoteNote: "اكتب عرض بسعر بالجنيه، وانقله من مسودة لمرسل لمقبول.",
  hubInvoices: "الفواتير والمدفوعات", hubInvoicesNote: "فواتير من العروض المقبولة، وحالة الدفع بتسجلها بنفسك. مفيش بوابة دفع ولا ربط بنك.",
  tax: "مفيش خانة ضريبة: السعر المتفق عليه هو الإجمالي. ده اختيار من الاستوديو لسجلاته، مش معناه إن الفاتورة قانونيًا ممكن تتصدر من غير ضريبة.",
  numPending: "شكل ترقيم الفواتير مستني موافقتك. لحد ما توافق، الفواتير بتفضل مسودات ومينفعش تتصدر.",
  numApproved: "ترقيم الفواتير متصل ومش بيتكرر. شكل الرقم الجاي:",
  quoteNew: "عرض سعر جديد", client: "العميل", project: "المشروع", none: "من غير", title: "العنوان", amount: "السعر (جنيه)", amountPh: "مثال: 15000",
  save: "احفظ العرض", quotes: "عروض الأسعار", noQuotes: "مفيش عروض لسه.", invoicesTitle: "الفواتير", noInvoices: "مفيش فواتير لسه.",
  number: "الرقم", total: "الإجمالي", paid: "المدفوع", outstanding: "المتبقي", actions: "إجراءات", noNumber: "لسه متصدرتش",
  markSent: "علّم إنه اتبعت", approvalNeeded: "عرض السعر ده عند حد الموافقة اللي انت حددته أو فوقه، فإرساله محتاج موافقتك المسجلة الأول.", approvalConfirm: "وافق وابعت", approvalTitle: "إرسال عرض سعر عند حد الموافقة", approvalDesc: "موافقة مؤسس على إرسال عرض السعر ده، متسجلة من شاشة عروض الأسعار.", approvalReason: "موافقة مؤسس من شاشة عروض الأسعار", markAccepted: "اتقبل", markRejected: "اترفض", reopen: "رجّعه مسودة", makeInvoice: "اعمل فاتورة",
  newInvoice: "فاتورة جديدة", createInvoice: "اعمل مسودة فاتورة", issue: "أصدر", recordPayment: "سجّل دفعة", savePayment: "احفظ الدفعة",
  note: "ملاحظة (اتدفعت إزاي)", void: "إلغاء", voidReason: "سبب الإلغاء", confirmVoid: "أكد الإلغاء", cancel: "تراجع",
  status: { DRAFT: "مسودة", SENT: "اتبعت", ACCEPTED: "مقبول", REJECTED: "مرفوض", ISSUED: "متصدرة، لسه مدفوعش", PART_PAID: "مدفوع جزئيًا", PAID: "مدفوع", VOID: "ملغية" },
  errors: {
    NUMBER_FORMAT_NOT_APPROVED: "لازم توافق على شكل ترقيم الفواتير قبل ما أي فاتورة تتصدر.",
    OVERPAYMENT: "المبلغ ده أكبر من المتبقي.", HAS_PAYMENTS: "الفاتورة دي عليها مدفوعات. إلغاؤها يعتبر استرداد أو شطب، وده قرارك إنت برة التطبيق.",
    QUOTE_NOT_ACCEPTED: "العرض لازم يكون مقبول الأول.", AMOUNT_REQUIRED: "حط مبلغ أكبر من صفر الأول.", INVALID_FIELD: "راجع المبلغ: جنيه صحيح من غير كسور.",
    FORBIDDEN: "المؤسس بس هو اللي يقدر يعمل ده.", APPROVAL_REQUIRED: "عرض السعر ده عند حد الموافقة أو فوقه."
  },
  demo: "بيانات تجريبية. مفيش حاجة هنا حقيقية."
};
STR.hybrid.fin = Object.assign({}, STR.en.fin, {
  hubGate: "Finance is open for quotes, invoices and payments اللي بتسجلها بإيدك, in EGP. المبالغ ظاهرة ليك إنت بس.",
  numPending: "شكل الترقيم مستني موافقتك. Invoices stay drafts until you approve the number format.",
  tax: "No tax lines: السعر المتفق عليه هو الإجمالي. Studio's own product choice, not a legal claim."
});
