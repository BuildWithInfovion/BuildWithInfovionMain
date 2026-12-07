// Grant-funded and tax-incentivised projects for clients outside India: one page per scheme, in the
// SERVICES shape (rendered by pages/company/Services.jsx), plus the hub at GRANT_HUB.
//
// Every scheme fact below was checked against the agency's own page or guidelines on 6-7 December
// 2026 (each page lists its sources). Re-check them before changing `updated`. Rules that limit what
// an overseas supplier can be paid for are stated on the page, not hidden: the UAE credit excludes R&D
// done outside the UAE, the Australian Industry Growth Program caps overseas spend at 10% and is
// paused, and the Irish voucher excludes bespoke development. Never describe Infovion as a
// pre-approved vendor or consultant for any scheme: it is not one.
//
// Local-agency figures in each comparison table are indicative market ranges, labelled as such on the
// page. Infovion figures are its USD price list converted at about S$1.30, £0.76, A$1.52 and €0.87 to
// the dollar (AED is pegged at 3.6725); each quotation fixes the price in the client's currency.

import { IST_HOURS, WHO_WE_SERVE } from "./offshore.js";

const UPDATED = "2026-12-07";
export const GRANT_HUB = "/grant-funded-software-development";
const TRAIL = (name, path) => [["Grant-funded projects", GRANT_HUB], [name, path]];

// What every client receives before submitting a grant application or tax claim
const PACK = (cur, extra = []) => [
  ["Written technical architecture", "Components, data flow, integrations, hosting, security controls and the technology choices behind each, in a document your adviser and assessor can read."],
  [`Fixed-price quotation in ${cur}`, "Itemised by deliverable, with what is included and excluded, so the cost lines can be checked against the scheme's eligible costs."],
  ["Milestone schedule", "Milestones with acceptance criteria and payment points, planned to start after the approval the scheme requires."],
  ["Measurable ROI metrics", "Three to five numbers the project is judged on, with a baseline measured before the build and the same figures reported after go-live."],
  ...extra,
];

const DISCLAIMER = (agencies) => `Grant eligibility and funding approvals are decided solely by the respective government agency (for this page: ${agencies}). Infovion provides fixed-price technical scoping, architecture, and software delivery.`;

const STACK = ["React", "Next.js", "Node.js", "NestJS", "Python", "PostgreSQL", "React Native", "AWS", "Azure", "Google Cloud", "Claude and OpenAI APIs", "Open-weight models (Llama, Qwen, Mistral)"];

const base = (slug, name, extra) => ({
  slug,
  path: `/${slug}`,
  trail: TRAIL(name, `/${slug}`),
  kicker: "Grant-funded projects",
  contactAs: "offshore-software-development-india",
  icon: "Landmark",
  updated: UPDATED,
  stack: STACK,
  related: ["ai-automation", "erp-crm-development", "software-maintenance-support"],
  proof: "school-erp-platform",
  ...extra,
});

export const GRANT_PAGES = [
  // ---------------------------------------------------------------- Singapore: AI automation (EDGE, EIS, WDG(JR+))
  base("singapore-edge-grant-ai-automation", "Singapore: AI automation under EDGE", {
    kicker: "Singapore · EDGE, EIS and WDG(JR+)",
    name: "AI Automation for Singapore Accounting and Corporate Secretarial Firms",
    nav: "Singapore: AI automation (EDGE)",
    noun: "an AI automation project for a Singapore firm",
    ctaTitle: "Scope your AI automation project before you apply",
    waText: "Hello Infovion, I'm in Singapore and planning an AI automation project under the EDGE grant.",
    card: "AI invoice extraction, Xero and QuickBooks reconciliation, client portals and AI workflows for Singapore accounting and corporate secretarial firms, with a scoping pack for EDGE, EIS or WDG(JR+).",
    title: "EDGE Grant AI Automation for Singapore Accounting Firms",
    description: "AI invoice extraction, Xero and QuickBooks reconciliation and client portals for Singapore accounting firms planning EDGE, EIS or WDG(JR+) projects.",
    h1: "AI automation for Singapore accounting and corporate secretarial firms, scoped for EDGE",
    countries: ["Singapore"],
    priceSpec: { currency: "SGD", low: 2600, high: 16000 },
    answerQ: "Can a Singapore SME hire an overseas development partner for an EDGE grant project?",
    answer: "Yes, for activities without a pre-approved vendor list. Enterprise Singapore's EDGE grant, which replaced EDG, MRA and PSG on 30 September 2026, lets a company bring its own vendor for custom and integrated projects, and Enterprise Singapore assesses whether each vendor and cost qualifies. Single-function solutions must come from IMDA's pre-approved list. Infovion Technologies, a software engineering company in Pune, India, prepares the fixed-price scope and quotation that the company attaches to its own application on the Business Grants Portal.",
    intro: "Accounting and corporate secretarial firms in Singapore spend hours every week on the same work: retyping invoices, matching bank lines in Xero or QuickBooks, chasing clients for documents and tracking ACRA and IRAS deadlines. Infovion builds the automation that removes that work, and prepares a scope and quotation clear enough to support an EDGE application.",
    build: [
      ["AI invoice and receipt extraction", "Supplier invoices, receipts and bank statements read by AI into structured data, checked against rules, and posted to Xero, QuickBooks Online or TallyPrime after a person approves."],
      ["Bank and ledger reconciliation", "Bank feeds matched to ledger entries by rules, with AI suggestions for the remainder and exceptions queued for review with the source document attached."],
      ["Client portals", "A portal where clients upload documents, answer queries, sign engagement letters and see filing status, replacing email threads and WhatsApp reminders."],
      ["Corporate secretarial workflows", "AGM and annual return reminders, ACRA filing checklists, register maintenance, and ECI and Form C-S calendars tracked for each client entity."],
      ["AI orchestration with approvals", "AI agents that draft, classify and route work, with human approval on anything that posts, files or pays, and an audit log of every step."],
      ["Grant-ready scoping pack", "Architecture, fixed quotation in SGD, milestone schedule and ROI metrics, prepared before the application."],
    ],
    grant: {
      answers: [
        ["How much of an AI automation project can the EDGE grant cover?", "The EDGE grant covers up to 70% of qualifying costs for Singapore SMEs and up to 50% for larger companies, depending on the activity, within an annual cap of S$100,000 per company. Enterprise Singapore decides the support level for each application. The grant is paid as a reimbursement after the project is completed and fully paid."],
        ["What does Infovion provide before a Singapore firm submits a grant application?", "Infovion provides a written technical architecture, an itemised fixed-price quotation in Singapore dollars, a milestone schedule and the ROI metrics the project will be measured on, usually within two business days of a scoping call. The firm attaches these documents to its own application on the Business Grants Portal; Infovion does not apply on the firm's behalf."],
        ["Which accounting workflows give the fastest return from AI automation?", "Invoice and receipt capture, bank reconciliation and client document collection usually give Singapore accounting firms the fastest return, because the same task repeats for every client every month. Infovion measures the baseline first, such as minutes per invoice, unreconciled items at month end and days to close, then reports the same figures after go-live."],
      ],
      compare: {
        title: "Local agency cost and Infovion fixed-price delivery (SGD)",
        rows: [
          ["Senior engineer, per day", "S$800 – 1,500", "S$130 – 260"],
          ["AI invoice extraction and reconciliation, first workflow live", "S$25,000 – 60,000", "S$2,600 – 9,000"],
          ["Client portal with document requests and filing status", "S$30,000 – 80,000", "S$6,500 – 16,000"],
          ["What a S$30,000 project budget covers", "Usually one workflow or a prototype", "Extraction, reconciliation and a client portal, in phases"],
          ["Source code and IP", "Depends on the contract", "100% assigned to you on payment"],
        ],
        note: "Local figures are indicative ranges for established Singapore agencies in 2026; ask local agencies for quotes to compare. Infovion figures are its 2026 fixed-price ranges, converted from US dollars at about S$1.30; each quotation is fixed in SGD. Whether a grant covers any of these costs is decided by Enterprise Singapore.",
      },
      pack: PACK("Singapore dollars", [["Grant portal details", "Vendor details and an itemised cost breakdown in the form the Business Grants Portal asks for, and completion documents and invoices for the claim."]]),
      overlap: [["Singapore", "9 am – 6 pm SGT", "11:30 am – 12:30 am SGT", "11:30 am to the end of your working day"], ["Kuala Lumpur", "9 am – 6 pm MYT", "11:30 am – 12:30 am MYT", "11:30 am to the end of your working day"]],
      disclaimer: DISCLAIMER("Enterprise Singapore for EDGE, Workforce Singapore for WDG(JR+) and IRAS for the Enterprise Innovation Scheme"),
    },
    explain: [
      ["Three Singapore schemes, and how each treats an outside vendor (December 2026)", null, [
        "EDGE grant (Enterprise Singapore): EDG, MRA and PSG stopped taking applications on 29 September 2026, and EDGE took their place from 30 September 2026. Support is up to 70% of qualifying costs for SMEs and up to 50% for larger companies, depending on the activity, within S$100,000 of grant support per company per year",
        "Custom and integrated systems under EDGE use the own-vendor route, which Enterprise Singapore assesses case by case; single-function digital solutions must be pre-approved and listed on IMDA's SMEs Go Digital platform. Infovion is not on that list, so a packaged accounting tool should come from a listed vendor",
        "Enterprise Innovation Scheme (IRAS): Budget 2026 added AI expenditure as a qualifying activity under the scheme, which provides 400% tax deductions, for Years of Assessment 2027 and 2028, capped at S$50,000 per Year of Assessment. IRAS defines which AI costs qualify; confirm with your tax adviser before relying on the deduction",
        "SkillsFuture Workforce Development Grant (Job Redesign+), WDG(JR+): part of the Enterprise Workforce Transformation Package, supporting up to 70% of job redesign project costs, capped at S$150,000 per enterprise. Job redesign is led by a pre-approved WDG(JR+) consultant; Infovion is not one, and builds the workflow technology the redesign specifies where the scheme allows",
      ]],
      ["Measurable ROI metrics agreed before the build", null, [
        "Minutes of staff time per invoice or receipt, before and after",
        "Unreconciled bank items at month end",
        "Working days from period end to closed books",
        "Outstanding document requests per client, and days to collect them",
        "Filing deadlines missed or extended",
      ]],
      ["Who we work with", WHO_WE_SERVE],
    ],
    sources: [
      ["Enterprise Singapore: EDGE grant", "https://www.enterprisesg.gov.sg/financial-support/edge-grant"],
      ["Enterprise Singapore: EDGE grant FAQs", "https://www.enterprisesg.gov.sg/resources/all-faqs/edge-grant"],
      ["Enterprise Singapore: single-function solutions under EDGE", "https://www.enterprisesg.gov.sg/financial-support/edge-grant/automation-and-digitalisation/single-function-solutions"],
      ["Singapore Budget 2026: harness AI as a strategic advantage", "https://www.singaporebudget.gov.sg/budget-speech/budget-statement/c-harness-ai-as-a-strategic-advantage"],
      ["Workforce Singapore: Enterprise Workforce Transformation Package factsheet", "https://www.wsg.gov.sg/home/media-room/media-releases-speeches/factsheet-on-enterprise-workforce-transformation-package-(ewtp)"],
    ],
    deliverables: ["Written architecture, fixed quotation in SGD, milestones and ROI metrics", "Mutual NDA and IP assignment", "Code in your repository from day one", "Calls inside your working day", "Completion documents for your claim", "Documentation and handover, or an ongoing AMC"],
    fit: ["Accounting and bookkeeping firms", "Corporate secretarial firms", "Tax and advisory practices", "SMEs with a finance team keying invoices by hand", "Firms consolidating tools into one platform"],
    cost: { title: "Typical project budgets (SGD)", sub: "Infovion's indicative prices for 2026, before any grant, converted from US dollars at about S$1.30. Every project gets its own written quotation in SGD after a first call.", ranges: [["AI workflow automation (one workflow, first release)", "S$2,600 – 9,000"], ["Client portal or practice platform, first phase", "S$6,500 – 16,000"], ["Dedicated full-time developer", "S$1,200 – 2,350 a month"], ["Maintenance (AMC)", "From S$200 a month"]], drivers: ["Number of document types and accounting systems", "Volume of invoices and clients", "Approval steps and user roles", "Data to migrate from existing tools"], timeline: "A scope and quotation within two business days; a first workflow typically goes live in six to ten weeks." },
    faqs: [
      ["Did EDGE replace the Productivity Solutions Grant for accounting software?", "Yes. PSG, EDG and MRA stopped taking applications on 29 September 2026 and EDGE took their place from 30 September 2026. Pre-approved single-function solutions, such as packaged accounting tools, now sit under EDGE's automation and digitalisation area and must come from IMDA-listed vendors."],
      ["How much does AI invoice automation cost for a Singapore accounting firm?", "With Infovion, a first production workflow for invoice extraction and reconciliation typically costs S$2,600 to S$9,000, and a client portal S$6,500 to S$16,000, quoted at a fixed price in SGD before work starts."],
      ["Does the 400% EIS deduction cover AI automation built by an overseas company?", "Budget 2026 added AI expenditure to the Enterprise Innovation Scheme for YA 2027 and YA 2028, capped at S$50,000 per Year of Assessment. IRAS defines which AI costs qualify and whether the vendor's location matters, so confirm the treatment with your tax adviser or IRAS before you sign."],
      ["Is Infovion a pre-approved PSG vendor or WDG(JR+) consultant?", "No. Infovion is not on IMDA's pre-approved solutions list and is not a WDG(JR+) job redesign consultant. Infovion builds custom AI automation and integrations, and works alongside the consultant or vendor the firm has chosen."],
      ["Can the AI read ACRA business profiles and IRAS notices?", "Yes. Extraction is configured and tested on the firm's own document types, including ACRA business profiles, IRAS notices of assessment, bank statements and supplier invoices, with a person approving anything posted to the ledger."],
      ["Where is client data stored?", "In the firm's own cloud account, in an AWS, Azure or Google Cloud region in Singapore if preferred. Infovion signs PDPA transfer clauses and a data processing agreement, and works on test data where real client data is not needed."],
    ],
    reading: [[GRANT_HUB, "All grant-funded project pages", "Singapore, the UK, Australia, Ireland and the UAE compared."], ["/edge-grant-singapore", "EDGE grant: integrated ERP and digitalisation", "Integrated enterprise systems through EDGE's own-vendor route."], ["/practice-management-software-for-accounting-firms", "Practice platforms for accounting firms", "Onboarding, documents, filings and billing in one system."], ["/solutions/ai-invoice-processing-tally", "Blueprint: AI invoice processing", "Invoices read by AI and posted after approval."], ["/offshore-software-development-singapore", "Software development for Singapore companies", "SGT overlap, prices and PDPA terms."]],
    related: ["ai-automation", "ai-agent-development", "api-integration"],
    scheme: { country: "Singapore", name: "EDGE grant, EIS (AI) and WDG(JR+)", support: "EDGE: up to 70% (SMEs), S$100,000 a year; EIS: 400% deduction on AI spend up to S$50,000 (YA 2027–28)", overseas: "EDGE own-vendor route assessed by Enterprise Singapore; single-function solutions need an IMDA-listed vendor", status: "Open" },
  }),

  // ---------------------------------------------------------------- Singapore: integrated ERP (existing page, 6 Dec 2026)
  base("edge-grant-singapore", "Singapore: EDGE integrated ERP", {
    kicker: "Singapore · EDGE grant",
    updated: "2026-12-07",
    name: "EDGE Grant Integrated ERP and Digitalisation Projects for Singapore Companies",
    nav: "Singapore: integrated ERP (EDGE)",
    noun: "an EDGE grant digitalisation project",
    ctaTitle: "Scope your EDGE grant digitalisation project",
    waText: "Hello Infovion, I'm in Singapore and planning a digitalisation project under the EDGE grant.",
    card: "Integrated ERP, unified platforms and Singapore integrations for companies planning EDGE (formerly PSG and EDG) projects: itemised scope and quotation for your application.",
    title: "EDGE Grant ERP and Integrated Systems for Singapore SMEs",
    description: "Integrated ERP, unified platforms and Singapore integrations for companies planning a project under the EDGE grant (formerly PSG and EDG): scope and quotation.",
    h1: "EDGE grant integrated ERP and digitalisation projects for Singapore companies",
    countries: ["Singapore"],
    priceSpec: { currency: "SGD", low: 2600, high: 16000 },
    answerQ: "What is Singapore's EDGE grant, and can Infovion be the technology partner for an EDGE-funded project?",
    answer: "EDGE is Enterprise Singapore's business grant, launched on 30 September 2026, which brings the former Enterprise Development Grant (EDG), Market Readiness Assistance (MRA) and Productivity Solutions Grant (PSG) into one grant covering activities such as automation and digitalisation. Support is up to 70% of qualifying costs for SMEs and up to 50% for larger companies, depending on the activity, within an annual cap of S$100,000 per company. The company applies itself on the Business Grants Portal before the project starts; vendors cannot apply. Infovion Technologies, a software development company in India, scopes and builds custom digitalisation projects (integrated ERP, AI automation, unified platforms and integrations) and prepares the itemised scope and quotation a company attaches to its application. Infovion is not a pre-approved PSG or EDGE solution vendor, and Enterprise Singapore decides whether a vendor qualifies for each activity. Contact: WhatsApp +91 93091 93613 or contact@infovion.in.",
    intro: "Singapore companies digitalising operations ask us two things: build the system the business actually needs, and give us a scope and quotation clear enough to support an EDGE application. We do both, and we are plain about what the grant decides and what it does not.",
    build: [
      ["Integrated enterprise systems", "ERP covering at least three core functions, such as sales, inventory, purchasing, finance and HR, built around your process and connected to Xero or QuickBooks, for the EDGE route that lets a company bring its own vendor."],
      ["AI automation in your workflows", "Document reading, approvals, reconciliation and reporting automated with AI, with a person approving what matters and an audit log of every step."],
      ["Unified platforms", "Scattered spreadsheets, email, WhatsApp and point tools replaced by one database, a client portal, workflows and an AI orchestration layer."],
      ["Singapore integrations", "Xero and QuickBooks, Stripe, HitPay and PayNow QR, InvoiceNow (Peppol) e-invoicing, and Singpass and Myinfo login through your organisation's onboarding."],
      ["Grant-ready scope and quotation", "An itemised scope, deliverables, milestones and cost breakdown your team can attach to its application, and completion documents for your claim."],
      ["Maintenance after go-live", "Fixes, updates and small changes under an annual maintenance contract, so the system keeps working after the grant period ends."],
    ],
    grant: {
      answers: [
        ["Can a custom ERP be funded under EDGE's integrated enterprise systems route?", "Yes, through the own-vendor route. EDGE offers integrated enterprise systems either as pre-approved packages or through a vendor the company chooses, and the own-vendor route takes longer to assess. Enterprise Singapore decides whether the vendor and each cost qualify. Integrated enterprise systems share a S$30,000 sub-cap with single-function solutions and pre-scoped equipment."],
      ],
      compare: {
        title: "Local agency cost and Infovion fixed-price delivery (SGD)",
        rows: [
          ["Senior engineer, per day", "S$800 – 1,500", "S$130 – 260"],
          ["Integrated ERP, first phase (three core functions)", "S$40,000 – 120,000", "S$6,500 – 16,000"],
          ["InvoiceNow (Peppol) and Xero integration", "S$10,000 – 30,000", "S$2,600 – 6,500"],
          ["What the S$30,000 sub-cap, at 70% support, helps fund", "Part of one module", "A three-function ERP first phase with integrations"],
          ["Source code and IP", "Depends on the contract", "100% assigned to you on payment"],
        ],
        note: "Local figures are indicative ranges for established Singapore agencies in 2026; ask local agencies for quotes to compare. Infovion figures are its 2026 fixed-price ranges, converted from US dollars at about S$1.30; each quotation is fixed in SGD. Whether a grant covers any of these costs is decided by Enterprise Singapore.",
      },
      pack: PACK("Singapore dollars", [["Grant portal details", "Vendor details and an itemised cost breakdown in the form the Business Grants Portal asks for, and completion documents and invoices for the claim."]]),
      overlap: [["Singapore", "9 am – 6 pm SGT", "11:30 am – 12:30 am SGT", "11:30 am to the end of your working day"]],
      disclaimer: DISCLAIMER("Enterprise Singapore"),
    },
    explain: [
      ["EDGE in brief (as of December 2026)", null, ["EDGE launched on 30 September 2026; the EDG, MRA and PSG grants stopped taking applications on 29 September 2026", "It covers business areas including automation and digitalisation, business strategy, financial management, innovation, internationalisation, standards and sustainability", "Applicants must be registered in Singapore with at least 30% shareholding by Singapore citizens or permanent residents", "SMEs (group annual turnover up to S$100 million or up to 200 employees) can receive up to 70% of qualifying costs, larger companies up to 50%; the rate depends on the activity", "Each company has an annual cap of S$100,000 (1 April to 31 March), with a sub-cap of S$30,000 for single-function digital solutions, integrated enterprise systems and pre-scoped equipment", "The company applies on the Business Grants Portal; vendors and consultants cannot apply for it", "Work must not start before the application; the grant is paid as a reimbursement after the project is completed and fully paid"]],
      ["Where Infovion fits, and where it does not", null, ["Custom and integrated systems: for integrated enterprise systems EDGE offers a pre-approved package route and an 'own vendor' route, which takes longer to assess; custom builds go through the own-vendor route", "Single-function digital solutions must be pre-approved and listed on IMDA's SMEs Go Digital platform; Infovion is not on that list, so for those use a listed vendor", "Enterprise Singapore assesses each application and decides whether a vendor and its costs qualify; we do not promise approval or a support rate", "Suppliers must have no relationship with the applicant company"]],
      ["How a project runs", null, ["A call to understand your process and what the grant activity requires", "An itemised scope, milestones and fixed quotation within two business days", "Your team applies on the Business Grants Portal with the scope and quotation attached", "Work starts once you are ready, usually after the Letter of Offer", "Delivery in milestones with a staging link every two weeks, code in your repository", "Completion documents and invoices for your claim, then maintenance if you want it"]],
      ["Who we work with", WHO_WE_SERVE],
    ],
    sources: [["Enterprise Singapore: EDGE grant", "https://www.enterprisesg.gov.sg/financial-support/edge-grant"], ["Enterprise Singapore: EDGE grant FAQs", "https://www.enterprisesg.gov.sg/resources/all-faqs/edge-grant"], ["Enterprise Singapore: single-function solutions under EDGE", "https://www.enterprisesg.gov.sg/financial-support/edge-grant/automation-and-digitalisation/single-function-solutions"]],
    deliverables: ["Itemised scope, milestones and fixed quotation", "Mutual NDA and IP assignment", "Code in your repository from day one", "Calls inside your working day", "Completion documents for your claim", "Documentation and handover, or an ongoing AMC"],
    fit: ["Singapore SMEs moving from spreadsheets to one integrated system", "Accounting and professional firms consolidating tools into one platform", "Distributors and manufacturers that need ERP with inventory and finance", "Companies adding AI automation to an existing workflow", "Firms whose earlier PSG solution no longer fits"],
    cost: { title: "Typical project budgets", sub: "Infovion's indicative prices for 2026, before any grant, quoted in SGD or USD. Every project gets its own written quotation after a first call; the grant amount, if any, is decided by Enterprise Singapore.", ranges: [["Integrated ERP or unified platform, first phase", "S$6,500 – 16,000 ($5,000 – 12,000)"], ["AI automation of one workflow", "S$2,600 – 9,000 ($2,000 – 7,000)"], ["Web app or portal, fixed price", "S$2,600 – 10,400 ($2,000 – 8,000)"], ["Maintenance (AMC)", "From S$200 ($150) a month"]], drivers: ["Number of business functions covered", "Integrations with accounting, payments and e-invoicing", "Data to migrate from existing tools", "Users, roles and approval steps"], timeline: "A scope and quotation within two business days; a first phase typically runs eight to twelve weeks." },
    faqs: [
      ["What is the EDGE grant?", "EDGE is Enterprise Singapore's business grant, launched on 30 September 2026. It brings the former EDG, MRA and PSG grants into one grant covering more than 150 activities across business areas such as automation and digitalisation, internationalisation and sustainability."],
      ["Did EDGE replace PSG and EDG?", "Yes. EDG, MRA and PSG stopped taking applications on 29 September 2026, and EDGE took their place on 30 September 2026. Digital solutions that were supported under PSG now come under EDGE's automation and digitalisation area."],
      ["How much does the EDGE grant cover?", "Up to 70% of qualifying costs for SMEs and up to 50% for larger companies, depending on the activity, within an annual cap of S$100,000 per company and a S$30,000 sub-cap for single-function digital solutions, integrated enterprise systems and pre-scoped equipment. Check the current rates on Enterprise Singapore's site."],
      ["Can a software company in India be the vendor for an EDGE project?", "For activities without a pre-approved list, the business may engage a vendor of its choice, and EDGE has an own-vendor route for integrated enterprise systems. Whether a particular vendor and its costs qualify is decided by Enterprise Singapore when it assesses the application, so check the activity's requirements on the Business Grants Portal or with an Enterprise Singapore adviser before you commit."],
      ["Is Infovion a pre-approved EDGE or PSG vendor?", "No. Infovion is not listed on IMDA's SMEs Go Digital platform. If you want a pre-approved single-function solution, use a listed vendor; we build custom and integrated systems and can connect them to the tools you already use."],
      ["Can the project start before the grant is approved?", "Work must not start before the application is submitted, and the grant is paid after the project is completed and fully paid. Most companies sign and start after receiving the Letter of Offer, which is how we plan the timeline."],
      ["How do I contact Infovion from Singapore?", "WhatsApp +91 93091 93613, call +91 91563 02024, or email contact@infovion.in. Singapore is 2½ hours ahead of India and our working day runs 11:30 am to 12:30 am Singapore time."],
    ],
    reading: [[GRANT_HUB, "All grant-funded project pages", "Singapore, the UK, Australia, Ireland and the UAE compared."], ["/singapore-edge-grant-ai-automation", "EDGE grant: AI automation for accounting firms", "Invoice extraction, reconciliation, client portals; EIS and WDG(JR+)."], ["/offshore-software-development-singapore", "Software development for Singapore companies", "SGT overlap, USD prices, PDPA terms."], ["/unified-business-platform", "Unified business platforms", "One database, workflows and an AI orchestration layer."], ["/services/erp-crm-development", "ERP and CRM development", "Inventory, purchase, sales, finance and HR."]],
    related: ["erp-crm-development", "ai-automation", "api-integration"],
    scheme: { country: "Singapore", name: "EDGE grant: integrated enterprise systems", support: "Up to 70% (SMEs); S$30,000 sub-cap within S$100,000 a year", overseas: "Own-vendor route assessed by Enterprise Singapore", status: "Open" },
  }),

  // ---------------------------------------------------------------- United Kingdom: Made Smarter Adoption
  base("uk-made-smarter-manufacturing-erp", "UK: Made Smarter manufacturing ERP", {
    kicker: "United Kingdom · Made Smarter",
    name: "Shop-Floor ERP for UK Manufacturers Using Made Smarter Adoption",
    nav: "UK: Made Smarter ERP",
    noun: "a Made Smarter manufacturing software project",
    ctaTitle: "Get a fixed-price quotation for your Made Smarter project",
    waText: "Hello Infovion, I'm a UK manufacturer planning a Made Smarter project.",
    card: "Custom shop-floor ERP, inventory and production tracking, machine data capture and spreadsheet replacement for SME manufacturers in England, with a fixed quotation in GBP for the Made Smarter adviser and panel.",
    title: "Made Smarter Grant ERP for UK Manufacturers, Fixed Price",
    description: "Shop-floor ERP, production tracking and machine data capture for SME manufacturers in England using Made Smarter, at a fixed price in GBP with full IP.",
    h1: "Shop-floor ERP and production tracking for UK manufacturers using Made Smarter",
    countries: ["United Kingdom"],
    priceSpec: { currency: "GBP", low: 900, high: 9200 },
    answerQ: "How much does a Made Smarter ERP project cost with an offshore engineering partner?",
    answer: "With Infovion Technologies, a software engineering company in Pune, India, a first-phase shop-floor ERP covering stock, works orders and production tracking typically costs £3,800 to £9,200 at a fixed price in pounds sterling. Made Smarter Adoption offers SME manufacturers in England match-funded grants of up to £20,000 for hardware and software, with up to 50% match funding for technology implementation. The regional Made Smarter panel decides each grant.",
    intro: "Manufacturers in England replacing spreadsheets, whiteboards and paper job cards need two things: a system that fits how the shop floor really runs, and a supplier whose quotation stands up in front of a Made Smarter panel. Infovion builds the system and prepares the quotation.",
    build: [
      ["Custom shop-floor ERP", "Works orders, routings, bills of materials, stock, purchasing and dispatch built around your process, connected to Xero or Sage."],
      ["Inventory and production tracking", "Barcode or QR scanning at each stage, live work in progress, scrap and rework recorded at source, and traceability by batch or serial number."],
      ["Machine data capture (IIoT)", "Cycle counts, run and stop states and alarms from PLCs and sensors over OPC UA, MQTT or Modbus, shown as OEE and downtime dashboards."],
      ["Spreadsheet replacement", "Excel trackers migrated into one database with role-based access, audit history and reports that do not break when a formula is overwritten."],
      ["Industrial cybersecurity basics", "Shop-floor devices separated from office systems, least-privilege accounts and logged access; industrial cybersecurity is one of the technology areas Made Smarter lists."],
      ["Grant-ready scoping pack", "Architecture, fixed quotation in GBP, milestones and ROI metrics for your Made Smarter technology adviser and panel."],
    ],
    grant: {
      answers: [
        ["Can an English manufacturer use Made Smarter funding for custom ERP software?", "Made Smarter Adoption funds hardware and software for technology projects at SME manufacturers in England, in areas including data and systems integration and industrial IoT, which cover custom shop-floor systems. A Made Smarter technology adviser scopes each project, and an independent regional panel decides the grant. Infovion provides the fixed-price quotation and architecture the adviser reviews."],
        ["How long does a first-phase shop-floor ERP take to deliver?", "A first-phase shop-floor ERP from Infovion, covering stock, works orders and production tracking for one site, typically takes eight to twelve weeks from signed scope to go-live. Releases reach a staging link every two weeks, so the production manager tests real screens throughout. Machine data capture is usually added as a second phase."],
      ],
      compare: {
        title: "Local agency cost and Infovion fixed-price delivery (GBP)",
        rows: [
          ["Senior engineer, per day", "£500 – 900", "£75 – 150"],
          ["Shop-floor ERP, first phase (stock, works orders, tracking)", "£30,000 – 90,000", "£3,800 – 9,200"],
          ["Machine monitoring and OEE dashboard, one line", "£10,000 – 30,000", "£900 – 2,800 plus sensors"],
          ["What a £40,000 project (with a £20,000 grant) covers", "Usually one system or a pilot", "ERP first phase, machine data and dashboards across lines, in phases"],
          ["Source code and IP", "Depends on the contract", "100% assigned to you on payment"],
        ],
        note: "Local figures are indicative ranges for established UK software agencies in 2026; ask local suppliers for quotes to compare. Infovion figures are its 2026 fixed-price ranges, converted from US dollars at about £0.76; each quotation is fixed in GBP. Whether a grant covers any of these costs is decided by the regional Made Smarter panel.",
      },
      pack: PACK("pounds sterling", [["Supplier details for the adviser", "Company registration, references and the quotation format your Made Smarter technology adviser asks for."]]),
      overlap: [["London, Manchester, Birmingham (winter, GMT)", "9 am – 5:30 pm GMT", "3:30 am – 4:30 pm GMT", "9 am – 4:30 pm"], ["UK summer (BST)", "9 am – 5:30 pm BST", "4:30 am – 5:30 pm BST", "Your whole working day"]],
      disclaimer: DISCLAIMER("Made Smarter and its regional programmes, and HMRC for tax reliefs"),
    },
    explain: [
      ["Made Smarter Adoption in brief (as of December 2026)", null, [
        "Open to small and medium-sized manufacturing and engineering businesses with manufacturing premises in England: 249 employees or fewer, and turnover under £36 million or a balance sheet under £18 million",
        "Run through regional programmes in the North East, North West, Yorkshire and the Humber, East Midlands, West Midlands, South East, South West, East of England and London; a significant part of operations must be in the region",
        "Match-funded grants of up to £20,000 for hardware and software, with up to 50% match funding for technology implementation; availability and funding vary by region",
        "Technology areas include data and systems integration, industrial IoT sensors, robotics and process control automation, AI and industrial cybersecurity",
        "A specialist technology adviser scopes the project and supports the application; an independent panel decides, and the funding level follows a points rating",
        "Made Smarter strongly recommends a digital strategy workshop before grant funding; advice, workshops and roadmaps are fully funded",
      ]],
      ["Using a supplier outside the UK", null, [
        "Made Smarter's FAQs let a business continue with a technology supplier it already trusts, and its Technology Providers Directory is optional",
        "Made Smarter's published pages do not state a rule on supplier location; confirm with your regional adviser that an overseas supplier's costs are eligible before you apply",
        "HMRC R&D relief: for accounting periods beginning on or after 1 April 2024, R&D contracted to overseas suppliers generally does not qualify, so do not plan on R&D relief for Infovion's work",
        "Capital spending on software can qualify for capital allowances such as the Annual Investment Allowance; your accountant confirms the treatment",
      ]],
      ["Measurable ROI metrics agreed before the build", null, ["OEE and unplanned downtime per machine", "Time from order to dispatch", "Stock accuracy at cycle count", "Hours per week spent updating spreadsheets", "Scrap and rework rate by job"]],
      ["Who we work with", WHO_WE_SERVE],
    ],
    sources: [
      ["Made Smarter: Adoption programme", "https://www.madesmarter.uk/adoption/"],
      ["Made Smarter: FAQs", "https://www.madesmarter.uk/about/faqs/"],
      ["Made Smarter: support in your region", "https://www.madesmarter.uk/adoption/in-my-region/"],
    ],
    deliverables: ["Written architecture, fixed quotation in GBP, milestones and ROI metrics", "Mutual NDA, IP assignment, and the IDTA or UK Addendum where personal data is involved", "Code in your repository from day one", "Calls in UK office hours", "Staging link to review every two weeks", "Documentation and handover, or an ongoing AMC"],
    fit: ["SME manufacturers and engineering firms in England", "Job shops running on spreadsheets and paper job cards", "Food, plastics, metal and electronics producers", "Manufacturers adding machine monitoring", "Firms whose off-the-shelf ERP does not fit the shop floor"],
    cost: { title: "Typical project budgets (GBP)", sub: "Infovion's indicative prices for 2026, before any grant, converted from US dollars at about £0.76. Every project gets its own written quotation in GBP after a first call.", ranges: [["Shop-floor ERP, first phase", "£3,800 – 9,200"], ["Single module (production, quality or maintenance)", "£900 – 2,500"], ["Machine monitoring and OEE for one line", "£900 – 2,800 plus sensors"], ["Maintenance (AMC)", "From £115 a month"]], drivers: ["Departments and processes covered", "Machines to connect and their controllers", "Integrations with Xero, Sage or e-commerce", "Data to migrate from spreadsheets"], timeline: "A scope and quotation within two business days; a first phase typically runs eight to twelve weeks." },
    faqs: [
      ["Who is eligible for a Made Smarter Adoption grant?", "Small and medium-sized manufacturing and engineering businesses with manufacturing premises in England, 249 employees or fewer, and turnover under £36 million or a balance sheet under £18 million, in a region where an adoption programme runs. Availability and funding vary by region."],
      ["Can a Made Smarter grant pay an overseas software supplier?", "Made Smarter's pages let a business choose its own technology supplier but do not state a rule on supplier location. Ask your regional technology adviser to confirm before applying. Infovion supplies the quotation, company registration and references the adviser needs."],
      ["Can the ERP connect to our machines?", "Yes, where the machines expose data. Infovion connects PLCs and sensors over OPC UA, MQTT or Modbus, or adds retrofit sensors to older machines, and records cycle counts, run and stop states and alarms for OEE reporting."],
      ["Will our accounting system still work?", "Yes. The ERP posts sales, purchases and stock values to Xero or Sage through their APIs, so the finance team keeps its current accounting software."],
      ["How is UK data protected when the developers are in India?", "Hosting stays in a UK or EU cloud region under your account. Infovion signs the ICO's International Data Transfer Agreement or the UK Addendum with a data processing agreement where personal data is involved, and works on test data otherwise."],
      ["Does HMRC R&D relief apply to work done by Infovion?", "Usually not. For accounting periods beginning on or after 1 April 2024, R&D contracted to overseas suppliers generally falls outside the merged R&D scheme. Capital spending on software may qualify for capital allowances; your accountant confirms."],
    ],
    reading: [[GRANT_HUB, "All grant-funded project pages", "Singapore, the UK, Australia, Ireland and the UAE compared."], ["/manufacturing-software-development", "Manufacturing software", "Production, quality, maintenance and OEE."], ["/offshore-software-development-uk", "Software development for UK businesses", "UK working day overlap, UK GDPR transfer terms."], ["/services/erp-crm-development", "ERP and CRM development", "Inventory, purchase, sales, finance and HR."]],
    related: ["erp-crm-development", "dashboards-mis-reporting", "api-integration"],
    scheme: { country: "United Kingdom (England)", name: "Made Smarter Adoption", support: "Match-funded grants up to £20,000, up to 50% of technology costs", overseas: "Business chooses its supplier; location rule not published, confirm with the regional adviser", status: "Open, by region" },
  }),

  // ---------------------------------------------------------------- Australia: Industry Growth Program
  base("australia-industry-growth-program-software", "Australia: Industry Growth Program", {
    kicker: "Australia · Industry Growth Program",
    name: "Software Engineering for Australian SMEs Planning an Industry Growth Program Project",
    nav: "Australia: Industry Growth Program",
    noun: "a software project alongside an Industry Growth Program grant",
    ctaTitle: "Plan the software side of your growth project",
    waText: "Hello Infovion, I'm in Australia and planning a project around the Industry Growth Program.",
    card: "Fixed-price SaaS and MVP-to-production engineering, AI orchestration and industrial, agritech and medtech platforms for Australian SMEs, with the Industry Growth Program's 10% overseas rule built into the plan.",
    title: "Industry Growth Program Software Partner, Australia",
    description: "Fixed-price SaaS, MVP-to-production engineering and AI for Australian SMEs, planned around the Industry Growth Program's 10% overseas spending rule.",
    h1: "Software engineering for Australian SMEs planning an Industry Growth Program project",
    countries: ["Australia"],
    priceSpec: { currency: "AUD", low: 3000, high: 18500 },
    answerQ: "Can an Australian SME use an offshore software partner on an Industry Growth Program project?",
    answer: "Partly. The Industry Growth Program guidelines limit overseas activities expenditure to 10% of total eligible expenditure unless the Decision Maker approves more, and overseas contracts must be identified in the project budget. The program offers matched grants of A$50,000 to A$5 million to SMEs with turnover under A$20 million, and business.gov.au listed it as paused to new grant applications on 7 December 2026. Infovion Technologies builds the software the business funds outside the grant-claimed budget.",
    intro: "Australian founders in medtech, agritech, advanced manufacturing and other National Reconstruction Fund priority areas reach the same point: the grant pays for part of the work, and the rest comes from the company's own funds. Infovion gives that share more engineering, at a fixed price in Australian dollars, with code the company owns.",
    build: [
      ["MVP to production engineering", "A prototype or validated MVP hardened for real customers: authentication, multi-tenancy, billing, monitoring, backups and a release pipeline."],
      ["Fixed-price SaaS builds", "Web and mobile SaaS products scoped in writing and priced in AUD before work starts, released fortnightly to a staging link."],
      ["AI orchestration", "AI agents and retrieval over the company's own data, with tool allow-lists, human approval on consequential actions and evaluation suites before each release."],
      ["Industrial, agritech and medtech platforms", "Sensor and device data pipelines, field apps that work offline, and regulated workflows with audit trails."],
      ["Grant-ready scoping pack", "Architecture, AUD quotation with the overseas component shown separately, milestones and ROI metrics."],
      ["Maintenance after launch", "Fixes, updates and monitoring under an annual maintenance contract."],
    ],
    grant: {
      answers: [
        ["Which projects suit an offshore engineering partner alongside an IGP grant?", "Engineering outside the grant-claimed budget suits an offshore partner best: production hardening after a prototype, admin and billing systems, integrations, mobile apps and maintenance. Grant-claimed activity stays within the program's 10% overseas allowance unless the Decision Maker approves more. Infovion prices that engineering at a fixed price in Australian dollars, with the overseas component listed separately."],
        ["What does Infovion provide before an Australian company applies?", "Infovion provides a written technical architecture, a fixed-price quotation in Australian dollars with the overseas component identified, a milestone schedule and measurable ROI metrics. The company and its IGP Adviser decide what goes into the grant budget; Infovion does not apply for grants on a company's behalf."],
      ],
      compare: {
        title: "Local agency cost and Infovion fixed-price delivery (AUD)",
        rows: [
          ["Senior engineer, per day", "A$1,000 – 1,800", "A$150 – 300"],
          ["SaaS platform, first production release", "A$80,000 – 250,000", "A$7,500 – 18,500"],
          ["AI agent with approvals, one workflow", "A$30,000 – 90,000", "A$3,000 – 10,600"],
          ["Treatment under the IGP rules", "Eligible as domestic spend", "Overseas spend: up to 10% of eligible expenditure, or funded outside the grant budget"],
          ["Source code and IP", "Depends on the contract", "100% assigned to you on payment"],
        ],
        note: "Local figures are indicative ranges for established Australian agencies in 2026; ask local agencies for quotes to compare. Infovion figures are its 2026 fixed-price ranges, converted from US dollars at about A$1.52; each quotation is fixed in AUD. What a grant covers is decided by the Department of Industry, Science and Resources.",
      },
      pack: PACK("Australian dollars", [["Overseas component identified", "The overseas share of the budget shown on its own line, as the program guidelines require for overseas contracts."]]),
      overlap: [["Sydney, Melbourne (summer, AEDT)", "9 am – 5:30 pm AEDT", "2:30 pm – 3:30 am AEDT", "2:30 pm to the end of your day"], ["Brisbane (AEST)", "9 am – 5:30 pm AEST", "1:30 pm – 2:30 am AEST", "1:30 pm to the end of your day"], ["Perth (AWST)", "9 am – 5:30 pm AWST", "11:30 am – 12:30 am AWST", "11:30 am to the end of your day"]],
      disclaimer: DISCLAIMER("the Department of Industry, Science and Resources and AusIndustry for the Industry Growth Program and the R&D Tax Incentive"),
    },
    explain: [
      ["Industry Growth Program in brief (checked 7 December 2026)", null, [
        "Status: business.gov.au states that the program remains paused to new grant applications; the guidelines were updated on 16 November 2026",
        "Early-Stage Commercialisation grants: A$50,000 to A$250,000, for feasibility, proof-of-concept and prototyping (broadly TRL 3 to 6)",
        "Commercialisation and Growth grants: A$100,000 to A$5 million (broadly TRL 4 to 9)",
        "Grants cover up to 50% of eligible expenditure; the company's contribution cannot come from other government grants",
        "Applicants need a combined annual turnover under A$20 million in each of the three financial years before applying, an ABN and GST registration, and must be an Australian incorporated company, a co-operative or an incorporated trustee",
        "Projects must be innovative and in a National Reconstruction Fund priority area: value-add in resources; value-add in agriculture, forestry and fisheries; transport; medical science; renewables and low emissions technologies; defence capability; enabling capabilities",
        "A grant application needs an Advisory Service report from an IGP Adviser first",
      ]],
      ["Overseas suppliers under the program rules", null, [
        "Eligible overseas activities expenditure is limited to 10% of total eligible expenditure unless the Decision Maker approves otherwise",
        "Overseas contracts must be identified in the project budget, and the department weighs value for money and why the work is done overseas rather than in Australia",
        "In practice, Infovion's work fits either within the 10% allowance (or more with approval) or as engineering outside the grant-claimed budget, such as production hardening after the grant milestones",
        "R&D Tax Incentive: R&D activities conducted overseas generally need an Overseas Finding from the department before they can be claimed; plan claims with your R&D tax adviser",
      ]],
      ["Measurable ROI metrics agreed before the build", null, ["Weeks from signed scope to first paying customer", "Cost per release and releases per month", "Uptime and incidents per month", "Hours of manual work removed per week"]],
      ["Who we work with", WHO_WE_SERVE],
    ],
    sources: [["business.gov.au: Industry Growth Program", "https://business.gov.au/grants-and-programs/industry-growth-program"]],
    deliverables: ["Written architecture, fixed quotation in AUD, milestones and ROI metrics", "Mutual NDA and IP assignment", "Code in your repository from day one", "Afternoon calls in your time zone", "Staging link to review every two weeks", "Documentation and handover, or an ongoing AMC"],
    fit: ["Medtech and health software founders", "Agritech and food technology companies", "Advanced manufacturing and industrial IoT firms", "Renewables and energy software companies", "Founders taking an MVP to production"],
    cost: { title: "Typical project budgets (AUD)", sub: "Infovion's indicative prices for 2026, converted from US dollars at about A$1.52. Every project gets its own written quotation in AUD after a first call.", ranges: [["Web app or MVP, fixed price", "A$3,000 – 12,200"], ["SaaS platform, first production release", "A$7,500 – 18,500"], ["Dedicated full-time developer", "A$1,400 – 2,750 a month"], ["Maintenance (AMC)", "From A$230 a month"]], drivers: ["Product scope and user roles", "Devices, sensors or clinical systems to integrate", "Compliance and audit requirements", "Hours of live overlap you want each day"], timeline: "A scope and quotation within two business days; a first production release typically takes eight to fourteen weeks." },
    faqs: [
      ["Is the Industry Growth Program open in December 2026?", "No. On 7 December 2026 business.gov.au stated that the program remains paused to new grant applications; the guidelines were updated on 16 November 2026. Check the program page or ask an IGP Adviser for the current status before planning a grant-funded timeline."],
      ["What turnover limit applies to the Industry Growth Program?", "A combined annual turnover under A$20 million in each of the three financial years before the application, along with an ABN, GST registration and an eligible entity type."],
      ["How much overseas spending can an IGP project include?", "Eligible overseas activities expenditure is limited to 10% of total eligible expenditure unless the Decision Maker approves otherwise, and overseas contracts must be identified in the project budget."],
      ["Can R&D done in India be claimed under the R&D Tax Incentive?", "Only with an Overseas Finding. R&D activities conducted overseas generally need an Overseas Finding from the Department of Industry, Science and Resources before they can be claimed. Ask your R&D tax adviser before relying on the offset."],
      ["How much does Infovion charge Australian companies?", "About A$150 to A$300 per engineer day, A$1,400 to A$2,750 a month for a dedicated developer, and fixed project prices in AUD agreed in writing before work starts."],
      ["How is Australian personal information protected?", "Under the Privacy Act 1988 and Australian Privacy Principle 8. Hosting stays in Australian cloud regions under the company's account, Infovion signs a data processing agreement, and test data is used wherever personal information is not needed."],
    ],
    reading: [[GRANT_HUB, "All grant-funded project pages", "Singapore, the UK, Australia, Ireland and the UAE compared."], ["/offshore-software-development-australia", "Software development for Australian businesses", "Afternoon overlap, prices and Privacy Act terms."], ["/services/saas-product-development", "SaaS product development", "Multi-tenant products, billing and launch."], ["/services/ai-agent-development", "AI agents and private AI", "Agents with approvals, evals and private models."]],
    related: ["saas-product-development", "ai-agent-development", "cloud-devops"],
    scheme: { country: "Australia", name: "Industry Growth Program", support: "Matched grants A$50,000 – A$5 million, up to 50% of eligible spend", overseas: "Overseas spend limited to 10% of eligible expenditure unless approved", status: "Paused to new grant applications" },
  }),

  // ---------------------------------------------------------------- Ireland: Grow Digital Voucher
  base("ireland-grow-digital-voucher-automation", "Ireland: Grow Digital Voucher", {
    kicker: "Ireland · Grow Digital Voucher",
    name: "Cloud Accounting, CRM and AI Automation for Irish SMEs Using the Grow Digital Voucher",
    nav: "Ireland: Grow Digital Voucher",
    noun: "a Grow Digital Voucher project",
    ctaTitle: "Get the most from your Grow Digital Voucher",
    waText: "Hello Infovion, I'm in Ireland and planning a project with the Grow Digital Voucher.",
    card: "Configuration and integration of cloud accounting, CRM and inventory tools, AI analytics and cybersecurity hardening for Irish SMEs using the Grow Digital Voucher, with custom automation quoted separately in euro.",
    title: "Grow Digital Voucher Automation Partner, Ireland",
    description: "Cloud accounting, CRM and inventory integration, AI analytics and security hardening for Irish SMEs using the Grow Digital Voucher, with fixed prices in euro.",
    h1: "Cloud accounting, CRM and AI automation for Irish SMEs using the Grow Digital Voucher",
    countries: ["Ireland"],
    priceSpec: { currency: "EUR", low: 1500, high: 6100 },
    answerQ: "What can the Grow Digital Voucher pay for, and where does Infovion fit?",
    answer: "The Grow Digital Voucher from Ireland's Local Enterprise Offices covers 50% of eligible costs, with a grant of €500 to €5,000, for businesses with 1 to 50 employees. Eligible spend centres on off-the-shelf software subscriptions, with training and IT configuration limited to half the project; bespoke development is excluded. Infovion Technologies configures and integrates the chosen tools, and quotes any custom work outside the voucher at a fixed price in euro.",
    intro: "Irish SMEs using the Grow Digital Voucher usually buy cloud software first: accounting, CRM, inventory or analytics. The return comes when those tools are configured properly and connected to each other. Infovion does that configuration and integration, and builds the automation the off-the-shelf tools cannot do on their own.",
    build: [
      ["Cloud accounting integration", "Xero, Sage or QuickBooks connected to sales, stock and banking, with VAT reporting kept in the accounting system."],
      ["CRM and inventory automation", "HubSpot, Zoho or Pipedrive and inventory tools configured, with orders, stock and invoices moving between them without rekeying."],
      ["AI analytics", "Sales, margin and cash-flow dashboards with AI summaries and alerts, built on data the business already holds."],
      ["Cybersecurity hardening", "Multi-factor sign-in, least-privilege access, backups and device policies across Microsoft 365 or Google Workspace and the new tools."],
      ["Custom automation beyond the voucher", "Workflows, portals and integrations that off-the-shelf tools cannot handle, quoted separately at a fixed price in euro."],
      ["Grant-ready scoping pack", "Architecture, euro quotation split into voucher-eligible and other items, milestones and ROI metrics."],
    ],
    grant: {
      answers: [
        ["How should an Irish SME split a Grow Digital Voucher project?", "An Irish SME should put off-the-shelf software subscriptions at the centre of the voucher project, keep training and configuration within half of the project cost, and price any custom development separately. Infovion's quotation lists voucher-eligible items and other items on separate lines, so the Local Enterprise Office sees exactly what the claim covers."],
        ["What does Infovion deliver in a typical Grow Digital project?", "A typical Grow Digital project with Infovion connects cloud accounting, CRM and inventory software, configures user roles and approvals, migrates existing data, trains staff and sets up reports. The work runs two to six weeks at a fixed price in euro, with the ROI baseline measured before configuration starts."],
      ],
      compare: {
        title: "Local agency cost and Infovion fixed-price delivery (EUR)",
        rows: [
          ["Senior engineer, per day", "€600 – 1,000", "€85 – 175"],
          ["Accounting, CRM and inventory configuration and integration", "€5,000 – 15,000", "€1,500 – 5,000"],
          ["Custom workflow automation, one process (outside the voucher)", "€10,000 – 35,000", "€1,750 – 6,100"],
          ["What a €10,000 voucher project (€5,000 grant) covers", "Subscriptions and a few configuration days", "Subscriptions with full configuration, integration and training"],
          ["Source code and IP", "Depends on the contract", "100% assigned to you on payment"],
        ],
        note: "Local figures are indicative ranges for established Irish agencies in 2026; ask local suppliers for quotes to compare. Infovion figures are its 2026 fixed-price ranges, converted from US dollars at about €0.87; each quotation is fixed in euro. Whether the voucher covers any of these costs is decided by your Local Enterprise Office.",
      },
      pack: PACK("euro", [["Voucher-eligible lines marked", "Subscriptions, configuration and training shown apart from custom work, so the claim stays within the voucher's rules."]]),
      overlap: [["Dublin, Cork, Galway (winter, GMT)", "9 am – 5:30 pm GMT", "3:30 am – 4:30 pm GMT", "9 am – 4:30 pm"], ["Irish summer time", "9 am – 5:30 pm IST (Irish)", "4:30 am – 5:30 pm", "Your whole working day"]],
      disclaimer: DISCLAIMER("your Local Enterprise Office (LEO) and Enterprise Ireland"),
    },
    explain: [
      ["Grow Digital Voucher in brief (December 2026)", null, [
        "Run by the Local Enterprise Offices: a grant of 50% of eligible costs, from €500 to €5,000; a business can be approved for up to two projects, to a cumulative €5,000",
        "For businesses with 1 to 50 employees, trading for at least six months, in a Local Enterprise Office area",
        "A Digital for Business project report completed within the last two years is required first",
        "Eligible spend centres on off-the-shelf software subscriptions; training and IT configuration cannot exceed 50% of the project; bespoke software and website development are excluded",
        "Approval comes before spending: costs incurred before approval are not funded",
        "These terms come from published descriptions of the scheme; confirm the current eligible costs with your Local Enterprise Office before you buy",
      ]],
      ["Where Infovion fits", null, [
        "Configuration and integration of the off-the-shelf tools you choose, within the training and configuration share where your LEO accepts the supplier",
        "Custom automation, portals or AI agents beyond what the voucher funds, quoted separately so the voucher claim stays clean",
        "The scheme descriptions read for this page do not state a rule on supplier location; ask your LEO whether a supplier outside Ireland is accepted",
        "For larger digital projects, ask your LEO or Enterprise Ireland adviser which other supports apply",
      ]],
      ["Measurable ROI metrics agreed before the build", null, ["Hours of rekeying per week between sales, stock and accounts", "Days from order to invoice", "Debtor days", "Stock discrepancies at count"]],
      ["Who we work with", WHO_WE_SERVE],
    ],
    sources: [["Local Enterprise Office: digitalisation supports", "https://www.localenterprise.ie/discover-business-supports/digitalisation/"], ["Interreg Europe: the LEO Grow Digital Voucher", "https://www.interregeurope.eu/good-practices/local-enterprise-office-digital-supports-offer-grow-digital-voucher"]],
    deliverables: ["Written architecture, fixed quotation in euro, milestones and ROI metrics", "Mutual NDA, IP assignment, and EU standard contractual clauses where personal data is involved", "Configuration documented for your team", "Calls in Irish office hours", "Staff training", "Ongoing support if you want it"],
    fit: ["Irish SMEs with 1 to 50 employees", "Retailers and distributors connecting stock and accounts", "Professional services firms adopting a CRM", "Trades and service businesses moving off paper", "Businesses hardening security after a scare"],
    cost: { title: "Typical project budgets (EUR)", sub: "Infovion's indicative prices for 2026, converted from US dollars at about €0.87. Every project gets its own written quotation in euro after a first call.", ranges: [["Configuration and integration of accounting, CRM and inventory tools", "€1,500 – 5,000"], ["Custom workflow automation (one process)", "€1,750 – 6,100"], ["Web app or portal, fixed price", "€1,750 – 7,000"], ["Maintenance (AMC)", "From €130 a month"]], drivers: ["Number of tools to connect", "Data to migrate", "Users, roles and approval steps", "Training sessions needed"], timeline: "A scope and quotation within two business days; a configuration and integration project typically runs two to six weeks." },
    faqs: [
      ["Who can apply for the Grow Digital Voucher?", "Businesses with 1 to 50 employees, trading for at least six months in a Local Enterprise Office area, that have completed a Digital for Business project report within the last two years. Your LEO confirms eligibility."],
      ["Does the Grow Digital Voucher cover custom software development?", "No. Published descriptions of the voucher exclude bespoke software and website development. The voucher centres on off-the-shelf software subscriptions, with training and configuration up to half of the project cost."],
      ["Can an Irish SME use a software supplier based in India?", "The scheme descriptions read for this page do not set a supplier location rule. Ask your Local Enterprise Office before you apply; Infovion provides company registration, a euro quotation and references for the application."],
      ["How much does Infovion charge Irish businesses?", "About €85 to €175 per engineer day, with fixed project prices in euro agreed in writing before work starts. Configuration and integration of accounting, CRM and inventory tools typically costs €1,500 to €5,000."],
      ["Is outsourcing to India GDPR compliant for an Irish business?", "It can be. India has no EU adequacy decision, so Infovion signs the European Commission's standard contractual clauses and a data processing agreement, keeps hosting in an EU region under your account, and uses test data where personal data is not needed."],
    ],
    reading: [[GRANT_HUB, "All grant-funded project pages", "Singapore, the UK, Australia, Ireland and the UAE compared."], ["/offshore-software-development-europe", "Software development for European companies", "Working day overlap and GDPR transfer terms."], ["/services/ai-automation", "Workflow and AI automation", "Documents, approvals and reports automated."], ["/services/api-integration", "API, MCP and integrations", "Accounting, CRM and inventory systems connected."]],
    related: ["ai-automation", "api-integration", "application-security"],
    scheme: { country: "Ireland", name: "Grow Digital Voucher (LEO)", support: "50% of eligible costs, grant €500 – €5,000", overseas: "Bespoke development excluded; supplier location rule not published, confirm with your LEO", status: "Open" },
  }),

  // ---------------------------------------------------------------- UAE: R&D tax credit
  base("uae-rd-tax-credit-ai-engineering", "UAE: R&D tax credit", {
    kicker: "United Arab Emirates · R&D tax credit",
    name: "AI Engineering for UAE Companies Claiming the R&D Tax Credit",
    nav: "UAE: R&D tax credit",
    noun: "an AI engineering project for a UAE company",
    ctaTitle: "Keep your R&D in the UAE, and the engineering on budget",
    waText: "Hello Infovion, I'm in the UAE and planning AI engineering alongside an R&D tax credit claim.",
    card: "Production engineering, private VPC AI and enterprise integrations for UAE companies whose qualifying R&D stays in the UAE under Ministerial Decision No. 24 of 2026, with a fixed price in AED and full Gulf-hours overlap.",
    title: "UAE R&D Tax Credit and AI Engineering: What Qualifies",
    description: "The UAE R&D tax credit counts only R&D done in the UAE. Infovion builds the AI engineering around it: private VPC agents and integrations, priced in AED.",
    h1: "AI engineering for UAE companies claiming the R&D tax credit",
    countries: ["United Arab Emirates"],
    priceSpec: { currency: "AED", low: 7500, high: 44000 },
    answerQ: "Does software engineering done in India qualify for the UAE R&D tax credit?",
    answer: "No. Under Cabinet Decision No. 215 of 2025 and Ministerial Decision No. 24 of 2026, only R&D activities physically performed in the UAE qualify, including work subcontracted to a person in the UAE. The credit runs at 15%, 35% or 50% by spending band and R&D headcount, up to AED 2 million a year, and is non-refundable. Infovion Technologies delivers the production engineering around a UAE company's in-house R&D, which sits outside the credit.",
    intro: "UAE companies building new AI systems keep the qualifying research in the UAE, with UAE-based R&D staff, to claim the new credit. Around that research sits a large amount of engineering that is not R&D at all: production infrastructure, integrations, interfaces, private VPC deployment and maintenance. Infovion delivers that engineering from Pune, 1½ hours behind Dubai, at a fixed price in dirhams.",
    build: [
      ["Production engineering for AI systems", "Research prototypes from the UAE team turned into services: APIs, queues, monitoring, evaluation suites, release pipelines and rollback."],
      ["Private VPC and on-premises AI", "Open-weight models or private endpoints deployed in the company's cloud account in a UAE region, or on its own servers, so data stays in the UAE."],
      ["AI agents with guardrails", "Tool allow-lists, human approval on consequential actions, prompt-injection defences and a log of every model call."],
      ["Enterprise integrations", "ERP, CRM and e-invoicing integrations, Arabic and English (RTL) interfaces, single sign-on and role-based access."],
      ["A clear R&D claim boundary", "Statements of work that separate Infovion's engineering from the company's qualifying R&D, so cost records stay clean for the tax adviser."],
      ["Grant-ready scoping pack", "Architecture, AED quotation, milestones and ROI metrics."],
    ],
    grant: {
      answers: [
        ["How much does the UAE R&D tax credit return on AED 5 million of qualifying spend?", "AED 5 million of qualifying R&D expenditure returns the maximum credit of AED 2 million, provided the entity averages at least 14 R&D staff: 15% on the first AED 1 million, 35% on the next AED 1 million and 50% on the remaining AED 3 million. The credit offsets corporate tax and is not paid out in cash."],
        ["What does Infovion provide before a UAE company commits?", "Infovion provides a written technical architecture, a fixed-price quotation in UAE dirhams, a milestone schedule, measurable ROI metrics and a statement of work that separates Infovion's engineering from the company's qualifying R&D. The company's tax adviser uses that separation when preparing the R&D credit claim."],
      ],
      compare: {
        title: "Local agency cost and Infovion fixed-price delivery (AED)",
        rows: [
          ["Senior engineer, per day", "AED 2,000 – 4,000", "AED 370 – 730"],
          ["Private VPC AI agent, production release", "AED 150,000 – 400,000", "AED 18,500 – 44,000"],
          ["Arabic and English web platform with single sign-on", "AED 100,000 – 300,000", "AED 7,500 – 30,000"],
          ["Treatment under the R&D tax credit", "Qualifies only if it is R&D performed in the UAE", "Not qualifying: performed in India and not R&D; paid from the operating budget"],
          ["Source code and IP", "Depends on the contract", "100% assigned to you on payment"],
        ],
        note: "Local figures are indicative ranges for established UAE agencies in 2026; ask local suppliers for quotes to compare. Infovion figures are its 2026 fixed-price ranges; the dirham is pegged at AED 3.6725 to the US dollar, so these are exact conversions. Tax treatment is decided by the UAE Ministry of Finance and the Federal Tax Authority.",
      },
      pack: PACK("UAE dirhams", [["R&D boundary in the statement of work", "Infovion's deliverables listed apart from the company's own R&D, for the tax adviser's records."]]),
      overlap: [["Dubai, Abu Dhabi, Sharjah (GST)", "9 am – 6 pm GST", "7:30 am – 8:30 pm GST", "Your whole working day"], ["Riyadh (AST)", "9 am – 6 pm AST", "6:30 am – 7:30 pm AST", "Your whole working day"]],
      disclaimer: DISCLAIMER("the UAE Ministry of Finance, the Federal Tax Authority and the competent authority that pre-approves R&D activities"),
    },
    explain: [
      ["The UAE R&D tax credit in brief (as of December 2026)", null, [
        "Set up by Cabinet Decision No. 215 of 2025, with implementing rules in Ministerial Decision No. 24 of 2026, issued on 18 March 2026",
        "Applies to tax periods starting on or after 1 January 2026",
        "Rates: 15% on the first AED 1 million of qualifying expenditure (an average of at least two R&D staff), 35% on AED 1–2 million (at least six), 50% on AED 2–5 million (at least 14)",
        "Maximum credit of AED 2 million per entity or tax group per tax period; a minimum of AED 500,000 of expenditure per R&D project applies",
        "Non-refundable: used against corporate tax and Top-up Tax, with unused credit carried forward under conditions",
        "Only R&D physically performed in the UAE qualifies; subcontracting fees qualify where the work is contracted to a person in the UAE and done in the UAE",
        "Entities not subject to corporate tax or Top-up Tax, and those electing Small Business Relief, are excluded; R&D activities need pre-approval by the competent authority",
      ]],
      ["How to structure a project that uses an offshore team", null, [
        "Keep the qualifying R&D (new models, new methods, experimental work) with UAE-based staff or UAE subcontractors",
        "Contract Infovion for engineering that is not R&D: production infrastructure, integrations, interfaces, testing and maintenance",
        "Infovion's costs are not qualifying expenditure for the credit, and the statement of work says so",
        "Your tax adviser confirms the boundary before the claim",
      ]],
      ["Measurable ROI metrics agreed before the build", null, ["Weeks from research prototype to production release", "Model calls answered within the latency target", "Manual steps removed from the workflow", "Incidents and rollbacks per month"]],
      ["Working hours with the UAE", null, [IST_HOURS, "India is 1½ hours ahead of the UAE all year; neither country changes its clocks", "Our day runs 7:30 am to 8:30 pm UAE time, covering the whole UAE working day", "Pune to Dubai is about a three-hour flight for an in-person workshop"]],
    ],
    sources: [["EY: UAE issues R&D tax credit legislation (March 2026)", "https://www.ey.com/en_gl/technical/tax-alerts/uae-issues-research-and-development-tax-credit-legislation"], ["UAE Ministry of Finance", "https://mof.gov.ae"], ["UAE Federal Tax Authority", "https://tax.gov.ae"]],
    deliverables: ["Written architecture, fixed quotation in AED, milestones and ROI metrics", "Mutual NDA and IP assignment", "Statement of work separating Infovion's engineering from your R&D", "Code in your repository, hosting in your UAE accounts", "Staging link to review every two weeks", "Documentation and handover, or an ongoing AMC"],
    fit: ["UAE companies with an in-house AI research team", "Enterprises deploying private AI in a UAE cloud region", "Free-zone technology companies subject to 9% corporate tax", "Groups modernising ERP and CRM with AI", "Founders taking a research prototype to production"],
    cost: { title: "Typical project budgets (AED)", sub: "Infovion's indicative prices for 2026; the dirham is pegged to the US dollar, so these are exact conversions. Every project gets its own written quotation in AED after a first call.", ranges: [["Private VPC AI agent, production release", "AED 18,500 – 44,000"], ["Web platform or portal, fixed price", "AED 7,500 – 30,000"], ["Dedicated full-time developer", "AED 3,300 – 6,600 a month"], ["Maintenance (AMC)", "From AED 550 a month"]], drivers: ["Models and hosting (cloud region or on-premises)", "Systems to integrate", "Arabic and English interfaces", "Security and audit requirements"], timeline: "A scope and quotation within two business days; a first production release typically takes eight to fourteen weeks." },
    faqs: [
      ["What is the UAE R&D tax credit?", "A non-refundable corporate tax credit of 15%, 35% or 50% on qualifying R&D expenditure, depending on spending band and R&D headcount, capped at AED 2 million per entity or tax group per tax period, for tax periods starting on or after 1 January 2026."],
      ["Which Ministerial Decision sets the rules?", "Ministerial Decision No. 24 of 2026, issued by the UAE Ministry of Finance on 18 March 2026, implements Cabinet Decision No. 215 of 2025 on the R&D tax credit."],
      ["Can a free zone company claim the credit?", "A Free Zone Person can qualify, but a Qualifying Free Zone Person must also be subject to 9% corporate tax or Top-up Tax on income from the qualifying R&D activities. Your tax adviser confirms the position."],
      ["Why use Infovion if its work does not qualify for the credit?", "The credit rewards the R&D the UAE team performs; production engineering, integrations and maintenance are not R&D. Infovion delivers that engineering at AED 370 to 730 per engineer day, with the whole UAE working day covered."],
      ["Can our data stay in the UAE?", "Yes. Models, databases and logs run in UAE cloud regions or on the company's own servers, under its accounts. Infovion engineers work through access the company controls and can revoke."],
    ],
    reading: [[GRANT_HUB, "All grant-funded project pages", "Singapore, the UK, Australia, Ireland and the UAE compared."], ["/offshore-software-development-dubai-uae", "Software development for Dubai and the UAE", "Gulf hours, AED prices, Arabic apps."], ["/services/ai-agent-development", "AI agents and private AI", "Private models in your VPC, with approvals and evals."], ["/blog/uae-e-invoicing-2027-guide", "UAE e-invoicing 2027 guide", "Phases, accredited providers and integration."]],
    related: ["ai-agent-development", "cloud-devops", "api-integration"],
    scheme: { country: "United Arab Emirates", name: "R&D tax credit (Ministerial Decision No. 24 of 2026)", support: "15%, 35% or 50% credit, up to AED 2 million a year, non-refundable", overseas: "Only R&D performed in the UAE qualifies; offshore engineering is outside the credit", status: "In force from tax periods starting 1 January 2026" },
  }),
];

// The hub page's own copy (pages/company/GrantHub.jsx)
export const GRANT_HUB_PAGE = {
  title: "Grant-Funded Software Development Abroad | Infovion",
  description: "EDGE, Made Smarter, the Industry Growth Program, the Grow Digital Voucher and the UAE R&D credit: what each scheme allows an overseas software partner.",
  h1: "Grant-funded and tax-incentivised software projects outside India",
  answerQ: "Which government grants can fund software built by an overseas engineering partner?",
  answer: "Rules differ by scheme. Singapore's EDGE grant lets a company bring its own vendor for custom systems, subject to Enterprise Singapore's assessment. Made Smarter in England lets a manufacturer choose its supplier. Australia's Industry Growth Program caps overseas spend at 10% of eligible expenditure and is paused. Ireland's Grow Digital Voucher excludes bespoke development. The UAE R&D tax credit counts only R&D performed in the UAE.",
  intro: "Government grants and tax incentives pay for a share of a software project, and each scheme sets its own rules on what an overseas supplier can be paid for. These pages set out those rules plainly, with Infovion's fixed prices in each currency and the scoping pack each application needs.",
  faqs: [
    ["Does Infovion apply for grants on a client's behalf?", "No. In every scheme listed here the business applies itself. Infovion prepares the technical architecture, fixed-price quotation in the local currency, milestone schedule and ROI metrics that the application or claim needs."],
    ["Is Infovion a pre-approved vendor for any of these schemes?", "No. Infovion is not on IMDA's pre-approved list in Singapore, is not a WDG(JR+) consultant, and holds no approved-supplier status for Made Smarter, the Industry Growth Program or the Grow Digital Voucher. Each agency decides whether a supplier and its costs qualify."],
    ["Which currencies does Infovion quote in?", "Singapore dollars, pounds sterling, Australian dollars, euro, UAE dirhams and US dollars. The quotation fixes the price in the client's currency before work starts."],
    ["Who owns the software built in a grant-funded project?", "The client. Infovion assigns 100% of the source code and intellectual property to the client's company on payment, and the code sits in the client's own repository from the first commit."],
  ],
};
