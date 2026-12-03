// FIRSTLIGHT client portal languages: English (primary), Arabic, Hybrid
// (English-dominant with a few Arabic words, per the founder's definition).
export const STR = {
  en: {
    dir: "ltr", locale: "en", dateLocale: "en-GB",
    portal: "Client Portal", email: "Email", password: "Password", signin: "Sign in",
    badLogin: "Wrong email or password.", problem: "Something went wrong, please try again.",
    logout: "Sign out",
    noProjects: "No projects are available to you yet. The studio grants access per project.",
    offline: "We cannot reach the server right now. Please try again in a little while.",
    notFound: "This project does not exist or is not available to you.",
    demo: "DEMO · sample data, not real",
    nav: { overview: "Overview", project: "My Project", files: "Files", messages: "Messages", payments: "Payments", handover: "Handover" },
    secure: "SECURE", clientSpace: "CLIENT SPACE", privateByDesign: "Private by design",
    overviewSub: "A concise view of project status, progress, update and next action.",
    statStatus: "Project status", statProgress: "Progress", statDelivery: "Expected delivery",
    latestUpdate: "Latest project update", latestUpdateSub: "Shared by the FIRSTLIGHT team",
    noUpdate: "Your next update will appear here.",
    actionRequired: "Action required", actionSub: "Your project team needs your input.",
    noAction: "No action currently required.", viewAction: "View",
    needHelp: "Need help?", needHelpSub: "Contact your project representative.", openMessages: "Open messages",
    projectSub: "Client-visible project summary and milestone progress.",
    myProjectCard: "My project", myProjectCardSub: "Project overview shared with you",
    projLabel: "Project", stageLabel: "Current stage", progressLabel: "Progress", deliveryLabel: "Expected delivery",
    milestones: "Milestones", noMilestones: "No milestones announced yet.",
    complete: "Complete", toBeConfirmed: "To be confirmed",
    filesSub: "Files explicitly shared with the authenticated client.",
    filesCard: "Project files", filesCardSub: "Only documents shared with your account are shown.",
    thFile: "File", thCategory: "Category", thUpdated: "Updated", thAction: "Action",
    download: "Download", pendingWord: "Pending", docCategory: "Document",
    noFiles: "No files shared yet.",
    messagesSub: "Direct project communication with the FIRSTLIGHT team.",
    messagesCard: "Messages", messagesCardSub: "Messages between you and your FIRSTLIGHT contact.",
    noMessages: "No messages yet.", writeMsg: "Write a message...", sendMsg: "Send message",
    sendFail: "We could not send your message right now. Please try again in a little while.",
    paymentsSub: "Invoices and payment records shared with this client.",
    paymentsCard: "Payments", paymentsCardSub: "Payment records and invoices shared with your account.",
    thRef: "Reference", thDesc: "Description", thStatus: "Status", thDate: "Date", thDoc: "Document",
    noPayments: "No payment data published.",
    paymentsNote: "Your project representative will share payment documents here when available.",
    handoverSub: "Digital handover details, contact and warranty information.",
    handoverCard: "Client handover", handoverCardSub: "Your project completion information and support details.",
    handoverEmpty: "Your handover pack appears here when the project completes.",
    deliverableLbl: "Shared at handover", contactLbl: "Primary contact",
    warrantyLbl: "Warranty", warrantyVal: "90-day warranty — subject to final approved terms",
    viewPdf: "View handover PDF",
    actionTitle: "Action Required", actionPageSub: "A focused view of the client's pending decision or input.",
    waitingPill: "WAITING FOR CLIENT", requestedBy: "Requested by: FIRSTLIGHT project team",
    openFiles: "Open shared files", messageTeam: "Message the team",
    back: "← Back",
    status: { ACTIVE: "Active", IN_PROGRESS: "In progress", ON_HOLD: "On hold", COMPLETED: "Completed", DRAFT: "Draft", CANCELLED: "Cancelled", PAID: "Paid", PENDING: "Pending", REVIEW: "Under review" }
  },
  ar: {
    dir: "rtl", locale: "ar", dateLocale: "ar-EG",
    portal: "بوابة العميل", email: "البريد الإلكتروني", password: "كلمة المرور", signin: "دخول",
    badLogin: "الإيميل أو كلمة المرور غلط.", problem: "حصلت مشكلة، جرب تاني.",
    logout: "تسجيل خروج",
    noProjects: "مفيش مشاريع متاحة ليك لسه. الاستوديو بيديك الوصول لكل مشروع.",
    offline: "مش قادرين نوصل للسيرفر دلوقتي. جرب تاني بعد شوية.",
    notFound: "المشروع ده مش موجود أو مش متاح ليك.",
    demo: "DEMO · بيانات تجريبية مش حقيقية",
    nav: { overview: "نظرة عامة", project: "مشروعي", files: "الملفات", messages: "الرسائل", payments: "المدفوعات", handover: "التسليم" },
    secure: "آمن", clientSpace: "مساحة العميل", privateByDesign: "خصوصية بالتصميم",
    overviewSub: "نظرة مختصرة على حالة المشروع والتقدم وآخر تحديث والخطوة الجاية.",
    statStatus: "حالة المشروع", statProgress: "التقدم", statDelivery: "التسليم المتوقع",
    latestUpdate: "آخر تحديث للمشروع", latestUpdateSub: "من فريق FIRSTLIGHT",
    noUpdate: "التحديث الجاي هيظهر هنا.",
    actionRequired: "مطلوب منك", actionSub: "فريق المشروع محتاج ردك.",
    noAction: "مفيش حاجة مطلوبة منك دلوقتي.", viewAction: "عرض",
    needHelp: "محتاج مساعدة؟", needHelpSub: "كلم مسؤول المشروع بتاعك.", openMessages: "افتح الرسائل",
    projectSub: "ملخص المشروع وتقدم المعالم كما يظهر للعميل.",
    myProjectCard: "مشروعي", myProjectCardSub: "نظرة عامة على المشروع متاحة ليك",
    projLabel: "المشروع", stageLabel: "المرحلة الحالية", progressLabel: "التقدم", deliveryLabel: "التسليم المتوقع",
    milestones: "المعالم", noMilestones: "لسه مفيش معالم معلنة.",
    complete: "مكتمل", toBeConfirmed: "لسه هيتحدد",
    filesSub: "الملفات المشتركة مع حسابك بس.",
    filesCard: "ملفات المشروع", filesCardSub: "بيظهر بس الملفات المشتركة مع حسابك.",
    thFile: "الملف", thCategory: "النوع", thUpdated: "آخر تحديث", thAction: "إجراء",
    download: "تحميل", pendingWord: "قيد التجهيز", docCategory: "مستند",
    noFiles: "لسه مفيش ملفات متشارة.",
    messagesSub: "تواصل مباشر مع فريق FIRSTLIGHT.",
    messagesCard: "الرسائل", messagesCardSub: "الرسايل بينك وبين مسؤول المشروع.",
    noMessages: "لسه مفيش رسايل.", writeMsg: "اكتب رسالة...", sendMsg: "إرسال",
    sendFail: "مش قادرين نبعت رسالتك دلوقتي. جرب تاني بعد شوية.",
    paymentsSub: "الفواتير وسجلات الدفع المشتركة معاك.",
    paymentsCard: "المدفوعات", paymentsCardSub: "سجلات الدفع والفواتير المشتركة مع حسابك.",
    thRef: "المرجع", thDesc: "الوصف", thStatus: "الحالة", thDate: "التاريخ", thDoc: "المستند",
    noPayments: "مفيش بيانات دفع منشورة.",
    paymentsNote: "مسؤول المشروع هيشارك مستندات الدفع هنا أول ما تجهز.",
    handoverSub: "تفاصيل التسليم الرقمي وبيانات التواصل والضمان.",
    handoverCard: "تسليم العميل", handoverCardSub: "معلومات إتمام المشروع وتفاصيل الدعم.",
    handoverEmpty: "حزمة التسليم هتظهر هنا لما المشروع يكتمل.",
    deliverableLbl: "اتسلم عند التسليم", contactLbl: "جهة التواصل",
    warrantyLbl: "الضمان", warrantyVal: "ضمان ٩٠ يوم — حسب الشروط النهائية المعتمدة",
    viewPdf: "عرض PDF التسليم",
    actionTitle: "مطلوب إجراء", actionPageSub: "عرض مركز للقرار أو المدخل المعلق عليك.",
    waitingPill: "في انتظار العميل", requestedBy: "مطلوب من: فريق مشروع FIRSTLIGHT",
    openFiles: "افتح الملفات المشتركة", messageTeam: "راسل الفريق",
    back: "→ رجوع",
    status: { ACTIVE: "شغال", IN_PROGRESS: "شغال", ON_HOLD: "متوقف مؤقتًا", COMPLETED: "مكتمل", DRAFT: "مسودة", CANCELLED: "ملغي", PAID: "مدفوع", PENDING: "قيد الانتظار", REVIEW: "قيد المراجعة" }
  }
};
const KEY = "fl.portal.lang";
export const LANGS = ["en", "ar"];
let lang = (() => {
  const q = new URLSearchParams(location.search).get("lang");
  if (q && STR[q]) { try { localStorage.setItem(KEY, q); } catch { /* private mode */ } return q; }
  try { const l = localStorage.getItem(KEY); return STR[l] ? l : "en"; } catch { return "en"; }
})();
export function getLang() { return lang; }
export function setLang(l) {
  if (!STR[l]) return;
  lang = l;
  try { localStorage.setItem(KEY, l); } catch { /* private mode */ }
  applyShell();
}
export function t() { return STR[lang]; }
export function applyShell() {
  document.documentElement.lang = STR[lang].locale;
  document.documentElement.dir = STR[lang].dir;
}
