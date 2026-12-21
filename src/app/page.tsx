import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Pitch from "@/components/sections/Pitch";
import Circle from "@/components/sections/Circle";
import Journey from "@/components/sections/Journey";
import Experiences from "@/components/sections/Experiences";
import Calendar from "@/components/sections/Calendar";
import Rewards from "@/components/sections/Rewards";
import HowToJoin from "@/components/sections/HowToJoin";
import Accelerator from "@/components/sections/Accelerator";
import FooterCta from "@/components/sections/FooterCta";
import PaperPlane from "@/components/shared/PaperPlane";

export default function Home() {
  return (
    <main style={{ background: "#0a0a0a", minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <Pitch />
      <Circle />
      <Journey />
      <Experiences />
      <Calendar />
      <Rewards />
      <HowToJoin />
      <Accelerator />
      <FooterCta />
      <PaperPlane />
    </main>
  );
}
