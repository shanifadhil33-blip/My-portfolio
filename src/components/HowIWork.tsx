import LayerStack from "./LayerStack";
import { SectionHead } from "./ui";

// The tools are drawn for this site: tape, scissors, needle and hanger.
const steps = [
  {
    name: "Plan",
    line: "I plan the data model, roles and business rules before anything is built.",
    tool: "M14 40a16 16 0 1 1 32 0c0 9-7 14-16 14H8M22 40a8 8 0 1 1 16 0 8 8 0 0 1-16 0M8 54v-6M16 54v-4M24 54v-6",
  },
  {
    name: "Build",
    line: "Every part of the build starts from a written task, and I review each change before it ships.",
    tool: "M12 10 38 40M46 10 20 40M8 46a7 7 0 1 1 14 0 7 7 0 0 1-14 0M36 46a7 7 0 1 1 14 0 7 7 0 0 1-14 0",
  },
  {
    name: "Test",
    line: "I test the main workflows myself and check every fix again.",
    tool: "M10 48 40 18M36 14l8 8M38 16l6-6 4 4-6 6M41 13c-14-6-26 2-22 12s-8 14-12 6",
  },
  {
    name: "Learn",
    line: "It ships to your accounts with monitoring and a written handover.",
    tool: "M29 18c0-5 7-4 7-9s-9-6-10 0M29 18v5L6 40c-3 3-1 6 3 6h40c4 0 6-3 3-6L29 23",
  },
];

function HowAside() {
  return (
    <ol className="tape-steps" aria-label="How the work moves">
      {steps.map(({ name, line, tool }) => (
        <li key={name}>
          <svg viewBox="0 0 58 58" aria-hidden><path d={tool} /></svg>
          <h3>{name}</h3>
          <p>{line}</p>
        </li>
      ))}
    </ol>
  );
}

export default function HowIWork() {
  return (
    <section id="how-i-work" aria-labelledby="how-title" className="zone-dark weave relative px-5 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHead id="how-title" label="How I work" title="From brief to a deployed product" />
        <div className="mt-12 md:mt-16">
          <LayerStack aside={<HowAside />} />
        </div>
      </div>
    </section>
  );
}
