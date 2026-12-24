// Direction: Made to measure. Blue cloth and pattern paper alternate, wine lining for the agents, one yellow accent.
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhatIBuild from "@/components/WhatIBuild";
import Work from "@/components/Work";
import Demos from "@/components/Demos";
import HowIWork from "@/components/HowIWork";
import About from "@/components/About";
import Contact from "@/components/Contact";
import AgentBrain from "@/components/AgentBrain";
import HashScroll from "@/components/HashScroll";
import JsonLd from "@/components/JsonLd";
import { homeGraph } from "@/lib/schema";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd data={homeGraph()} />
      <HashScroll />
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <Work />
        <AgentBrain />
        <Demos />
        <HowIWork />
        <div className="zone-light paper px-5 py-20 sm:px-6 md:py-28">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-20 lg:grid-cols-2 lg:gap-24">
            <WhatIBuild />
            <About />
          </div>
        </div>
        <Contact />
      </main>
    </>
  );
}
