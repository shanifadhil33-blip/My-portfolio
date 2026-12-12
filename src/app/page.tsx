// Direction: clean editorial. Dark and light zones alternate, one sky accent, CSS 3D where it explains something.
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhatIBuild from "@/components/WhatIBuild";
import Work from "@/components/Work";
import UpworkCard from "@/components/UpworkCard";
import HowIWork from "@/components/HowIWork";
import About from "@/components/About";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import HashScroll from "@/components/HashScroll";
import JsonLd from "@/components/JsonLd";
import { homeGraph } from "@/lib/schema";

// Approved reviews come from the database; the page refreshes every 5 minutes and right after an approval.
export const revalidate = 300;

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
        <UpworkCard />
        <Work />
        <HowIWork />
        <WhatIBuild />
        <About />
        <Reviews />
        <Contact />
      </main>
    </>
  );
}
