import HeroV2 from "@/components/homepage/HeroV2";
import ProblemAwareness from "@/components/homepage/ProblemAwareness";
import Transformation from "@/components/homepage/Transformation";
import TerminalCapabilities from "@/components/homepage/TerminalCapabilities";
import OutcomesShowcase from "@/components/homepage/OutcomesShowcase";
import Lifecycle from "@/components/homepage/Lifecycle";
import WhyElixir from "@/components/WhyElixir";
import FounderSpotlight from "@/components/homepage/FounderSpotlight";
import HomeContactSection from "@/components/homepage/HomeContactSection";

export default function Home() {
  return (
    <>
      <HeroV2 />
      <ProblemAwareness />
      <Transformation />
      <TerminalCapabilities />
      <OutcomesShowcase />
      <Lifecycle />
      <WhyElixir />
      <FounderSpotlight />
      <HomeContactSection />
    </>
  );
}
