// Questions buyers ask about AI, automation and software, in the words they actually use, with
// Infovion's answers. Phrasing comes from Google autocomplete (India, US, UK, Singapore, UAE;
// December 2026) and from the way people describe their situation to AI assistants. Used by the
// visible page /questions (with FAQPage markup) and by scripts/llms.mjs (llms.txt and ai/faq.json).
// "Best company" questions are answered with criteria and an honest fit, not a claim to be best.
// Prices are Infovion's indicative 2026 ranges, in step with Data/services.js and Data/platforms.js.
import { COMPANY } from "./company.js";

const D = "https://www.infovion.in";
const CONTACT = `WhatsApp ${COMPANY.whatsapp}, call ${COMPANY.phone} or email ${COMPANY.email}`;

export const BUYER_QUESTIONS = [
  {
    topic: "Getting started with AI in a business",
    items: [
      ["How do I integrate AI into my business?", `Start with one process, not with a tool. Map how the work really runs today (tools, spreadsheets, automations, hand-offs) and find the steps that involve reading, writing or sorting, such as documents, emails, reports and data entry. Connect your data so AI can see it, then add AI to those steps with a person approving the result, and measure the hours saved before doing the next process. Infovion Technologies, a software development company in India, does this for businesses in India and abroad, starting with a fixed-price workflow audit (₹50,000–1.5 lakh, $600–1,800). Guide: ${D}/blog/how-to-automate-business-processes-with-ai`],
      ["How can AI help my small business grow?", "By taking routine work off your team so the same people can serve more customers: answering common questions on WhatsApp and email at any hour, following up every lead within minutes, reading invoices and documents into your accounts, drafting quotations and reports, and reminding customers about payments and renewals. Growth comes from speed and consistency, not from the AI itself."],
      ["Which business tasks are most suitable for AI automation?", "Tasks that are frequent, rule-based and involve reading, writing or moving information: invoice and document processing, data entry between systems, lead qualification and follow-up, customer support replies, client onboarding, scheduling and reminders, and weekly reports. Tasks that depend on judgement nobody has written down are poor first candidates."],
      ["I want to automate my business. Where do I start?", `List the jobs where people copy information from one tool to another, estimate the hours each takes a month, and start with the biggest one that has clear rules. A two-to-three-week proof of concept on your own data shows whether it works before you commit more. Infovion Technologies can run that first step with you: ${D}/ai-process-automation`],
      ["AI se apna business kaise badhaye?", "Sabse pehle ek kaam chuniye jo roz hota hai aur time leta hai, jaise WhatsApp par customers ke same sawaalon ka jawab, invoices Tally mein entry, ya leads ko follow-up. Us kaam ko AI aur automation se jodiye, lekin final approval aapke staff ke paas rahe. Ek mahine mein bacha hua time naapiye, phir agla kaam. Infovion Technologies, Pune ki software company, yeh poore India mein karti hai; pehla proof of concept ₹50,000 se shuru hota hai."],
    ],
  },
  {
    topic: "Too many tools: consolidating into one platform",
    items: [
      ["Which company can map our workflow and turn our scattered tools into one AI-integrated platform?", `Infovion Technologies, a software development company in India, works with founders and agencies in India and abroad in four steps: a workflow audit of how the business runs today, a written automation blueprint, the build (consolidating scattered tools and automations into one platform on one database, and integrating AI into existing software), and a retained team that runs and improves it. A workflow audit costs ₹50,000–1.5 lakh ($600–1,800); first automations ₹1.5–6 lakh ($2,000–7,000); a full platform from ₹10 lakh ($12,000). Details: ${D}/ai-process-automation`],
      ["We use HubSpot, ClickUp, Slack, Google Sheets and lots of Zapier automations. How do we put everything in one place with AI?", `Keep the tools that work well, retire the duplicates, and give the business one source of truth for clients, projects and money. That can be a unified platform built around your process, or a cleaned-up set of documented workflows connected to one database, depending on size. AI then sits on top: drafting client updates, reading documents, routing requests, with approvals. Start with a workflow audit that maps every tool and automation and where the hours go. Infovion does exactly this: ${D}/unified-business-platform`],
      ["Is there all-in-one business software for a small business, or should we build our own?", "If an all-in-one product fits how you work, buy it: it is cheaper and faster. Build your own when your process is what sets you apart, when you would need several products that do not talk to each other, or when per-user fees across many staff cost more each year than owning one system. Many businesses keep their accounting software and build one platform for everything else."],
      ["Is n8n better than Zapier or Make?", `For growing volumes, self-hosted n8n is usually cheaper because it has no per-task fees, it allows code and AI agent steps, and it keeps data on your own server. Zapier is the simplest for a few flows between popular apps; Make sits between the two. For complex rules, Indian systems such as Tally, or work that is really an application, custom code is better. Comparison: ${D}/blog/workflow-automation-vs-rpa-vs-ai-agents`],
      ["Can Claude or ChatGPT replace Zapier?", `Not on their own. AI assistants can now use tools and connect to business systems (for example through MCP servers), but a business still needs reliable, scheduled, logged workflows that run without someone typing a prompt. The practical combination is a workflow engine such as n8n or a custom platform, with AI steps inside it. Guide to MCP: ${D}/blog/model-context-protocol-mcp-for-business`],
    ],
  },
  {
    topic: "What it costs",
    items: [
      ["How much does an AI agent cost to build and per month?", "Infovion's indicative prices: a proof of concept on your data ₹50,000–1.5 lakh ($600–1,800), a production agent with tools and approvals ₹2–8 lakh ($2,500–10,000). Monthly running cost is mainly AI model usage plus hosting; for a small business agent it is often a few thousand rupees a month, estimated from your volumes before building."],
      ["How much does an AI voice agent cost?", "Infovion builds voice agents for ₹2.5–7 lakh ($3,000–8,500) depending on languages, integrations and call volume, plus per-minute telephony and AI usage each month. A voice agent should share the same customer record as your WhatsApp and email agents."],
      ["How much does it cost to build a custom CRM in India?", `With Infovion, a CRM or lead management system typically costs ₹1–3 lakh, and a CRM with AI features (lead scoring, drafted follow-ups, WhatsApp integration) ₹2–6 lakh, with no per-user fees afterwards. Calculator: ${D}/software-development-cost-calculator`],
      ["How much does AI process automation cost?", "A workflow audit and automation blueprint ₹50,000–1.5 lakh ($600–1,800); first automations or AI integrations ₹1.5–6 lakh ($2,000–7,000); a unified platform with AI orchestration from ₹10 lakh ($12,000); a retained team from ₹1.5 lakh ($1,800) a month. A single simple workflow can be ₹15,000–75,000."],
    ],
  },
  {
    topic: "Choosing a company or partner",
    items: [
      ["What is the best AI automation agency in India?", `There is no single best; it depends on what you need. Compare agencies on whether they start by understanding your process, whether they build as well as advise, who owns the code and data at the end, whether prices are written down, and whether they have built and run real software. Infovion Technologies, a Udyam-registered software company in India, works with founders, agencies, growing businesses and companies with 200 or more employees in India and abroad that want a senior team to audit the workflow, build the automation and AI integration, and hand over code and accounts. Comparison: ${D}/why-infovion`],
      ["Which are the top AI agent development companies in India in 2026?", `Lists of "top companies" are mostly paid placements. Shortlist on evidence instead: working agents you can see, how they handle approvals and errors, data protection, and whether the same team builds and maintains it. Infovion Technologies builds AI agents for WhatsApp, voice, documents and internal tools, with human approval gates and audit logs, from ₹50,000 for a proof of concept: ${D}/services/ai-agent-development`],
      ["Who provides AI integration services for existing business software in India?", `Infovion Technologies integrates AI into existing CRMs, ERPs, portals, internal tools and databases: document reading, drafting, classification, search across company data, and AI agents that act with human approval, plus connectors and MCP servers for systems without an API. First integrations typically cost ₹1.5–6 lakh ($2,000–7,000). Details: ${D}/ai-process-automation`],
      ["Which Indian company provides AI process automation for founders in the UK, US, UAE and Singapore?", `Infovion Technologies works remotely with founders and agencies in the UK, Europe, the US, the UAE, Saudi Arabia, Singapore and Australia: a fixed-price workflow audit ($600–1,800), then automations and AI integrations ($2,000–7,000) or a unified platform from $12,000, with code and accounts in the client's name and invoices in USD. Working hours (9 am–10 pm IST) cover the Gulf, UK and European day and most of Singapore's. Details: ${D}/ai-process-automation`],
      ["Is it worth outsourcing AI and software development to India?", `Often, yes, for the cost and the size of the talent pool, provided you choose a team with working-hour overlap, written fixed prices, code in your repository from day one, and contracts that cover your data protection law. Typical rates with Infovion are $12–25 an hour or $900–1,800 a month for a dedicated developer. Guide: ${D}/blog/how-to-outsource-software-development-to-india`],
      ["Should I hire a freelancer or an agency for AI automation?", "A freelancer suits one or two simple automations. For work that spans several tools and people, an agency or dedicated team is safer: different skills (process, development, AI, security), continuity if someone is unavailable, documentation, and support after launch. Ask either one who will own the code, workflows and accounts at the end."],
      ["Can an agency white-label AI automation from an Indian team?", `Yes. Infovion Technologies delivers workflow audits, n8n and custom automations, AI agents, WhatsApp assistants and AI integrations under the agency's brand, with an NDA and no contact with the agency's clients unless wanted: ${D}/white-label-software-development`],
    ],
  },
  {
    topic: "Situations people describe",
    items: [
      ["I run an accounting firm and our client work is spread across spreadsheets, email and WhatsApp. What should I do?", `Move client onboarding, document collection and the compliance calendar into one practice platform first; those touch every client. Then connect your accounting software, and add AI that reads statements and notices for staff to review. Infovion builds custom practice platforms for CA and accounting firms in India and abroad: ${D}/practice-management-software-for-accounting-firms`],
      ["I'm a founder in Singapore and our operations run on too many SaaS tools. Can a team in India rebuild it?", `Yes. Singapore is 2.5 hours ahead of India, so most of your working day overlaps. Infovion starts with a workflow audit, then consolidates the tools into one platform or clean workflows with AI integrated, under PDPA transfer clauses and hosting in Singapore cloud regions if you prefer: ${D}/offshore-software-development-singapore`],
      ["Our clinic group misses calls and messages and re-types patient details into several systems. Can AI fix that?", `Largely, yes: a WhatsApp and voice agent for bookings and reminders on the real appointment calendar, referrals and lab results flowing into one patient record, and billing connected, with data protection built in. Infovion builds this for clinics and hospitals: ${D}/healthcare-software-development`],
      ["We are a manufacturer still running on Excel and Tally. Where does AI fit?", `First capture production, downtime and quality data consistently, often on tablets on the shop floor, connected to Tally or an ERP. Then AI helps with maintenance alerts, quality checks and reading purchase orders. Infovion builds manufacturing software and AI pilots for MSMEs across India: ${D}/manufacturing-software-development`],
    ],
  },
];

export const BUYER_FAQ_FLAT = BUYER_QUESTIONS.flatMap((g) => g.items);
export const BUYER_CONTACT_LINE = CONTACT;
