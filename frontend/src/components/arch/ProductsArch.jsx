// Our own products, side by side: a real screen from each, what it is for, three proof points and
// the way in. Cyvion's screen is dark because the product is.
import React from "react";
import { Link } from "react-router-dom";

const PRODUCTS = [
  {
    name: "Infovion School ERP", tag: "School management software", status: "In production · 30-day free trial", to: "/school-management-software", cs: "/case-studies/school-erp-platform",
    img: ["/product/dashboard-900.webp", "Infovion School ERP dashboard showing students, fee collection, dues and attendance"],
    body: "A multi-tenant platform for K-12 schools covering admissions, fees, attendance, examinations, transport, certificates and parent communication, with separate portals for eight roles.",
    points: ["Fee collection by UPI directly to the school's account", "Report cards, certificates and receipts generated as PDF", "Parent and staff mobile access"],
    price: "₹150 per student per year",
  },
  {
    name: "Infovion JMS", tag: "Jewellery management software", status: "Available · free demo on a call", to: "/jewellery-management-software", cs: "/case-studies/jewellery-management-system",
    img: ["/product/jms/billing-900.webp", "New bill in Infovion JMS with scanned pieces, weights, rates and making charges"],
    body: "Software for jewellery shops in India and abroad: billing by weight and purity, barcode tags and scanning, stock audit, girvi loans, customer credit and GST or VAT invoices.",
    points: ["Barcode tags, billing by scan and stock audit", "Girvi register with interest calculated to date", "Tally export for the accountant"],
    price: "10 Indian languages",
  },
  {
    name: "Cyvion", tag: "AI security operations and exposure management", status: "Early access · demo on request", to: "/cyvion",
    img: ["/product/cyvion/overview-900.webp", "Cyvion console overview with six cases awaiting a decision and the funnel from events to alerts"],
    body: "For enterprise security teams, banks and financial institutions: Cyvion investigates every alert your SIEM and EDR raise, shows what an attacker can reach in your estate, and keeps the evidence an auditor asks for.",
    points: ["Every alert triaged, with the evidence behind each verdict", "Exposure found, ranked by known exploitation and proven", "Incident reports drafted for CERT-In's six-hour clock"],
    price: "Hosted or inside your network",
  },
];

export default function ProductsArch() {
  return (
    <section id="products" className="arch-sec scroll-mt-24 py-24 sm:py-28" data-rv="">
      <div className="arch-wrap">
        <div className="arch-grid items-end gap-y-4">
          <div className="col-span-12 lg:col-span-7">
            <p className="idx">06 — Products</p>
            <h2 className="display mt-4 text-[2.1rem] leading-[1.05] sm:text-5xl">Software we build and operate ourselves</h2>
          </div>
          <p className="col-span-12 max-w-md text-[15px] leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            Alongside client work we run three products: two in daily use in schools and jewellery shops, and Cyvion, a security operations platform in early access.
          </p>
        </div>

        <div className="mt-14 grid gap-px border border-line bg-line lg:grid-cols-3" data-stagger>
          {PRODUCTS.map((p, i) => (
            <article key={p.name} className="flex flex-col bg-paper">
              <Link to={p.to} className="group block overflow-hidden border-b border-line bg-surface p-4" tabIndex={-1} aria-hidden="true">
                <img src={p.img[0]} alt="" width="900" height="562" loading="lazy" decoding="async"
                  className="block aspect-[900/562] w-full border border-line object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015]" />
              </Link>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="flex items-baseline justify-between gap-3"><span className="idx">{String(i + 1).padStart(2, "0")} / 03</span><span className="font-mono text-[11px] text-[#34D399]">{p.status}</span></p>
                <h3 className="display mt-4 text-[1.6rem]">{p.name}</h3>
                <p className="mt-1 text-[13.5px] font-medium text-ink">{p.tag}</p>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{p.body}</p>
                <ul className="mt-5 border-t border-line">
                  {p.points.map((t) => <li key={t} className="border-b border-line py-2.5 text-[14px] text-ink">{t}</li>)}
                </ul>
                <p className="mt-4 font-mono text-[12px] text-faint">{p.price}</p>
                <p className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6">
                  <Link to={p.to} className="text-[14px] font-medium text-accent-text underline decoration-[rgba(96,165,250,.35)] underline-offset-4 hover:decoration-accent-text">{p.name} overview</Link>
                  {p.cs && <Link to={p.cs} className="text-[14px] font-medium text-ink underline decoration-line2 underline-offset-4 hover:decoration-ink">{p.name} case study</Link>}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
