import { ArrowDown } from "lucide-react";
import { HEADLINE, SUBHEADLINE } from "@/lib/site";
import Cloth from "./Cloth";
import HeroCard from "./HeroCard";
import Tape from "./Tape";
import { GhostLink, PillLink } from "./ui";

const proof = [
  { label: "Two 5.0 reviews on Upwork" },
  { label: "My first client hired me again" },
];

// One line per sentence, so the ask and the answer read as two beats.
const sentences = HEADLINE.split(/(?<=\.)\s+/);

export default function Hero() {
  return (
    <>
      <section id="hero" aria-labelledby="hero-title" className="hero zone-dark weave">
        <Cloth />
        <div className="hero-grid relative mx-auto max-w-6xl px-5 sm:px-6">
          <div className="hero-words min-w-0">
            <h1 id="hero-title" className="lift">
              {sentences.map((sentence, i) => (
                <span key={sentence}>{sentence}{i < sentences.length - 1 ? " " : ""}</span>
              ))}
            </h1>
            <p className="hero-sub">{SUBHEADLINE}</p>
            <div className="hero-buttons">
              <PillLink href="/brief">Tell me what you need</PillLink>
              <GhostLink href="#work">
                See what I&apos;ve built <ArrowDown size={16} aria-hidden />
              </GhostLink>
            </div>
            <p className="hero-facts">{proof.map((item) => item.label).join(" · ")}</p>
          </div>
          <HeroCard />
        </div>
      </section>
      <Tape />
    </>
  );
}
