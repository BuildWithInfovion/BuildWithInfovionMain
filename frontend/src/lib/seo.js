// Structured-data helpers shared by every page (schema.org JSON-LD).
import { COMPANY, SITE, fullAddress } from "../Data/company";
import { SERVICE_LINKS } from "../Data/siteIndex";

export const abs = (path) => (path.startsWith("http") ? path : `${SITE}${path === "/" ? "/" : path}`);

export const ORG_ID = `${SITE}/#organization`;

/** A page title with the brand suffix only when the whole still fits in 60 characters. */
export const fitTitle = (base, suffix = " | Infovion") => ((base + suffix).length <= 60 ? base + suffix : base);

/** [["Services", "/services"], ["Web development", "/services/web-development"]] → BreadcrumbList */
export const breadcrumbSchema = (trail) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ...trail].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: abs(path),
  })),
});

/** [[question, answer], …] → FAQPage */
export const faqSchema = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

export const serviceSchema = (s) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE}${s.path ?? `/services/${s.slug}`}#service`,
  name: s.name,
  serviceType: s.name,
  description: s.answer,
  url: `${SITE}${s.path ?? `/services/${s.slug}`}`,
  provider: { "@id": ORG_ID },
  areaServed: s.countries ? s.countries.map((name) => ({ "@type": "Country", name })) : [{ "@type": "Country", name: "India" }, { "@type": "Place", name: "Worldwide" }],
  audience: { "@type": "BusinessAudience", audienceType: s.fit.join(", ") },
  // Price range in the client's own currency, where the page quotes one (grant pages)
  ...(s.priceSpec && {
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: s.priceSpec.currency,
      lowPrice: s.priceSpec.low,
      highPrice: s.priceSpec.high,
      url: `${SITE}${s.path ?? `/services/${s.slug}`}#cost`,
      seller: { "@id": ORG_ID },
    },
  }),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: `${s.name} — what we build`,
    itemListElement: s.build.map(([name, description]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, description } })),
  },
});

// The company, sitewide: an Organization that is also a local ProfessionalService (address, hours, geo).
export const organizationNode = () => {
  const a = COMPANY.address;
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: COMPANY.name,
    alternateName: ["Infovion", "Infovion Tech"],
    disambiguatingDescription: "Infovion Technologies, a software company at Mahalunge, Pune, India (www.infovion.in); not Infysion Technologies or InfoVision Labs.",
    url: SITE,
    logo: { "@type": "ImageObject", url: `${SITE}/icon-512.png`, width: 512, height: 512 },
    image: `${SITE}/og-image.jpg`,
    description:
      "Infovion Technologies is a software development company in India, headquartered in Pune, that works with clients across India and abroad. It builds custom software, websites and web apps, mobile apps, ERP and CRM systems, SaaS products, AI process automation and AI integration for founders, agencies, businesses from startups to companies with 200 or more employees, and government: it maps how a business runs today and rebuilds its scattered tools and workflows as one AI-integrated platform. It also makes three products: Infovion School ERP (school management software), Infovion JMS (jewellery management software) and Cyvion (an AI SOC analyst and exposure management platform, in early access).",
    slogan: "We build the software your business runs on.",
    keywords: "software development company in India, custom software development company, app development company, app development agency, website design and development company, web development agency, AI agent and chatbot development company, AI automation agency, ERP and CRM software development company, React, Node.js and React Native development company, white-label development partner for agencies, dedicated developers in India, staff augmentation, IT services company, workflow automation company, workflow automation services, business process automation services, AI workflow automation, AI automation agency, AI automation company in India, n8n automation agency, n8n workflow automation, Zapier alternative, invoice processing automation, back office automation, client onboarding automation, CRM and ERP automation, WhatsApp automation for business, agentic workflows, unified business platform, AI orchestration layer, practice management software for accounting firms, DPDP compliance for software, DPDP Act compliance checklist, UAE e-invoicing integration, MCP server development, WhatsApp AI agent development, AI for MSMEs, AI in manufacturing, build vs buy software, AI process automation company, AI integration services, AI integration company in India, integrate AI into business processes, AI implementation partner, AI automation consulting for small businesses, process automation companies in India, workflow automation consultant, workflow audit, tool consolidation, AI-powered ERP, custom CRM with AI, internal tools development, white-label AI automation agency, AI automation agency UK, AI automation agency USA, AI automation agency Dubai, workflow automation Singapore, EDGE grant digitalisation partner Singapore, PSG grant vendor alternative, private AI agents on-premises, enterprise MCP orchestration, offshore AI product engineering, vibe coding production rescue, GIGW STQC ready portals, TallyPrime API integration, Hindi and Marathi voice agents",
    foundingLocation: { "@type": "Place", name: "Pune, Maharashtra, India" },
    email: COMPANY.email,
    telephone: COMPANY.phone.replace(/\s/g, ""),
    priceRange: "₹₹",
    currenciesAccepted: "INR, USD",
    paymentAccepted: "Bank transfer, UPI",
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street,
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.countryCode,
    },
    geo: { "@type": "GeoCoordinates", latitude: COMPANY.geo.lat, longitude: COMPANY.geo.lng },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress())}`,
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: COMPANY.hoursSpec.days, opens: COMPANY.hoursSpec.opens, closes: COMPANY.hoursSpec.closes }],
    // All of India first (the office is in Pune; clients are anywhere), then the main business cities, then abroad.
    areaServed: [
      { "@type": "Country", name: "India" },
      ...["Pune", "Mumbai", "Bengaluru", "Delhi", "Hyderabad", "Chennai", "Ahmedabad", "Kolkata", "Nagpur", "Nashik", "Surat", "Jaipur", "Indore", "Coimbatore", "Lucknow", "Chandigarh"].map((name) => ({ "@type": "City", name })),
      ...["United States", "United Kingdom", "United Arab Emirates", "Saudi Arabia", "Australia", "New Zealand", "Canada", "Germany", "Netherlands", "Ireland", "France", "Sweden", "Singapore"].map((name) => ({ "@type": "Country", name })),
      { "@type": "AdministrativeArea", name: "European Union" },
      { "@type": "Place", name: "Worldwide" },
    ],
    identifier: [{ "@type": "PropertyValue", propertyID: "Udyam Registration Number (MSME, Government of India)", value: COMPANY.udyam }],
    knowsAbout: [
      "Custom software development", "Web application development", "Website development", "Mobile app development", "Progressive web apps",
      "ERP software development", "CRM development", "SaaS product development", "MVP development", "UI/UX design", "AI automation", "AI process automation", "AI integration services", "Workflow audits and automation blueprints", "Workflow automation", "Business process automation", "n8n workflow automation", "Agentic workflows", "Model Context Protocol (MCP) servers", "UAE e-invoicing integration", "AI orchestration layer", "Unified business platforms", "Practice management software for accounting firms", "AI agent development", "Retrieval-augmented generation (RAG)", "WhatsApp Business API chatbots", "AI invoice processing", "Cloud and DevOps",
      "API integration", "MIS and dashboards", "E-governance software", "GIGW 3.0", "School management software", "Jewellery management software",
      "Software maintenance and AMC", "On-demand software development", "Application security", "OWASP Top 10", "DPDP Act compliance", "Fixing apps built with AI coding tools (vibe coding)",
      "Offshore software development", "IT outsourcing to India", "Dedicated developers", "White-label development", "GDPR standard contractual clauses", "Arabic RTL applications", "ZATCA e-invoicing integration",
      "Security operations (SOC) automation", "AI SOC analyst", "Alert triage", "Exposure management", "Continuous threat exposure management (CTEM)", "Vulnerability scanning", "CERT-In incident reporting", "Manufacturing ERP", "Shop floor and OEE monitoring", "Robotics software", "ROS 2 integration", "CSR project software", "Beneficiary MIS", "Government tender software development", "GeM and CPPP tenders", "Constituency management software", "Citizen grievance management", "Private software development", "Family office software", "Stone crusher and quarry ERP", "Real estate CRM", "Healthcare software development", "Hospital management systems", "ABDM integration", "HL7 FHIR", "WCAG 2.2 accessibility audits", "Pharmaceutical software", "21 CFR Part 11",
      "AI-native product engineering", "Private LLM deployment", "On-premises and VPC AI agents", "Enterprise MCP and API orchestration", "Human-in-the-loop AI governance", "Prompt-injection guardrails", "LLM evaluations (evals)", "Vibe-coding production rescue", "Zero-trust architecture", "SOC 2 readiness", "ISO 27001 readiness", "GDPR compliance engineering", "DPDP compliance engineering", "Data residency in India", "Multilingual voice agents (English, Hindi, Marathi)", "TallyPrime integration", "GSTIN validation", "Accounts payable and receivable automation", "STQC website quality certification readiness", "CERT-In 6-hour incident reporting", "AI SIEM and EDR alert triage", "ABHA-linked hospital management systems", "Weighbridge ERP", "Singapore EDGE grant digitalisation projects", "Productivity Solutions Grant (PSG) successor projects",
    ],
    sameAs: Object.values(COMPANY.socials).concat(COMPANY.productHunt),
    contactPoint: [
      { "@type": "ContactPoint", telephone: COMPANY.phone.replace(/\s/g, ""), contactType: "sales", areaServed: ["IN", "Worldwide"], availableLanguage: ["English", "Hindi", "Marathi"] },
      { "@type": "ContactPoint", email: COMPANY.email, contactType: "customer support", areaServed: ["IN", "Worldwide"] },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        name: "WhatsApp (international clients)",
        telephone: COMPANY.whatsapp.replace(/\s/g, ""),
        url: `https://wa.me/${COMPANY.whatsappNumber}`,
        areaServed: ["US", "GB", "AE", "SA", "AU", "NZ", "CA", "DE", "NL", "IE", "SG", "IN"],
        availableLanguage: ["English", "Hindi", "Marathi"],
        hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: COMPANY.hoursSpec.days, opens: COMPANY.hoursSpec.opens, closes: COMPANY.hoursSpec.closes, description: "India Standard Time (UTC+5:30)" },
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Software engineering and AI services",
      itemListElement: SERVICE_LINKS.map((sv) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: sv.name, description: sv.card, url: `${SITE}/services/${sv.slug}` },
      })),
    },
    makesOffer: [
      { "@type": "Offer", itemOffered: { "@id": `${SITE}/school-management-software#software` } },
      { "@type": "Offer", itemOffered: { "@id": `${SITE}/jewellery-management-software#software` } },
      { "@type": "Offer", itemOffered: { "@id": `${SITE}/cyvion#software` } },
    ],
  };
};
