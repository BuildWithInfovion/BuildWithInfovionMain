// Nodes and edges of the "Today: scattered tools" / "With one platform" diagram, in a
// 1000 × 640 drawing. Shared by the static drawing in the prerendered page (PlatformFlow.jsx) and
// the interactive React Flow canvas that replaces it in the browser (PlatformFlowCanvas.jsx).

export const W = 1000;
export const H = 640;

// [id, name today, short name once docked as a connector, what it holds, simple-icons key or monogram]
export const TOOLS = [
  ["xls", "Excel trackers", "Excel", "spreadsheets", "XLS"],
  ["mail", "Gmail / Outlook", "Email", "email", "siGmail"],
  ["wa", "WhatsApp", "WhatsApp", "chat", "siWhatsapp"],
  ["drive", "Google Drive", "Drive", "files", "siGoogledrive"],
  ["acct", "Tally · Xero · QuickBooks", "Accounts", "accounts", "siQuickbooks"],
  ["cal", "Calendar", "Calendar", "deadlines", "siGooglecalendar"],
  ["sign", "E-signature", "E-sign", "documents", "SIGN"],
  ["pay", "Payments", "Payments", "billing", "siRazorpay"],
  ["crm", "Client list", "Clients", "contacts", "CRM"],
];

const TOOL_W = 168, TOOL_H = 56, DOCK_W = 96, DOCK_H = 50;

// Centre points today, scattered (from the earlier ToolSprawl drawing)
const SCATTER = { xls: [150, 120], mail: [430, 84], wa: [735, 108], drive: [880, 290], acct: [600, 296], cal: [262, 330], sign: [140, 520], pay: [450, 512], crm: [790, 515] };

export const LAYERS = [
  ["screen-0", "Staff web app", "screen"], ["screen-1", "Client portal", "screen"], ["screen-2", "Mobile app", "screen"], ["screen-3", "WhatsApp and email", "screen"],
  ["orch", "AI orchestration layer", "orch"],
  ["flow", "Workflow engine", "band", "onboarding · recurring work · billing · reminders"],
  ["db", "One database", "band", "clients · work · documents · money"],
];

// Top-left position and size of every node in each state
export function layout(unified) {
  const pos = {};
  TOOLS.forEach(([id], i) => {
    if (unified) pos[id] = { x: 52 + i * 102, y: 548, w: DOCK_W, h: DOCK_H };
    else { const [cx, cy] = SCATTER[id]; pos[id] = { x: cx - TOOL_W / 2, y: cy - TOOL_H / 2, w: TOOL_W, h: TOOL_H }; }
  });
  LAYERS.forEach(([id]) => {
    if (id.startsWith("screen")) { const i = Number(id.slice(-1)); pos[id] = { x: 70 + i * 222, y: 24, w: 194, h: 46 }; }
    if (id === "orch") pos[id] = { x: 52, y: 128, w: 896, h: 104 };
    if (id === "flow") pos[id] = { x: 52, y: 290, w: 896, h: 64 };
    if (id === "db") pos[id] = { x: 52, y: 406, w: 896, h: 64 };
  });
  return pos;
}

// Today: every line is a person moving data by hand
export const HANDOFFS = [["mail", "xls", "copy"], ["wa", "xls", "re-type"], ["drive", "acct", "download, upload"], ["xls", "acct", "re-key"], ["cal", "xls", "check"], ["sign", "xls", "log"], ["pay", "acct", "reconcile"], ["crm", "mail", "look up"], ["wa", "drive", "save"]];

// With one platform: data flows down through the layers and out to the connectors
export const PIPES = [
  ...[0, 1, 2, 3].map((i) => [`screen-${i}`, "orch"]),
  ["orch", "flow"],
  ["flow", "db"],
  ...TOOLS.map(([id]) => ["db", id]),
];

export const ORCH_CHIPS = ["Agents", "Rules", "Approvals", "Audit log"];
