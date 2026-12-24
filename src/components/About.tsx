import { UPWORK_URL } from "@/lib/site";
import { SectionHead } from "./ui";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="min-w-0">
        <SectionHead id="about-title" label="About" title="Adhil Shanif" />
        <div className="about-copy mt-8 max-w-3xl space-y-5">
          <p className="text-pretty text-lg leading-relaxed text-foreground sm:text-xl">
            I&apos;m an Applied AI Engineer based in Dubai. I take a product from an idea, a specification or an existing app that needs fixing to a finished, deployed system. I own the architecture, the build, the testing and the deployment, and I pick the stack each project actually needs. Code, accounts and infrastructure belong to the client from day one.
          </p>
          <a
            href={UPWORK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center stitch-link text-base font-semibold"
          >
            Top Rated on Upwork: see verified reviews
          </a>
        </div>
    </section>
  );
}
