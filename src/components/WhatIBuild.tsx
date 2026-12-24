import { techLayers } from "@/data/services";
import { SectionHead } from "./ui";

export default function WhatIBuild() {
  return (
    <section id="services" aria-labelledby="services-title" className="min-w-0">
      <SectionHead id="services-title" label="What I build" title="The stack behind the work" />
      <div className="mt-8 grid grid-cols-1 gap-x-9 sm:grid-cols-2">
        {techLayers.map((group) => (
          <div key={group.layer} className="border-t border-border py-4">
            <h3 className="text-lg font-semibold text-foreground">{group.layer}</h3>
            <p className="mt-1 text-pretty text-base leading-relaxed text-muted">{group.items.join(", ")}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
