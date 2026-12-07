// Link groups shared by the footer (components/Footer.jsx) and the HTML sitemap
// (pages/company/SiteMap.jsx). The footer shows the short columns; the sitemap lists every page,
// so nothing taken out of the footer stops being linked from the site.
import { GRANT_LINKS, HEALTHCARE_LINKS, OFFSHORE_LINKS, SECTOR_LINKS, SERVICE_LINKS, STACK_AUDIENCE_LINKS } from "./siteIndex";
import { SHOWCASE, showcasePath } from "./showcase";

export const FOOTER_COLUMNS = [
  {
    id: "services", title: "Services",
    links: [
      ["/services/custom-software-development", "Custom software engineering"],
      ["/services/ai-agent-development", "AI agents and private AI"],
      ["/services/erp-crm-development", "ERP and CRM"],
      ["/services/ai-automation", "Workflow and AI automation"],
      ["/services/api-integration", "API, MCP and integrations"],
      ["/services/saas-product-development", "SaaS product engineering"],
      ["/services/mobile-app-development", "Mobile apps"],
      ["/services/vibe-coding-help", "AI-built app rescue"],
      ["/services/application-security", "Application security"],
      ["/services", "All 18 services"],
    ],
  },
  {
    id: "products", title: "Products & Blueprints",
    links: [
      ["/school-management-software", "Infovion School ERP"],
      ["/jewellery-management-software", "Infovion JMS"],
      ["/cyvion", "Cyvion security operations"],
      ["/solutions/ai-invoice-processing-tally", "AI invoices to TallyPrime"],
      ["/solutions/hospital-management-system", "Hospital management system"],
      ["/solutions/stone-crusher-erp-software", "Weighbridge and crusher ERP"],
      ["/solutions/ai-customer-support-agent-saas", "AI support agent"],
      ["/unified-business-platform", "Unified business platforms"],
      ["/case-studies", "Case studies"],
    ],
  },
  {
    id: "industries", title: "Industries & Global",
    links: [
      ["/manufacturing-software-development", "Manufacturing"],
      ["/healthcare-software-development", "Healthcare and ABDM"],
      ["/government", "Government and PSUs"],
      ["/software-partner-for-government-tenders", "Tender bidders and SIs"],
      ["/cyvion/banks-financial-services", "Banks and financial services"],
      ["/offshore-software-development-usa", "United States"],
      ["/offshore-software-development-uk", "United Kingdom"],
      ["/offshore-software-development-dubai-uae", "UAE and the Gulf"],
      ["/offshore-software-development-europe", "Europe"],
      ["/edge-grant-singapore", "Singapore and the EDGE grant"],
      ["/grant-funded-software-development", "Grant-funded projects abroad"],
    ],
  },
  {
    id: "resources", title: "Resources & Tools",
    links: [
      ["/software-development-cost-calculator", "Software cost calculator"],
      ["/ai-automation-roi-calculator", "AI automation ROI calculator"],
      ["/hire-developers-india-cost-calculator", "Hire developers: cost"],
      ["/questions", "Questions, answered"],
      ["/blog", "Guides and articles"],
      ["/free-tools", "Free tools"],
      ["/about", "About Infovion"],
      ["/how-we-work", "How we work"],
      ["/company-profile", "Company profile"],
      ["/contact", "Contact"],
    ],
  },
];

const PRODUCTS = [
  ["/school-management-software", "Infovion School ERP"], ["/school-management-software/features", "School ERP features"], ["/school-management-software/portals", "School ERP portals"], ["/school-management-software/pricing", "School ERP pricing"], ["/free-trial", "School ERP free trial"],
  ["/school-management-software-maharashtra", "For Maharashtra schools"], ["/fee-management-software-for-schools", "Fee management"], ["/school-attendance-app", "Attendance app"], ["/school-transport-management-software", "School transport"],
  ["/jewellery-management-software", "Infovion JMS"], ["/infovion-jms-features", "JMS: all features"], ["/jewellery-billing-software", "Jewellery billing software"], ["/jewellery-barcode-software", "Jewellery barcode software"], ["/girvi-software", "Girvi software"], ["/gold-scheme-software", "Gold scheme software"], ["/karigar-management-software", "Orders and karigar"], ["/jewellery-gst-software", "GST for jewellers"], ["/multi-branch-jewellery-software", "Multi-branch jewellery software"], ["/offline-jewellery-billing-software", "Offline jewellery billing"], ["/jewellery-software-in-indian-languages", "Jewellery software in Indian languages"], ["/jewellery-software-uae", "Jewellery software UAE"], ["/jewellery-software-with-tally", "Jewellery software with Tally"], ["/money-lending-software", "Money lending software"],
  ["/cyvion", "Cyvion"], ["/cyvion/ai-soc-analyst", "AI SOC analyst"], ["/cyvion/exposure-management", "Exposure management"], ["/cyvion/banks-financial-services", "Cyvion for banks and finance"],
];

const TOOLS = [
  ["/free-tools", "All free tools"], ["/app-development-cost-calculator", "App development cost calculator"], ["/software-development-cost-calculator", "Software development cost calculator"], ["/hire-developers-india-cost-calculator", "Hire developers in India: cost"], ["/ai-automation-roi-calculator", "AI automation ROI calculator"],
  ["/gold-price-calculator", "Gold price calculator"], ["/dubai-gold-price-calculator", "Dubai gold price calculator"], ["/girvi-interest-calculator", "Girvi interest calculator"], ["/jewellery-bill-formats", "Jewellery bill formats"],
  ["/free-tools/transfer-certificate", "Transfer certificate generator"], ["/free-tools/school-leaving-certificate-marathi", "School leaving certificate (Marathi)"], ["/free-tools/bonafide-certificate", "Bonafide certificate generator"],
];

const COMPANY = [
  ["/", "Home"], ["/about", "About us"], ["/why-infovion", "Why Infovion"], ["/how-we-work", "How we work"], ["/case-studies", "Case studies"], ["/products", "Products"], ["/industries", "Industries"], ["/questions", "Questions, answered"],
  ["/company-profile", "Company profile"], ["/blog", "Blog and guides"], ["/videos", "Videos"], ["/contact", "Contact"], ["/privacy-policy", "Privacy policy"], ["/terms-of-service", "Terms of service"],
];

export const SITEMAP_GROUPS = [
  ["Services", [...SERVICE_LINKS.map((s) => [`/services/${s.slug}`, s.name]), ["/ai-process-automation", "AI process automation"], ["/unified-business-platform", "Unified business platforms"], ["/practice-management-software-for-accounting-firms", "Practice management for accounting firms"]]],
  ["Solution blueprints", SHOWCASE.map((p) => [showcasePath(p), p.short])],
  ["Products", PRODUCTS],
  ["Industries and compliance", [...SECTOR_LINKS, ["/government", "Government and PSUs"], ...HEALTHCARE_LINKS.map(([, p, nav]) => [p, nav])]],
  ["Clients outside India", [["/services/offshore-software-development-india", "Outsourcing software development to India"], ...OFFSHORE_LINKS.map(([, p, nav]) => [p, nav])]],
  ["Grant-funded projects outside India", [["/grant-funded-software-development", "All grant-funded projects"], ...GRANT_LINKS.map(([, p, nav]) => [p, nav])]],
  ["Technologies and partners", STACK_AUDIENCE_LINKS],
  ["Free tools and calculators", TOOLS],
  ["Company", COMPANY],
];
