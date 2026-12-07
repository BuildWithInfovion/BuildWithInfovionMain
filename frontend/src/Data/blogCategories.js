export const CATEGORY_LABEL = {
  security: "Security operations",
  automation: "Workflow automation",
  compliance: "Compliance and data protection",
  platforms: "Unified platforms",
  development: "Software development",
  outsourcing: "Outsourcing to India",
  healthcare: "Healthcare IT",
  jewellery: "Jewellery business",
  government: "Government IT",
  attendance: "Attendance",
  fees: "Fees",
  portals: "Portals",
  admissions: "Admissions",
  operations: "Running a school",
  technology: "Technology",
  company: "Infovion",
};

// Who an article is for decides the call to action under it
const AUDIENCE = { compliance: "compliance", automation: "automation", platforms: "platforms", security: "security", development: "business", outsourcing: "offshore", healthcare: "healthcare", government: "government", jewellery: "jms" };
export const audienceOf = (category) => AUDIENCE[category] ?? "school";

// `parent` is the money page each article links up to, with a descriptive anchor (hub and spoke).
export const CTA = {
  security: { title: "See Cyvion work on your own alerts", body: "Cyvion investigates every alert, shows its evidence and drafts the incident report. Early access, with a demonstration on a call.", to: "/cyvion", label: "See Cyvion" },
  school: { title: "See it working in your own school", body: "Infovion School ERP's free trial opens with sample data in two minutes. No card, no contract.", to: "/free-trial", label: "Start your free trial", parent: ["/school-management-software", "Infovion School ERP: features, portals and pricing"] },
  jms: { title: "Billing, tags, girvi, gold schemes and karigar in one place", body: "Infovion JMS runs the whole jewellery shop, in 10 Indian languages. See it on a free 15-minute demo call, in your language.", to: "/jewellery-management-software", label: "See Infovion JMS" },
  compliance: { title: "Getting your software ready for the DPDP Act?", body: "We review websites, apps and business systems and fix consent, access control, audit logs, retention and breach reporting before the deadline.", to: "/dpdp-compliance", label: "DPDP compliance for software" },
  automation: { title: "Copying data between tools every day?", body: "We build workflow automation with n8n, custom code and AI agents, connected to Tally, CRMs, ERPs and WhatsApp. A single workflow from ₹15,000.", to: "/services/ai-automation", label: "See workflow and AI automation" },
  platforms: { title: "Running the business across too many tools?", body: "We build one platform on one database, connected to the tools you keep, with an AI orchestration layer and human approvals. Discovery from ₹50,000 or $600.", to: "/unified-business-platform", label: "See how a unified platform works" },
  business: { title: "Planning a software project?", body: "Tell us what you want to build — you'll get a clear plan and a fixed quote, usually within 48 hours.", to: "/contact", label: "Get a free quote", parent: ["/services/custom-software-development", "Custom software development services: scope, fixed price and delivery"] },
  offshore: { title: "Outsourcing to India?", body: "Developers from $12 an hour or $900 a month, a fixed price in writing, your code and IP. WhatsApp +91 93091 93613 from any country.", to: "/services/offshore-software-development-india", label: "See prices and how it works" },
  healthcare: { title: "Improving a hospital application?", body: "Start with an audit of accessibility, DPDP readiness and security, then fix what matters most. We reply within one business day.", to: "/healthcare-software-development", label: "Healthcare software services" },
  government: { title: "Planning a portal, app or dashboard?", body: "Share your requirement or tender reference — we respond with an approach note and our documents.", to: "/contact?interest=government", label: "Discuss a requirement", parent: ["/government", "E-governance software for government departments and PSUs"] },
};
