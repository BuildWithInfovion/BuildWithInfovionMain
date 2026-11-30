// Unified platform pages: one database, the screens people use, a workflow engine, connectors to the
// tools a business keeps, and an AI orchestration layer with human approvals. Rendered by
// pages/company/PlatformPage.jsx. Prices are Infovion's indicative 2026 ranges, kept in step with
// the custom software, ERP and AI agent ranges in Data/services.js. The interface pictures on these
// pages use sample data and say so; Infovion makes no claim of past platform clients here.

const RANGES = [
  ["Discovery and process map", "₹50,000 – 1.5 lakh · $600 – 1,800"],
  ["Foundation: one database, logins and the first workflows live", "₹4 – 10 lakh · $5,000 – 12,000"],
  ["Full platform with portals, integrations and the AI layer", "₹10 lakh and above · $12,000 and above"],
  ["Retained product team after launch", "From ₹1.5 lakh a month · from $1,800 a month"],
];
const DRIVERS = ["How many tools the platform replaces or connects", "Number of user roles, and whether clients get a portal", "Which steps the AI layer handles, and the approvals around them", "Data to migrate from spreadsheets and old systems", "Hosting and security requirements"];

const STAGES = [
  ["Discovery", "2–4 weeks", "We sit with the people who do the work, map every tool, sheet and hand-off, and agree which workflows move first. You get a written process map, data model and plan, whether or not you build with us."],
  ["Foundation", "6–10 weeks", "One database, logins and roles, the connectors that matter most, and the first one or two workflows live for real users."],
  ["Module releases", "every 2 weeks", "Further workflows, the client portal, reports and mobile screens, released fortnightly so the team uses each part as it lands."],
  ["AI layer", "on proven workflows", "Agents take over routine steps only once a workflow runs well by hand, with approval gates and an audit log from day one."],
  ["Run and improve", "monthly", "A retained team for support, changes and new automations, with response times written into the agreement."],
];

const LAYERS = [
  ["The screens people use", "A staff web app for each role, a client portal for documents, approvals and status, mobile screens for people in the field, and WhatsApp or email for clients who will not log in."],
  ["AI orchestration layer", "Agents that read documents and emails, draft replies and reports, update records and move work along, using the platform's own data. Rules decide what an agent may do alone; anything that leaves the firm, costs money or changes a client record waits for a named person to approve it, and every step is logged. Models can be Claude, GPT or an open model hosted privately, chosen per task."],
  ["Workflow engine", "Onboarding, recurring work, reviews, reminders, escalations and billing as defined steps with owners and due dates, so nothing depends on someone remembering."],
  ["One database", "Clients, contacts, work, documents, time and money in one place, with role-based access, audit history and backups, hosted in your own cloud account."],
  ["Connectors to the tools you keep", "Xero, QuickBooks, Tally and Zoho Books; Gmail, Outlook and Microsoft 365; Google Drive and SharePoint; WhatsApp Business API; Stripe and Razorpay; e-signature; bank statement imports; HL7 and FHIR for health systems; machine and sensor data for factories."],
];

const READ_PLATFORM = [
  ["/blog/ai-orchestration-layer-explained", "What an AI orchestration layer is", "A plain-English guide for business owners."],
  ["/blog/unified-platform-for-accounting-firms", "One platform for an accounting firm", "Where the hours go, and what to automate first."],
  ["/blog/technology-partner-for-long-term-software-projects", "Choosing a partner for a long build", "Contracts, team, ownership and red flags."],
  ["/ai-automation-roi-calculator", "AI automation ROI calculator", "Estimate the hours and cost a workflow saves."],
];

export const PLATFORMS = [
  {
    slug: "unified-business-platform",
    console: { initial: "accounting" },
    nav: "Unified platforms",
    trail: "Unified business platform",
    kicker: "Unified platforms with AI orchestration",
    title: "Unified Business Platform & AI Orchestration Layer | Infovion",
    description: "One platform for your business: clients, work, documents and billing in one database, linked to your tools, with an AI orchestration layer and approvals.",
    h1: "A unified platform for your business, with an AI orchestration layer",
    sub: "For accounting and CA firms, clinics, manufacturers and service businesses whose work is spread across spreadsheets, email, WhatsApp and a dozen apps. We build one platform on one database, connect the tools you keep, and add AI that does the routine steps under your rules.",
    answerQ: "What is a unified business platform?",
    answer: "A unified business platform is one system where a business's clients, work, documents and money live in a single database, with the screens each role needs, workflows that move work along, connectors to the tools the business keeps, and an AI orchestration layer that carries out routine steps and asks a person to approve anything that matters. Infovion Technologies, a software development company in India, designs and builds these platforms for firms in India and abroad: discovery from ₹50,000 ($600), a first working foundation typically ₹4–10 lakh ($5,000–12,000), delivered in fortnightly releases with the code, data and cloud accounts in the client's name.",
    whyTitle: "Why businesses are moving everything into one platform",
    why: [
      ["Data is typed more than once", "The same client details go into a spreadsheet, the accounting system, an email and a WhatsApp group. Every copy is staff time and a chance of error."],
      ["No one sees the whole client", "Status lives in people's heads and inboxes. When someone is on leave, work stops or gets done twice."],
      ["Onboarding runs on email chains", "Documents arrive in pieces, reminders are manual, and new clients wait weeks for work that should take days."],
      ["AI tools cannot reach the work", "A chatbot in a browser tab does not know your clients or your process. AI saves real hours only when it sits inside the workflow, on your own data, with rules around it."],
      ["Headcount grows with volume", "When every new client means more manual steps, growth means hiring. A platform lets the same team handle more work."],
    ],
    layersTitle: "The five layers we build",
    stagesTitle: "How a long platform build runs",
    industries: [
      ["Accounting and CA firms", "Client onboarding and KYC, engagement letters, document requests, recurring compliance work, review queues, time and billing, and AI that reads statements and notices.", "/practice-management-software-for-accounting-firms", "Practice platforms for firms"],
      ["Clinics, hospitals and diagnostics", "Referrals, appointments, insurance checks, lab results, billing and patient follow-up in one system, built for DPDP, HIPAA or PDPA as applicable.", "/healthcare-software-development", "Healthcare software"],
      ["Manufacturers", "Orders, inventory, production planning, quality checks and dispatch on one database, with Tally or ERP integration and data from the shop floor.", "/manufacturing-software-development", "Manufacturing software"],
      ["Consultancies, agencies and professional services", "Deals become engagements, with resourcing, timesheets, client reports and invoicing linked, and AI drafting the weekly report.", "/services/erp-crm-development", "ERP and CRM"],
      ["Companies outside India", "A senior team in India for a long build: fixed-price phases, a dedicated team after launch, and overlap with Singapore, the Gulf, the UK and Europe.", "/services/offshore-software-development-india", "Outsourcing to India"],
    ],
    own: ["Source code in your repository from the first week", "The database and cloud accounts in your company's name", "Prompts, agent rules and evaluation data documented and handed over", "No per-user licence fees to us; you pay for hosting and AI usage directly", "Full documentation, so another team could take over"],
    notFor: "If one off-the-shelf product already covers almost everything you do, buy it: it will be cheaper and faster. A custom platform pays off when your work crosses many tools, when your process is what sets you apart, or when per-user licences across several products cost more each year than owning one system. We will tell you which applies in the discovery.",
    ranges: RANGES,
    drivers: DRIVERS,
    reading: READ_PLATFORM,
    faqs: [
      ["What is an AI orchestration layer?", "It is the part of a platform that coordinates AI agents, rules and people. It decides which agent handles a task, gives the agent access only to the data and tools it needs, applies the business's rules, stops for human approval at defined points and records every step. It turns AI from a chat window into a dependable part of the workflow."],
      ["Can you connect the tools we already use instead of replacing them?", "Yes, and that is usually the plan. Accounting systems such as Xero, QuickBooks, Tally and Zoho Books, email, file storage, WhatsApp and payment gateways stay where they are and connect to the platform's database, so people stop copying data between them. We replace a tool only when the platform does its job better."],
      ["How long does it take to build a unified platform?", "Discovery takes two to four weeks. A foundation with one database, logins and the first workflows live takes six to ten weeks. Further modules follow every two weeks. Most platforms are in daily use within three months and keep growing after that."],
      ["How much does a unified business platform cost?", "Indicatively, discovery costs ₹50,000 to 1.5 lakh ($600 to 1,800), a foundation ₹4 to 10 lakh ($5,000 to 12,000), and a full platform with portals, integrations and the AI layer ₹10 lakh ($12,000) and above. A retained team after launch starts from ₹1.5 lakh ($1,800) a month. Every phase is quoted in writing before it starts."],
      ["Is it safe to let AI agents act on our data?", "Agents only get the data and actions a task needs. Anything that leaves the business, costs money or changes a client record waits for a named person to approve it, and every step is logged. Data stays in your cloud account, and we can use privately hosted models where client confidentiality requires it."],
      ["Will the platform reduce the staff we need?", "It removes the copying, chasing and re-typing that take a large share of many teams' week, so the same people can handle more clients and more valuable work. How that translates into hiring is your decision; we measure the hours each workflow saves so you can see it."],
      ["Do you work with companies outside India, for example in Singapore?", "Yes. We work remotely with companies in Singapore, the Gulf, the UK, Europe, Australia and the US, with invoices in USD, contracts signed online and working hours that overlap most of the Asian and European day."],
      ["Who owns the platform?", "You do. The code is in your repository, the database and cloud accounts are in your company's name, and prompts, agent rules and documentation are handed over. There are no per-user licence fees to us."],
    ],
    cta: ["Plan a unified platform", "Tell us which tools your team uses today and where the copying happens. We reply with questions and a proposal for a paid discovery."],
    waText: "Hello Infovion, I would like to discuss a unified platform for my business.",
    contact: "unified-platform",
  },

  {
    slug: "practice-management-software-for-accounting-firms",
    console: { only: "accounting" },
    nav: "Accounting & CA firms",
    trail: "Practice platforms for accounting firms",
    parent: ["Unified business platform", "/unified-business-platform"],
    kicker: "For accounting and CA firms",
    title: "Practice Management Software for CA & Accounting Firms | Infovion",
    description: "Custom practice management for CA and accounting firms: client onboarding, document collection, recurring compliance work, billing and AI that reads documents.",
    h1: "Practice management software for CA and accounting firms, built around your practice",
    sub: "Client onboarding, document collection, recurring compliance work, reviews, time and billing in one platform, connected to Tally, Xero, QuickBooks or Zoho Books, with AI that reads statements and notices and drafts the routine work for a person to approve.",
    answerQ: "What is practice management software for an accounting firm?",
    answer: "Practice management software runs the business side of an accounting or CA firm: client onboarding and KYC, engagement letters, document requests, recurring compliance work and deadlines, review queues, time, billing and collections, and a portal for clients. Infovion Technologies builds custom practice platforms for firms in India and abroad that outgrow off-the-shelf tools or want one system instead of several, connected to the accounting software their clients use and with an AI layer that reads documents and drafts routine work under partner approval. A first working foundation typically costs ₹4–10 lakh ($5,000–12,000).",
    whyTitle: "Where a firm's hours go today",
    why: [
      ["Chasing documents", "Bank statements, invoices and IDs arrive by email and WhatsApp, in pieces, after several reminders, and someone files them by hand."],
      ["Copying between tools", "Client details live in a spreadsheet, the accounting software, the billing tool and a deadline tracker, each updated separately."],
      ["Deadlines tracked in sheets", "Recurring returns and filings for hundreds of clients sit in a shared sheet, and a missed row becomes a penalty notice."],
      ["Onboarding that takes weeks", "KYC, the engagement letter, access to the client's ledger and bank feeds are set up by email chains instead of one guided flow."],
      ["Review bottlenecks", "Partners review everything at the end, because no one can see where each job stands until it lands on their desk."],
    ],
    modulesTitle: "What goes into one practice platform",
    modules: [
      ["Client onboarding and KYC", "A guided flow for each new client: identity and company documents, beneficial owners, risk rating, conflict check, and the accounting system and bank feeds connected, with automatic reminders."],
      ["Engagement letters and e-signature", "Letters generated from your templates with the agreed scope and fee, signed online, and the scope turned into recurring work automatically."],
      ["Client portal and document requests", "Clients upload what is asked for against a checklist, see status and approve drafts; WhatsApp and email reminders for those who never log in."],
      ["Compliance calendar and recurring work", "Every client's returns and filings generated from their profile, with owners, due dates, review steps and escalation before a deadline is missed."],
      ["Work, review and quality", "Queues by stage and person, review notes, sign-off by a partner, and an audit trail of who did what."],
      ["Time, billing and collections", "Time captured against jobs, fixed-fee and hourly billing, invoices pushed to your accounting system, and overdue reminders."],
      ["AI document reading", "Bank statements, invoices, payslips and tax notices read and filed, figures extracted for review, and differences flagged, with a person confirming before anything is posted."],
      ["Client success", "A health view of every client: open requests, overdue items, fees, last contact, and prompts for advisory work and renewals."],
    ],
    calendarTitle: "Compliance calendars it can run",
    calendar: [
      ["India", "GSTR-1 and GSTR-3B, TDS returns, advance tax, income tax returns and tax audits, ROC filings such as AOC-4 and MGT-7, and LLP filings"],
      ["Singapore", "GST F5 returns, Estimated Chargeable Income, Form C-S or C, ACRA annual returns, and payroll and CPF submissions"],
      ["United Kingdom", "VAT returns under Making Tax Digital, Self Assessment, Corporation Tax returns, Companies House confirmation statements and accounts, and payroll"],
      ["United States", "Individual and business returns (Forms 1040, 1120, 1120-S and 1065), extensions, quarterly estimated tax and payroll filings"],
      ["UAE", "VAT returns and corporate tax registration and returns"],
    ],
    buyTitle: "Off-the-shelf or custom?",
    buy: [
      ["Off-the-shelf practice software", "Products such as Karbon, TaxDome, Canopy, Jamku or Zoho Practice are quick to start, priced per user each month, and work well when your firm runs close to their model. You adapt your process to the product, and data from other tools still has to be connected or copied."],
      ["A custom practice platform", "Built around how your firm actually works, including services and workflows the products do not cover, with your client portal, your brand and your data in your own cloud. It costs more at the start and pays off for larger or growing firms, firms with unusual services, or those paying for several products that do not talk to each other."],
    ],
    confidentiality: "Client data stays in your cloud account in the region you choose, with role-based access, audit history and encrypted backups. We sign an NDA before discovery, use test data during development wherever possible, and build to the data protection law that applies to your clients: the DPDP Act in India, the PDPA in Singapore, and UK or EU GDPR.",
    ranges: RANGES,
    drivers: ["Number of staff roles and clients", "Whether clients get a portal and mobile access", "Which accounting systems and tools to connect", "How much of document reading and drafting the AI layer handles", "Data to migrate from spreadsheets and existing software"],
    stagesTitle: "How we build it",
    reading: [["/blog/unified-platform-for-accounting-firms", "One platform for an accounting firm", "Where the hours go, and what to automate first."], ["/blog/ai-orchestration-layer-explained", "What an AI orchestration layer is", "A plain-English guide."], ["/unified-business-platform", "Unified business platforms", "The same approach for other industries."], ["/blog/technology-partner-for-long-term-software-projects", "Choosing a partner for a long build", "Contracts, team and ownership."]],
    faqs: [
      ["What is the best practice management software for a CA firm in India?", "For a small firm that runs close to a standard model, an off-the-shelf product is usually the best value. Firms that have grown past that, offer services the products do not cover, or pay for several tools that do not connect are better served by a custom platform built around their practice and connected to Tally, Zoho Books or the other systems their clients use."],
      ["Can the platform work with Tally, Xero, QuickBooks and Zoho Books?", "Yes. The platform connects to the accounting systems your clients use, imports ledgers and transactions for review, and pushes your own invoices to your accounting system, so client and billing data is never typed twice."],
      ["How does the AI handle client documents?", "It reads bank statements, invoices, payslips and tax notices, files them against the right client and job, extracts the figures and flags differences. A person reviews and confirms before anything is posted or sent, and every step is logged."],
      ["Can clients upload documents and approve drafts themselves?", "Yes. Clients get a portal, branded as your firm, with a checklist of what is needed, status of their work and drafts to approve. Those who never log in get WhatsApp or email requests with a secure upload link."],
      ["Is client data kept confidential?", "Data is hosted in your own cloud account in the region you choose, with role-based access, audit history and encrypted backups. We sign an NDA, use test data during development wherever possible, and can use privately hosted AI models so client documents never reach a public AI service."],
      ["How long does it take, and what does it cost?", "A discovery of two to four weeks, then a foundation with onboarding, documents and the compliance calendar live in six to ten weeks, typically ₹4 to 10 lakh ($5,000 to 12,000). Billing, the client portal and AI document reading follow in fortnightly releases."],
      ["Do you build for accounting firms outside India?", "Yes: for firms in Singapore, the UK, the US, the UAE and elsewhere, with their own filing calendars, accounting systems and data protection rules, invoiced in USD and run remotely with overlapping working hours."],
    ],
    cta: ["Plan a practice platform for your firm", "Tell us how many clients and staff you have, the tools you use today and where the time goes. We reply with questions and a proposal for a paid discovery."],
    waText: "Hello Infovion, I run an accounting firm and would like to discuss a practice management platform.",
    contact: "unified-platform",
  },
];

export const PLATFORM_STAGES = STAGES;
export const PLATFORM_LAYERS = LAYERS;
