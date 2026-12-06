import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BrandBackground from "../components/site/BrandBackground";
import { ScrollEffects, ScrollProgress } from "../components/fx/ScrollFx";
import { productOf } from "../lib/sections";

// Every page uses the architectural dark system (.dk, see index.css) except the Cyvion pages,
// which keep their own product world and the brand animation behind them.
const MainLayout = ({ children }) => {
  const { pathname } = useLocation();
  const cyvion = productOf(pathname) === "cyvion";

  // The document background (seen when a page is shorter than the window or when it bounces)
  useEffect(() => {
    document.documentElement.classList.toggle("dk-doc", !cyvion);
  }, [cyvion]);

  return (
    <div className={`relative flex min-h-screen flex-col ${cyvion ? "bg-[#000105] text-slate-300" : "dk"}`} lang="en">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-[4px] focus:bg-[#2563EB] focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-[#fff]"
      >
        Skip to main content
      </a>

      {cyvion && <BrandBackground />}
      <ScrollProgress />
      <ScrollEffects />

      <Navbar />

      <main id="main-content" tabIndex={-1} className="relative z-10 flex-grow outline-none">
        {children}
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;
