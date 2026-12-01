
import AboutHero from "../Aboutpages/about-hero";
import Introduction from "../Aboutpages/introduction";
import MissionVision from "../Aboutpages/mission-vision";
import CoreValues from "../Aboutpages/core-values";
import PlatformFeatures from "../Aboutpages/platform-features";
import AboutCTA from "../Aboutpages/about-cta";

function About() {
  return (
    <main className="overflow-hidden bg-[#050505]">
      <AboutHero />
      <Introduction />
      <MissionVision />
      <CoreValues />
      <PlatformFeatures />
      <AboutCTA />
    </main>
  );
}

export default About;
