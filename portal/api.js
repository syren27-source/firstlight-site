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
    portalProjects: () => call("GET", "/api/portal/projects"),
    portalProject: (id) => call("GET", `/api/portal/projects/${encodeURIComponent(id)}`),
    portalMessage: (projectId, body) => call("POST", `/api/portal/projects/${encodeURIComponent(projectId)}/messages`, { body })
  };
}
