import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import ScrollGradientReveal from "@/components/ui/ScrollGradientReveal";
import Pitch from "@/components/sections/Pitch";
import Circle from "@/components/sections/Circle";
import Journey from "@/components/sections/Journey";
import Experiences from "@/components/sections/Experiences";
import Calendar from "@/components/sections/Calendar";
import Rewards from "@/components/sections/Rewards";
import HowToJoin from "@/components/sections/HowToJoin";
import Accelerator from "@/components/sections/Accelerator";
import FooterCta from "@/components/sections/FooterCta";

export default function Home() {
  return (
    <main style={{ background: "#0a0a0a", minHeight: "100vh" }}>
      <Navbar />
      <Hero />

      {/* Scroll-reveal transition: dark → gold hill → dark, text teaser */}
      <ScrollGradientReveal
        beforeColor="#0a0a0a"
        gradient={["#1a0800", "#5c3200", "#b8860b", "#d4af37", "#b8860b"]}
        afterColor="#0a0a0a"
        scrollLength={2.5}
        waveHeight={0.65}
        waveWidth={0.3}
        wavePosition={0.5}
        softness={0.42}
        grain={5}
        smoothness={0.1}
        beforeText="Everyone scrolls."
        beforeText2="A few get paid."
        beforeTextColor="#ffffff"
        beforeTextColor2="rgba(212,175,55,0.7)"
        beforePosition="center"
        afterText="Your 45 days"
        afterText2="start here."
        afterTextColor="#ffffff"
        afterTextColor2="rgba(212,175,55,0.65)"
        afterPosition="center"
        fontSize={52}
        tabletFontSize={40}
        phoneFontSize={30}
        fontWeight={100}
        letterSpacing="0.04em"
        lineHeight={1.15}
      />

      <Pitch />

      {/* Scroll-reveal transition before Circle */}
      <ScrollGradientReveal
        beforeColor="#0a0a0a"
        gradient={["#1a0800", "#5c3200", "#b8860b", "#d4af37", "#b8860b"]}
        afterColor="#0d0d0d"
        scrollLength={2.2}
        waveHeight={0.65}
        waveWidth={0.3}
        wavePosition={0.5}
        softness={0.42}
        grain={5}
        smoothness={0.1}
        beforeText=""
        beforeText2=""
        afterText="Who you'll"
        afterText2="be around."
        afterTextColor="#ffffff"
        afterTextColor2="rgba(212,175,55,0.7)"
        afterPosition="center"
        fontSize={52}
        tabletFontSize={40}
        phoneFontSize={30}
        fontWeight={100}
        letterSpacing="0.04em"
        lineHeight={1.15}
      />

      <Circle />
      <Journey />
      <Experiences />
      <Calendar />
      <Rewards />
      <HowToJoin />
      <Accelerator />
      <FooterCta />
    </main>
  );
}
