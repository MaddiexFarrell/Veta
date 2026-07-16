import { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Logos } from "./components/Logos";
import { Stats } from "./components/Stats";
import { SkyStatement } from "./components/SkyStatement";
import { ProductSections } from "./components/ProductSections";
import { HowItWorks } from "./components/HowItWorks";
import { Pricing } from "./components/Pricing";
import { Testimonials } from "./components/Testimonials";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";
import { CaseStudy } from "./components/CaseStudy";

function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return hash;
}

export default function App() {
  const hash = useHashRoute();
  const isCaseStudy = hash.startsWith("#/case-study");

  useEffect(() => {
    if (isCaseStudy) {
      window.scrollTo(0, 0);
      return;
    }
    const id = hash.replace(/^#\/?/, "");
    if (id) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash, isCaseStudy]);

  if (isCaseStudy) {
    return <CaseStudy />;
  }

  return (
    <div className="min-h-screen bg-page text-ink-soft selection:bg-lime/40">
      <Navbar />
      <main>
        <Hero />
        <Logos />
        <Stats />
        <SkyStatement />
        <ProductSections />
        <HowItWorks />
        <Pricing />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
