import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import ScrollStack from "@/components/ScrollStack";
import Pillars from "@/components/Pillars";
import Outcomes from "@/components/Outcomes";
import Statement from "@/components/Statement";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TrustStrip />
        <ScrollStack />
        <Pillars />
        <Outcomes />
        <Statement />
      </main>
    </>
  );
}
