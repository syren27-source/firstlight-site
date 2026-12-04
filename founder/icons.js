// Function icons for the founder app. Inline SVG, currentColor, no external
// assets so the app stays offline-safe inside the Capacitor wrapper.
const P = {
  dashboard: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
  team: '<circle cx="9" cy="8" r="3.2"/><path d="M2.8 20c0-3.4 2.8-6.2 6.2-6.2s6.2 2.8 6.2 6.2"/><path d="M16.2 5.3a3 3 0 010 5.4"/><path d="M17.8 13.9c2 .7 3.4 2.7 3.4 5.1"/>',
  work: '<rect x="3" y="4" width="5" height="16" rx="1.6"/><rect x="9.5" y="4" width="5" height="10" rx="1.6"/><rect x="16" y="4" width="5" height="13" rx="1.6"/>',
  crm: '<path d="M3.2 4.6h17.6l-6.9 8.1v6.1l-3.9 2v-8.1z"/>',
  enquiries: '<path d="M4.6 5h14.8A1.6 1.6 0 0121 6.6v7.8A1.6 1.6 0 0119.4 16H10l-5.4 3.6V16H4.6A1.6 1.6 0 013 14.4V6.6A1.6 1.6 0 014.6 5z"/>',
  projects: '<path d="M3 7.6A1.6 1.6 0 014.6 6h3.9l2 2h9A1.6 1.6 0 0121 9.6v7.8A1.6 1.6 0 0119.4 19H4.6A1.6 1.6 0 013 17.4z"/>',
  approvals: '<circle cx="12" cy="12" r="8.8"/><path d="M8.1 12.4l2.6 2.6 5.2-5.6"/>',
  finance: '<path d="M3 8.4A1.6 1.6 0 014.6 7h12.8A1.6 1.6 0 0119 8.4"/><rect x="3" y="8.4" width="18" height="10.8" rx="2.2"/><circle cx="16.4" cy="13.8" r="1.2"/>',
  analytics: '<path d="M4 20V11"/><path d="M10 20V4.5"/><path d="M16 20v-6.5"/><path d="M2 20h20"/>',
  inbox: '<path d="M3 13.4h4.8l1.6 3h5.2l1.6-3H21"/><path d="M3 13.4L6.1 5h11.8L21 13.4v4.9A1.7 1.7 0 0119.3 20H4.7A1.7 1.7 0 013 18.3z"/>',
  settings: '<path d="M3.5 7.2h8.6"/><circle cx="15.4" cy="7.2" r="2.3"/><path d="M20.5 7.2h0"/><path d="M3.5 16.8h4.6"/><circle cx="11.4" cy="16.8" r="2.3"/><path d="M16.5 16.8h4"/>',
  files: '<path d="M13.2 3H7.4A2 2 0 005.4 5v14a2 2 0 002 2h9.2a2 2 0 002-2V8.2z"/><path d="M13.2 3v5.2h5.4"/>',
  activity: '<path d="M2.5 12.4h3.9l2.6-7.4 4.2 14 2.9-8.4 1.7 1.8h3.7"/>'
};
export function icon(name) {
  const p = P[name] || P.dashboard;
  return `<svg class="ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
}
export function star(size) {
  const s = size || 26;
  return `<svg class="star" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true" focusable="false"><path d="M12 1.4c.75 5.1 3.5 7.85 8.6 8.6-5.1.75-7.85 3.5-8.6 8.6-.75-5.1-3.5-7.85-8.6-8.6 5.1-.75 7.85-3.5 8.6-8.6z" fill="currentColor"/><path d="M12 18.9c.35 2.4 1.7 3.75 4.1 4.1-2.4.35-3.75 1.7-4.1 4.1" fill="none"/></svg>`;
}
export const ICONS = P;
