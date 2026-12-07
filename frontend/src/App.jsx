/* global __BUILD_DATE__ */
import React, { Suspense, lazy } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { Link } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/company/Home";
import ScrollToTop from "./components/ScrollToTop";
import WhatsAppButton from "./components/WhatsAppButton";
import { beacon, captureFirstTouch, track, watchActions } from "./lib/analytics";
import { breadcrumbSchema, organizationNode } from "./lib/seo";
import { SITE } from "./Data/company";
import { TOP_LEVEL_ROUTES } from "./Data/siteIndex";
import { productOf } from "./lib/sections";

// Company
const Services = lazy(() => import("./pages/company/Services").then((m) => ({ default: m.ServicesIndex })));
const ServicePage = lazy(() => import("./pages/company/Services").then((m) => ({ default: m.ServicePage })));
const Industries = lazy(() => import("./pages/company/Industries"));
const CaseStudies = lazy(() => import("./pages/company/CaseStudies").then((m) => ({ default: m.CaseStudiesIndex })));
const CaseStudy = lazy(() => import("./pages/company/CaseStudies").then((m) => ({ default: m.CaseStudyPage })));
const Products = lazy(() => import("./pages/company/CaseStudies").then((m) => ({ default: m.ProductsIndex })));
const Solution = lazy(() => import("./pages/company/Solutions"));
const Cyvion = lazy(() => import("./pages/cyvion/Cyvion"));
const PlatformPage = lazy(() => import("./pages/company/PlatformPage"));
const WhyInfovion = lazy(() => import("./pages/company/WhyInfovion"));
const Questions = lazy(() => import("./pages/company/Questions"));
const SiteMap = lazy(() => import("./pages/company/SiteMap"));
const GrantHub = lazy(() => import("./pages/company/GrantHub"));
// Free planning calculators for software buyers
const AppCostCalc = lazy(() => import("./pages/tools/CostCalculators").then((m) => ({ default: m.AppCostCalculatorPage })));
const SoftwareCostCalc = lazy(() => import("./pages/tools/CostCalculators").then((m) => ({ default: m.SoftwareCostCalculatorPage })));
const DeveloperCostCalc = lazy(() => import("./pages/tools/CostCalculators").then((m) => ({ default: m.DeveloperCostCalculatorPage })));
const AutomationRoiCalc = lazy(() => import("./pages/tools/CostCalculators").then((m) => ({ default: m.AutomationRoiCalculatorPage })));
const Government = lazy(() => import("./pages/company/Government"));
const HowWeWork = lazy(() => import("./pages/company/HowWeWork"));
const CompanyProfile = lazy(() => import("./pages/company/CompanyProfile"));
const About = lazy(() => import("./pages/company/About"));
const Contact = lazy(() => import("./pages/company/Contact"));
// School ERP
const SchoolHome = lazy(() => import("./pages/school/SchoolHome"));
const Features = lazy(() => import("./pages/school/Features"));
const Portals = lazy(() => import("./pages/school/Portals"));
const Pricing = lazy(() => import("./pages/school/Pricing"));
const FreeTrial = lazy(() => import("./pages/FreeTrial"));
const MaharashtraPage = lazy(() => import("./pages/landing/Landing").then((m) => ({ default: m.MaharashtraPage })));
const FeesPage = lazy(() => import("./pages/landing/Landing").then((m) => ({ default: m.FeesPage })));
const AttendancePage = lazy(() => import("./pages/landing/Landing").then((m) => ({ default: m.AttendancePage })));
const TransportPage = lazy(() => import("./pages/landing/Landing").then((m) => ({ default: m.TransportPage })));
const ToolsIndex = lazy(() => import("./pages/tools/ToolPages").then((m) => ({ default: m.ToolsIndex })));
const LeavingCertificateTool = lazy(() => import("./pages/tools/ToolPages").then((m) => ({ default: m.LeavingCertificateTool })));
const TransferCertificateTool = lazy(() => import("./pages/tools/ToolPages").then((m) => ({ default: m.TransferCertificateTool })));
const BonafideCertificateTool = lazy(() => import("./pages/tools/ToolPages").then((m) => ({ default: m.BonafideCertificateTool })));
const VideosIndex = lazy(() => import("./pages/Videos").then((m) => ({ default: m.VideosIndex })));
const VideoWatch = lazy(() => import("./pages/Videos").then((m) => ({ default: m.VideoWatch })));
// Jewellery (JMS)
const JmsHome = lazy(() => import("./pages/jms/Jms").then((m) => ({ default: m.JmsHome })));
const JmsBilling = lazy(() => import("./pages/jms/Jms").then((m) => ({ default: m.JmsBillingPage })));
const Girvi = lazy(() => import("./pages/jms/Jms").then((m) => ({ default: m.GirviPage })));
const JmsBarcode = lazy(() => import("./pages/jms/Jms").then((m) => ({ default: m.BarcodePage })));
const JmsUae = lazy(() => import("./pages/jms/Jms").then((m) => ({ default: m.UaePage })));
const MoneyLending = lazy(() => import("./pages/jms/Jms").then((m) => ({ default: m.MoneyLendingPage })));
const JmsTally = lazy(() => import("./pages/jms/Jms").then((m) => ({ default: m.TallyPage })));
const JmsFeatures = lazy(() => import("./pages/jms/Jms").then((m) => ({ default: m.JmsFeatureListPage })));
const JmsScheme = lazy(() => import("./pages/jms/Jms").then((m) => ({ default: m.SchemePage })));
const JmsKarigar = lazy(() => import("./pages/jms/Jms").then((m) => ({ default: m.KarigarPage })));
const JmsGst = lazy(() => import("./pages/jms/Jms").then((m) => ({ default: m.GstPage })));
const JmsBranches = lazy(() => import("./pages/jms/Jms").then((m) => ({ default: m.BranchesPage })));
const JmsOffline = lazy(() => import("./pages/jms/Jms").then((m) => ({ default: m.OfflinePage })));
const JmsLanguages = lazy(() => import("./pages/jms/Jms").then((m) => ({ default: m.LanguagesPage })));
const JmsLanguage = lazy(() => import("./pages/jms/Jms").then((m) => ({ default: m.LanguagePage })));
const JMS_LANGS = ["hindi","marathi","gujarati","tamil","telugu","kannada","malayalam","bengali","punjabi"];
const GoldCalc = lazy(() => import("./pages/jms/Calculators").then((m) => ({ default: m.GoldPriceCalculatorPage })));
const DubaiGoldCalc = lazy(() => import("./pages/jms/Calculators").then((m) => ({ default: m.DubaiGoldCalculatorPage })));
const GirviCalc = lazy(() => import("./pages/jms/Calculators").then((m) => ({ default: m.GirviInterestCalculatorPage })));
const FormatsHub = lazy(() => import("./pages/jms/Formats").then((m) => ({ default: m.FormatsHub })));
const FormatPage = lazy(() => import("./pages/jms/Formats").then((m) => ({ default: m.FormatPage })));
const JmsGuide = lazy(() => import("./pages/jms/Jms").then((m) => ({ default: m.GuidePage })));
const JMS_FORMATS = ["jewellery-bill-format", "jewellery-estimate-format", "girvi-receipt-format", "old-gold-purchase-voucher-format", "karigar-issue-slip-format", "uae-jewellery-tax-invoice-format"];
// Healthcare and country pages: service pages at top-level URLs (Data/healthcare.js, Data/offshore.js)
const TOP_LEVEL_SERVICES = TOP_LEVEL_ROUTES;
const JMS_GUIDES = ["gst-on-gold-jewellery", "hsn-code-for-jewellery", "gst-on-old-gold", "uae-vat-on-gold", "jewellery-software-comparison", "tally-for-jewellers", "vyapar-vs-infovion-jms", "marg-vs-infovion-jms"];
// Content & legal
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));

// Once the visitor starts using the page (first scroll, tap or key), fetch the code for the other
// pages in idle time, so moving between pages never waits on the network. Waiting for that first
// interaction keeps the work out of the page's own loading time (skipped with Data Saver on).
const PAGE_MODULES = [
  () => import("./pages/company/Services"),
  () => import("./pages/company/CaseStudies"),
  () => import("./pages/company/Solutions"),
  () => import("./pages/company/PlatformPage"),
  () => import("./pages/company/Industries"),
  () => import("./pages/company/Government"),
  () => import("./pages/company/HowWeWork"),
  () => import("./pages/company/About"),
  () => import("./pages/company/Contact"),
  () => import("./pages/company/CompanyProfile"),
  () => import("./pages/school/SchoolHome"),
  () => import("./pages/school/Features"),
  () => import("./pages/school/Pricing"),
  () => import("./pages/jms/Jms"),
  () => import("./pages/jms/Formats"),
  () => import("./pages/landing/Landing"),
  () => import("./pages/Blog"),
];
if (typeof window !== "undefined" && !navigator.connection?.saveData) {
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 200));
  const prefetch = () => {
    const next = PAGE_MODULES.shift();
    if (next) idle(() => next().catch(() => {}).finally(prefetch));
  };
  const events = ["pointerdown", "keydown", "scroll", "touchstart"];
  const begin = () => {
    events.forEach((e) => window.removeEventListener(e, begin));
    setTimeout(prefetch, 300);
  };
  events.forEach((e) => window.addEventListener(e, begin, { passive: true, once: true }));
}

const globalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    organizationNode(),
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      dateModified: __BUILD_DATE__,
      name: "Infovion Technologies",
      alternateName: "Infovion",
      description: "Software development company in India, headquartered in Pune — custom software, web and mobile apps, ERP, SaaS, AI agents and automation, e-governance — and the makers of Infovion School ERP, Infovion JMS and Cyvion, a security operations platform.",
      publisher: { "@id": `${SITE}/#organization` },
      inLanguage: "en-IN",
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: `${SITE}/blog?q={search_term_string}` },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

// Breadcrumb structured data for pages whose own component does not render a breadcrumb trail
const SCHOOL_CRUMB = ["Infovion School ERP", "/school-management-software"];
const TOOLS_CRUMB = ["Free tools", "/free-tools"];
const CRUMBS = {
  "/blog": [["Blog", "/blog"]],
  "/videos": [SCHOOL_CRUMB, ["Videos", "/videos"]],
  "/free-trial": [SCHOOL_CRUMB, ["Free trial", "/free-trial"]],
  "/school-management-software-maharashtra": [SCHOOL_CRUMB, ["For Maharashtra schools", "/school-management-software-maharashtra"]],
  "/fee-management-software-for-schools": [SCHOOL_CRUMB, ["Fee management", "/fee-management-software-for-schools"]],
  "/school-attendance-app": [SCHOOL_CRUMB, ["Attendance app", "/school-attendance-app"]],
  "/school-transport-management-software": [SCHOOL_CRUMB, ["School transport", "/school-transport-management-software"]],
  "/free-tools/school-leaving-certificate-marathi": [TOOLS_CRUMB, ["School leaving certificate (Marathi)", "/free-tools/school-leaving-certificate-marathi"]],
  "/free-tools/transfer-certificate": [TOOLS_CRUMB, ["Transfer certificate", "/free-tools/transfer-certificate"]],
  "/free-tools/bonafide-certificate": [TOOLS_CRUMB, ["Bonafide certificate", "/free-tools/bonafide-certificate"]],
  "/privacy-policy": [["Privacy policy", "/privacy-policy"]],
  "/terms-of-service": [["Terms of service", "/terms-of-service"]],
};

function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6 py-32">
      <Helmet>
        <title>Page not found | Infovion Technologies</title>
        <meta name="description" content="This page does not exist. Visit Infovion Technologies for software development services, Infovion School ERP and Infovion JMS." />
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="text-center">
        <p className="font-mono text-[13px] text-[#788598]">Error 404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-[#F8FAFC] sm:text-5xl">This page doesn't exist</h1>
        <p className="mt-3 text-[16px] text-[#94A3B8]">The address may be mistyped, or the page may have moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-a px-6 py-3 text-[14px]">Go to the homepage</Link>
          <Link to="/services" className="btn-b px-6 py-3 text-[14px]">Our services</Link>
          <Link to="/school-management-software" className="btn-b px-6 py-3 text-[14px]">School ERP</Link>
        </div>
      </div>
    </div>
  );
}

/** Everything inside the router — shared by the browser app and the build-time prerender. */
export function AppRoutes() {
  const { pathname } = useLocation();
  React.useEffect(() => { captureFirstTouch(); watchActions(); }, []);
  // Anonymous visitor statistics for the console, every page including the first
  React.useEffect(() => { beacon("view"); }, [pathname]);
  // GA4 page views for in-app navigation (the first one is sent by the gtag snippet)
  const first = React.useRef(true);
  React.useEffect(() => {
    if (first.current) { first.current = false; return; }
    track("page_view", { page_path: pathname });
  }, [pathname]);
  const url = SITE + (pathname === "/" ? "/" : pathname.replace(/\/+$/, ""));
  // Link previews (WhatsApp, LinkedIn…) show the image of the part of the site being shared
  const ogImage = `${SITE}/${{ school: "og-school.jpg", jms: "og-jms.jpg" }[productOf(pathname)] ?? "og-image.jpg"}`;
  return (
    <>
      <Helmet>
        <title>Infovion Technologies — Software Development Company in India</title>
        <meta name="description" content="Infovion Technologies is a software development company in India, serving clients across the country and abroad: custom software, websites and web apps, mobile apps, ERP and CRM, SaaS, AI automation and e-governance. Makers of Infovion School ERP and Infovion JMS." />
        <meta name="author" content="Infovion Technologies" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        <meta name="geo.region" content="IN-MH" />
        <meta name="geo.placename" content="Pune, Maharashtra, India" />
        <meta name="geo.position" content="18.5793;73.7535" />
        <meta name="ICBM" content="18.5793, 73.7535" />
        <meta name="google" content="notranslate" />
        <link rel="canonical" href={url} />

        <meta property="og:title" content="Infovion Technologies — Software Development Company in India" />
        <meta property="og:description" content="Custom software, web & mobile apps, ERP, SaaS and AI automation — built, run and supported by one accountable team for clients across India and abroad." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:site_name" content="Infovion Technologies" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Infovion Technologies, software development company in India" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Infovion Technologies — Software Development Company in India" />
        <meta name="twitter:description" content="Custom software, web & mobile apps, ERP, SaaS and AI automation for clients across India and abroad. Makers of Infovion School ERP, JMS and Cyvion." />
        <meta name="twitter:image" content={ogImage} />
        <meta name="twitter:image:alt" content="Infovion Technologies, software development company in India" />

        <meta name="theme-color" content={productOf(pathname) === "cyvion" ? "#05070D" : "#07080A"} />
        <script type="application/ld+json">{JSON.stringify(globalSchema)}</script>
        {CRUMBS[pathname.replace(/\/+$/, "")] && <script type="application/ld+json">{JSON.stringify(breadcrumbSchema(CRUMBS[pathname.replace(/\/+$/, "")]))}</script>}
      </Helmet>

      <ScrollToTop />
      <WhatsAppButton />
      <MainLayout>
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/grant-funded-software-development" element={<GrantHub />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            {TOP_LEVEL_SERVICES.map(([path, slug]) => (
              <Route key={slug} path={path} element={<ServicePage slug={slug} />} />
            ))}
            <Route path="/industries" element={<Industries />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/case-studies/:slug" element={<CaseStudy />} />
            <Route path="/solutions/:slug" element={<Solution />} />
            <Route path="/ai-process-automation" element={<PlatformPage slug="ai-process-automation" />} />
            <Route path="/unified-business-platform" element={<PlatformPage slug="unified-business-platform" />} />
            <Route path="/practice-management-software-for-accounting-firms" element={<PlatformPage slug="practice-management-software-for-accounting-firms" />} />
            <Route path="/cyvion" element={<Cyvion page="home" />} />
            <Route path="/cyvion/ai-soc-analyst" element={<Cyvion page="soc" />} />
            <Route path="/cyvion/exposure-management" element={<Cyvion page="exposure" />} />
            <Route path="/cyvion/banks-financial-services" element={<Cyvion page="banks" />} />
            <Route path="/app-development-cost-calculator" element={<AppCostCalc />} />
            <Route path="/software-development-cost-calculator" element={<SoftwareCostCalc />} />
            <Route path="/hire-developers-india-cost-calculator" element={<DeveloperCostCalc />} />
            <Route path="/ai-automation-roi-calculator" element={<AutomationRoiCalc />} />
            <Route path="/products" element={<Products />} />
            <Route path="/government" element={<Government />} />
            <Route path="/how-we-work" element={<HowWeWork />} />
            <Route path="/company-profile" element={<CompanyProfile />} />
            <Route path="/about" element={<About />} />
            <Route path="/why-infovion" element={<WhyInfovion />} />
            <Route path="/questions" element={<Questions />} />
            <Route path="/sitemap" element={<SiteMap />} />
            <Route path="/contact" element={<Contact />} />

            <Route path="/school-management-software" element={<SchoolHome />} />
            <Route path="/school-management-software/features" element={<Features />} />
            <Route path="/school-management-software/portals" element={<Portals />} />
            <Route path="/school-management-software/pricing" element={<Pricing />} />
            <Route path="/free-trial" element={<FreeTrial />} />
            <Route path="/free-tools" element={<ToolsIndex />} />
            <Route path="/school-management-software-maharashtra" element={<MaharashtraPage />} />
            <Route path="/fee-management-software-for-schools" element={<FeesPage />} />
            <Route path="/school-attendance-app" element={<AttendancePage />} />
            <Route path="/school-transport-management-software" element={<TransportPage />} />
            <Route path="/free-tools/school-leaving-certificate-marathi" element={<LeavingCertificateTool />} />
            <Route path="/free-tools/transfer-certificate" element={<TransferCertificateTool />} />
            <Route path="/free-tools/bonafide-certificate" element={<BonafideCertificateTool />} />
            <Route path="/videos" element={<VideosIndex />} />
            <Route path="/videos/:slug" element={<VideoWatch />} />

            <Route path="/jewellery-management-software" element={<JmsHome />} />
            <Route path="/jewellery-billing-software" element={<JmsBilling />} />
            <Route path="/girvi-software" element={<Girvi />} />
            <Route path="/jewellery-barcode-software" element={<JmsBarcode />} />
            <Route path="/jewellery-software-uae" element={<JmsUae />} />
            <Route path="/money-lending-software" element={<MoneyLending />} />
            <Route path="/jewellery-software-with-tally" element={<JmsTally />} />
            <Route path="/infovion-jms-features" element={<JmsFeatures />} />
            <Route path="/gold-scheme-software" element={<JmsScheme />} />
            <Route path="/karigar-management-software" element={<JmsKarigar />} />
            <Route path="/jewellery-gst-software" element={<JmsGst />} />
            <Route path="/multi-branch-jewellery-software" element={<JmsBranches />} />
            <Route path="/offline-jewellery-billing-software" element={<JmsOffline />} />
            <Route path="/jewellery-software-in-indian-languages" element={<JmsLanguages />} />
            {JMS_LANGS.map((l) => (
              <Route key={l} path={`/jewellery-software-${l}`} element={<JmsLanguage lang={l} />} />
            ))}
            <Route path="/gold-price-calculator" element={<GoldCalc />} />
            <Route path="/dubai-gold-price-calculator" element={<DubaiGoldCalc />} />
            <Route path="/girvi-interest-calculator" element={<GirviCalc />} />
            <Route path="/jewellery-bill-formats" element={<FormatsHub />} />
            {JMS_FORMATS.map((s) => (
              <Route key={s} path={`/${s}`} element={<FormatPage slug={s} />} />
            ))}
            {JMS_GUIDES.map((s) => (
              <Route key={s} path={`/${s}`} element={<JmsGuide slug={s} />} />
            ))}

            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms-of-service" element={<TermsOfService />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </>
  );
}

function App() {
  return (
    <HelmetProvider>
      <Router>
        <AppRoutes />
      </Router>
    </HelmetProvider>
  );
}

export default App;
