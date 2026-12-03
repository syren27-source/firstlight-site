// Thin API client for the founder app. Session cookies come from
// better-auth; the tenant header names the studio the founder works in.
export class ApiError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export function createApi(base, getTenantId) {
  async function call(method, path, body) {
    let res;
    try {
      res = await fetch(base + path, {
        method,
        credentials: "include",
        headers: {
          "content-type": "application/json",
          ...(getTenantId() ? { "x-tenant-id": getTenantId() } : {})
        },
        body: body === undefined ? undefined : JSON.stringify(body)
      });
    } catch {
      throw new ApiError(0, "OFFLINE", "network");
    }
    let json = null;
    try { json = await res.json(); } catch { /* empty body */ }
    if (!res.ok) {
      throw new ApiError(res.status, json?.error?.code ?? "ERROR", json?.error?.message ?? res.statusText);
    }
    return json;
  }
  return {
    me: () => call("GET", "/api/me"),
    login: (email, password) => call("POST", "/api/auth/sign-in/email", { email, password }),
    logout: () => call("POST", "/api/auth/sign-out", {}),
    projects: () => call("GET", "/api/projects"),
    tasks: (projectId) => call("GET", `/api/projects/${encodeURIComponent(projectId)}/tasks`),
    leads: () => call("GET", "/api/leads"),
    approvalsInbox: () => call("GET", "/api/approvals/inbox"),
    decide: (id, approved, reason) => call("POST", `/api/approvals/${encodeURIComponent(id)}/decision`, { approved, reason }),
    notifications: () => call("GET", "/api/notifications"),
    communications: () => call("GET", "/api/communications"),
    updateComm: (id, b) => call("PATCH", `/api/communications/${encodeURIComponent(id)}`, b),
    submitComm: (id) => call("POST", `/api/communications/${encodeURIComponent(id)}/submit`),
    sendComm: (id) => call("POST", `/api/communications/${encodeURIComponent(id)}/send`),
    jobsStatus: (projectId) => call("GET", "/api/jobs/status" + (projectId ? `?projectId=${encodeURIComponent(projectId)}` : "")),
    projectJobs: (projectId) => call("GET", `/api/projects/${encodeURIComponent(projectId)}/jobs`),
    jobCheckpoints: (jobId) => call("GET", `/api/jobs/${encodeURIComponent(jobId)}/checkpoints`),
    agents: () => call("GET", "/api/agents"),
    agentActivity: (id) => call("GET", `/api/agents/${encodeURIComponent(id)}/executions`),
    agentPause: (id, reason) => call("POST", `/api/agents/${encodeURIComponent(id)}/deactivate`, { projectId: null, reason }),
    agentResume: (id) => call("POST", `/api/agents/${encodeURIComponent(id)}/activate`, { projectId: null }),
    agentRun: (b) => call("POST", "/api/agents/run", b),
    agentChat: (id) => call("GET", `/api/agents/${encodeURIComponent(id)}/chat`),
    agentChatSend: (id, message) => call("POST", `/api/agents/${encodeURIComponent(id)}/chat`, { message }),
    agentRegister: (stableKey) => call("POST", "/api/agents/register", { stableKey }),
    agentApprove: (id) => call("POST", `/api/agents/${encodeURIComponent(id)}/approve`, {}),
    usageSummary: () => call("GET", "/api/usage/summary"),
    controls: () => call("GET", "/api/settings/controls"),
    saveControls: (b) => call("PUT", "/api/settings/controls", b),
    clients: () => call("GET", "/api/clients"),
    createClient: (b) => call("POST", "/api/clients", b),
    updateClient: (id, b) => call("PATCH", `/api/clients/${encodeURIComponent(id)}`, b),
    createLead: (b) => call("POST", "/api/leads", b),
    updateLead: (id, b) => call("PATCH", `/api/leads/${encodeURIComponent(id)}`, b),
    lead: (id) => call("GET", `/api/leads/${encodeURIComponent(id)}`),
    leadStatus: (id, status) => call("POST", `/api/leads/${encodeURIComponent(id)}/status`, { status }),
    leadConvert: (id, clientName) => call("POST", `/api/leads/${encodeURIComponent(id)}/convert`, clientName ? { clientName } : {}),
    leadNote: (id, note) => call("POST", `/api/leads/${encodeURIComponent(id)}/notes`, { note }),
    createProject: (b) => call("POST", "/api/projects", b),
    updateProject: (id, b) => call("PATCH", `/api/projects/${encodeURIComponent(id)}`, b),
    createTask: (projectId, b) => call("POST", `/api/projects/${encodeURIComponent(projectId)}/tasks`, b),
    updateTask: (id, b) => call("PATCH", `/api/tasks/${encodeURIComponent(id)}`, b),
    taskStatus: (id, status) => call("POST", `/api/tasks/${encodeURIComponent(id)}/status`, { status }),
    assignTask: (id, identityId, actorType) => call("POST", `/api/tasks/${encodeURIComponent(id)}/assignments`, { identityId, actorType }),
    unassignTask: (id, identityId) => call("DELETE", `/api/tasks/${encodeURIComponent(id)}/assignments/${encodeURIComponent(identityId)}`),
    members: () => call("GET", "/api/members"),
    approvals: () => call("GET", "/api/approvals"),
    createApproval: (b) => call("POST", "/api/approvals", b),
    projectFiles: (projectId) => call("GET", `/api/projects/${encodeURIComponent(projectId)}/files`),
    projectContext: (projectId) => call("GET", `/api/projects/${encodeURIComponent(projectId)}/context`),
    integrations: () => call("GET", "/api/integrations"),
    killSwitches: () => call("GET", "/api/kill-switches?includeInactive=1"),
    auditVerify: () => call("GET", "/api/audit/verify"),
    finNumbering: () => call("GET", "/api/finance/numbering"),
    finApproveNumbering: (prefix) => call("POST", "/api/finance/numbering/approve", { prefix }),
    finQuotes: () => call("GET", "/api/finance/quotes"),
    finCreateQuote: (b) => call("POST", "/api/finance/quotes", b),
    finQuoteStatus: (id, status) => call("POST", `/api/finance/quotes/${encodeURIComponent(id)}/status`, { status }),
    finQuoteApprovalRequest: (id) => call("POST", `/api/finance/quotes/${encodeURIComponent(id)}/approval-request`, {}),
    finInvoices: () => call("GET", "/api/finance/invoices"),
    finCreateInvoice: (b) => call("POST", "/api/finance/invoices", b),
    finIssue: (id) => call("POST", `/api/finance/invoices/${encodeURIComponent(id)}/issue`, {}),
    finPay: (id, b) => call("POST", `/api/finance/invoices/${encodeURIComponent(id)}/payments`, b),
    finVoid: (id, reason) => call("POST", `/api/finance/invoices/${encodeURIComponent(id)}/void`, { reason })
  };
}
