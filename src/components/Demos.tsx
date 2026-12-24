import Projects from "./Projects";

/** Demos and personal builds, after the client work and the agent brain section. */
export default function Demos() {
  return (
    <section aria-labelledby="demos-title" className="zone-light paper relative px-5 py-24 sm:px-6 md:py-36">
      <div className="mx-auto max-w-6xl">
        <Projects />
      </div>
    </section>
  );
}
