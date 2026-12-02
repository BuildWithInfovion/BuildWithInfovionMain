// Questions buyers ask about AI, automation and software, in their own words, answered on one
// page (Data/buyerQuestions.js). Each answer is an ordinary, readable paragraph in the page, and the
// whole set is marked up as one FAQPage, so search engines and AI assistants can quote it.
import React from "react";
import { Helmet } from "react-helmet-async";
import { ArrowRight, MessageCircle } from "lucide-react";
import { GhostButton, GlowButton } from "../../components/fx/Fx";
import { CtaBand, PageHero } from "../../components/site/Ui";
import { BUYER_QUESTIONS, BUYER_FAQ_FLAT } from "../../Data/buyerQuestions";
import { COMPANY, SITE } from "../../Data/company";
import { faqSchema } from "../../lib/seo";

const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
// Plain text in the data carries full URLs; on the page they become links to our own pages.
function Answer({ text }) {
  const parts = text.split(/(https:\/\/www\.infovion\.in\/[^\s,;)]*)/g);
  return (
    <p className="text-[15px] leading-relaxed text-slate-300">
      {parts.map((p, i) => (p.startsWith("https://www.infovion.in/")
        ? <a key={i} href={p.replace(SITE, "") || "/"} className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">{p.replace(SITE, "infovion.in")}</a>
        : <React.Fragment key={i}>{p}</React.Fragment>))}
    </p>
  );
}

export default function Questions() {
  const title = "AI Automation & Software Questions, Answered | Infovion";
  const description = "Straight answers to what founders ask about AI and automation: how to start, which tools, what it costs, and how to choose a company in India or abroad.";
  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={`${SITE}/questions`} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={`${SITE}/questions`} />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <script type="application/ld+json">{JSON.stringify(faqSchema(BUYER_FAQ_FLAT))}</script>
      </Helmet>

      <PageHero trail={[["Questions", "/questions"]]} kicker="Questions buyers ask" title="Questions about AI, automation and software, answered plainly"
        sub="The questions founders, agencies and business owners actually ask, in their words: how to start with AI, what to do about too many tools, what it costs, and how to choose a partner in India or abroad.">
        <GlowButton to="/ai-process-automation">AI process automation <ArrowRight className="h-4 w-4" /></GlowButton>
        <GhostButton href={`https://wa.me/${COMPANY.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello Infovion, I have a question about automating my business.")}`}><MessageCircle className="h-4 w-4" /> Ask on WhatsApp</GhostButton>
      </PageHero>

      <section className="pb-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <nav aria-label="Topics" className="flex flex-wrap gap-2">
            {BUYER_QUESTIONS.map((g) => (
              <a key={g.topic} href={`#${slug(g.topic)}`} className="rounded-full border border-white/10 px-3.5 py-1.5 text-[13px] text-slate-300 transition-colors hover:border-white/25 hover:text-white">{g.topic}</a>
            ))}
          </nav>
        </div>
      </section>

      {BUYER_QUESTIONS.map((g) => (
        <section key={g.topic} id={slug(g.topic)} className="scroll-mt-24 py-10 sm:py-14">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.6fr]">
            <h2 className="font-display text-[1.6rem] font-bold leading-tight tracking-tight text-white sm:text-[2rem]">{g.topic}</h2>
            <div className="border-t border-white/10">
              {g.items.map(([q, a]) => (
                <div key={q} className="border-b border-white/10 py-6">
                  <h3 className="font-display text-[17px] font-semibold text-white">{q}</h3>
                  <div className="mt-3"><Answer text={a} /></div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <CtaBand title="Have a question that is not here?" sub="Tell us how your business runs today and what you want to change. You get a straight answer, even when the answer is that you do not need us." primary={["Ask us", "/contact"]} whatsappText="Hello Infovion, I have a question about automating my business." />
    </>
  );
}
