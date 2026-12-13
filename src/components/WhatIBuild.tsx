import { techLayers } from "@/data/services";
import { SectionHead } from "./ui";

export default function WhatIBuild() {
  return (
    <section id="services" aria-labelledby="services-title" className="zone-light relative px-5 py-24 sm:px-6 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHead id="services-title" n="03" label="What I build" title="The stack behind the work" />
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
          {techLayers.map((group) => (
            <div key={group.layer}>
              <h3 className="text-sm font-medium text-muted">{group.layer}</h3>
              <p className="mt-3 text-pretty text-base leading-relaxed text-foreground">{group.items.join(", ")}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
