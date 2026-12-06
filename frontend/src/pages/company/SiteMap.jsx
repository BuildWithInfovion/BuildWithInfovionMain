// The HTML sitemap: every public page, grouped, as plain links. The footer keeps short columns;
// this page keeps the full set linked from the site (Data/siteLinks.js).
import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { PageHero } from "../../components/site/Ui";
import { SITEMAP_GROUPS } from "../../Data/siteLinks";
import { SITE } from "../../Data/company";
import { breadcrumbSchema } from "../../lib/seo";

export default function SiteMap() {
  const title = "Sitemap: Every Page on infovion.in | Infovion";
  const description = "Every page on the Infovion site in one list: services, solution blueprints, products, industries, country pages, free tools and calculators, and company pages.";
  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={`${SITE}/sitemap`} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={`${SITE}/sitemap`} />
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema([["Sitemap", "/sitemap"]]))}</script>
      </Helmet>

      <PageHero trail={[["Sitemap", "/sitemap"]]} kicker="Sitemap" title="Every page on infovion.in"
        sub="Services, solution blueprints, products, industries, pages for clients outside India, free tools and company pages. Articles are listed on the blog." />

      <section className="pb-24">
        <div className="mx-auto grid max-w-6xl gap-x-10 gap-y-14 px-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
          {SITEMAP_GROUPS.map(([group, links]) => (
            <nav key={group} aria-label={group}>
              <h2 className="border-b border-white/[0.08] pb-3 text-[15px] font-semibold text-white">{group}</h2>
              <ul className="mt-4 space-y-2">
                {links.map(([to, label]) => (
                  <li key={to}><Link to={to} className="text-[14px] text-slate-400 transition-colors hover:text-white">{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label="Machine-readable files">
            <h2 className="border-b border-white/[0.08] pb-3 text-[15px] font-semibold text-white">For search engines and AI assistants</h2>
            <ul className="mt-4 space-y-2">
              {[["/sitemap.xml", "sitemap.xml"], ["/llms.txt", "llms.txt"], ["/llms-full.txt", "llms-full.txt"], ["/rss.xml", "RSS feed"]].map(([href, label]) => (
                <li key={href}><a href={href} className="font-mono text-[13px] text-slate-400 transition-colors hover:text-white">{label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
