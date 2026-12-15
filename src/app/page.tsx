import About from "./components/About";
import Benefits from "./components/Benefits";
import BulkBanner from "./components/BulkBanner";
import ContactSection from "./components/ContactSection";
import FAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCTA";
import Hero from "./components/Hero";
import Process from "./components/Process";
import ServiceAreas from "./components/ServiceAreas";
import Services from "./components/Services";
import WorkingHours from "./components/WorkingHours";

export default function HomePage() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-amber-500 focus:px-4 focus:py-3 focus:font-bold focus:text-black"
      >
        Skip to content
      </a>

      <main
        id="main-content"
        className="min-h-screen overflow-hidden bg-[#0b1420] text-white"
      >
        <Hero />
        <ServiceAreas />
        <Benefits />
        <Services />
        <BulkBanner />
        <Process />
        <About />
        <WorkingHours />
        <ContactSection />
        <FinalCTA />
        <FAQ />
      </main>
    </>
  );
}
