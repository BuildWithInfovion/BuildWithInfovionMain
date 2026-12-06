// The eighteen services grouped into four pillars, for the header menu and the service directory
// on the home page. Names and one-line descriptions come from SERVICE_LINKS (generated from
// Data/services.js), so a renamed service changes everywhere. A service missing from every pillar
// is added to the first, so nothing silently drops out of the menus.
import { SERVICE_LINKS } from "./siteIndex";

const GROUPS = [
  {
    key: "engineering",
    name: "Custom Engineering",
    line: "Web, mobile and SaaS products built to your workflow.",
    slugs: ["custom-software-development", "web-development", "mobile-app-development", "saas-product-development", "ui-ux-design", "ecommerce-development", "vibe-coding-help"],
    extra: [],
  },
  {
    key: "ai",
    name: "AI & Automation",
    line: "Agents, document extraction and workflows wired into your systems.",
    slugs: ["ai-automation", "ai-agent-development", "whatsapp-chatbot-development", "api-integration", "dashboards-mis-reporting"],
    extra: [["/ai-process-automation", "AI process automation for founders and agencies", "Workflow audit, then the routine steps automated with approvals."]],
  },
  {
    key: "enterprise",
    name: "Enterprise & GovTech",
    line: "ERP, security and public-sector systems that pass review.",
    slugs: ["erp-crm-development", "application-security"],
    extra: [
      ["/unified-business-platform", "Unified business platforms", "Scattered tools rebuilt as one platform with an AI orchestration layer."],
      ["/government", "E-governance and government IT", "GIGW 3.0 and WCAG 2.1 AA portals, MIS dashboards, data in India."],
      ["/software-partner-for-government-tenders", "Technology partner for tender bidders", "Technical bid, build to the SRS, acceptance and AMC under your name."],
      ["/healthcare-software-development", "Healthcare software", "HMS, ABDM and FHIR integration, accessibility and DPDP compliance."],
    ],
  },
  {
    key: "cloud",
    name: "Cloud & AMC",
    line: "Hosting, maintenance contracts and developers on demand.",
    slugs: ["cloud-devops", "software-maintenance-support", "on-demand-software-development", "offshore-software-development-india"],
    extra: [],
  },
];

const bySlug = Object.fromEntries(SERVICE_LINKS.map((s) => [s.slug, s]));
const placed = new Set(GROUPS.flatMap((g) => g.slugs));

export const PILLARS = GROUPS.map((g, i) => ({
  key: g.key,
  name: g.name,
  line: g.line,
  items: [
    ...g.slugs.filter((s) => bySlug[s]).map((s) => [`/services/${s}`, bySlug[s].name, bySlug[s].card]),
    ...(i === 0 ? SERVICE_LINKS.filter((s) => !placed.has(s.slug)).map((s) => [`/services/${s.slug}`, s.name, s.card]) : []),
    ...g.extra,
  ],
}));
