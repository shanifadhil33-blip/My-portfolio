import ClientWork from "./ClientWork";
import Reviews from "./Reviews";
import UpworkCard from "./UpworkCard";
import { SectionHead } from "./ui";

/** Upwork label, client projects and reviews. The demos follow in Demos, after the agent brain section. */
export default function Work() {
  return (
    <>
      <section aria-labelledby="work-title" className="zone-light paper work-paper relative px-5 pb-20 sm:px-6 md:pb-28">
        <div className="mx-auto max-w-6xl">
          <div className="work-head">
            <UpworkCard />
            <div id="work" className="work-title">
              <SectionHead
                id="work-title"
                label="Work"
                title="Projects I have shipped"
                lead="Client work first, with details anonymised, then demos and personal builds you can open and try."
              />
            </div>
          </div>
          <ClientWork />
        </div>
      </section>
      <Reviews />
    </>
  );
}
