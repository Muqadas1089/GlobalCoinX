
import Hero from "../home pages/hero";
import Highlights from "../home pages/highlights";
import Features from "../home pages/features";
import HowItWorks from "../home pages/how-it-works";
import PackagesPreview from "../home pages/Preview";
import TrustSection from "../home pages/TrustSection";
import FaqSection from "../home pages/FaqSection";
import FinalCTA from "../home pages/FinalCTA";

function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050505]">
      <Hero />
      <Highlights />
      <Features />
      <HowItWorks />
      <PackagesPreview />
      <TrustSection />
      <FaqSection />
      <FinalCTA />
    </main>
  );
}

export default HomePage;
