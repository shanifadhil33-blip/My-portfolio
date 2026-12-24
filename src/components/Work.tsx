import ClientWork from "./ClientWork";
import { SectionHead } from "./ui";

/** Client projects and reviews. The demos follow in Demos, after the agent brain section. */
export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="zone-light relative px-5 py-24 sm:px-6 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          id="work-title"
          n="01"
          label="Work"
          title="Projects I have shipped"
          lead="Client work first, with details anonymised, then demos and personal builds you can open and try."
        />
        <div className="mt-16 md:mt-20">
          <ClientWork />
        </div>
      </div>
    </section>
  );
}
