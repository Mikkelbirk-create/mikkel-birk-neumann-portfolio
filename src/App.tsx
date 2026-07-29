import { About } from "./components/About";
import { AnalyticsConsentBanner } from "./components/AnalyticsConsent";
import { Approach } from "./components/Approach";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Skills } from "./components/Skills";
import { Work } from "./components/Work";
import { useEffect } from "react";

function Portfolio() {
  useEffect(() => {
    if (!window.location.hash) return;
    const id = decodeURIComponent(window.location.hash.slice(1));
    window.requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <Approach />
        <Work />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <AnalyticsConsentBanner />
    </>
  );
}

export default function App() {
  return <Portfolio />;
}
