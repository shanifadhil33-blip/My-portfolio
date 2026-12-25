"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import type { Project } from "@/data/projects";
import ProjectImage from "./ProjectImage";
import ProjectModal from "./ProjectModal";
import { SectionHead } from "./ui";

const FEATURED_SIZES = "(max-width: 1023px) 150vw, 860px";
const SAMPLE_SIZES = "(max-width: 639px) 262px, 330px";

/** The cloth each sample is mounted on. */
const CLOTH: Record<string, string> = {
  nazir: "#cfd9ea",
  reclaim: "#25427f",
  doctalk: "#5a1732",
  "cleaning-estimator": "#8d97ab",
  gleam: "#3f5a4c",
  "meridian-freight": "#b8862b",
  "eob-reader": "#7f9c88",
  "cold-email-agent": "#cfd9ea",
  "youtube-automation": "#5a1732",
  "instagram-carousel": "#25427f",
};

/** A demo shown as a cloth sample: picture first, then the name, one line and the ways to open it. */
function Sample({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const canOpen = Boolean(project.caseStudy);
  return (
    <article id={`project-card-${project.id}`} className="sample">
      {project.thumbnail && (
        <button
          type="button"
          onClick={onOpen}
          disabled={!canOpen}
          aria-label={`How ${project.title} works`}
          className="sample-cloth pinked"
          style={{ backgroundColor: CLOTH[project.id] ?? "#cfd9ea" }}
        >
          <ProjectImage
            src={project.thumbnail}
            alt={project.thumbnailAlt ?? `${project.title} screenshot`}
            sizes={SAMPLE_SIZES}
            className="block aspect-[16/10] w-full object-cover object-left-top"
          />
        </button>
      )}
      <h4 className="mt-2 text-xl font-semibold leading-snug text-foreground">
        {canOpen ? <button type="button" onClick={onOpen} className="open-name">{project.title}</button> : project.title}
      </h4>
      <p className="mt-1.5 text-pretty text-base leading-normal text-muted">{project.brief}</p>
      {project.tags.length > 0 && <p className="mt-2 text-sm text-muted">{project.tags.slice(0, 2).join(" · ")}</p>}
      <p className="mt-auto flex flex-wrap items-center gap-x-6 pt-2 text-[15px] font-semibold">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="stitch-link inline-flex min-h-11 items-center">
            Open the app
          </a>
        )}
        {canOpen && (
          <button type="button" onClick={onOpen} className="inline-flex min-h-11 items-center text-accent hover:text-accent-hover">
            How it works
          </button>
        )}
      </p>
    </article>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const [featured, ...rest] = projects;

  const open = (project: Project) => {
    if (project.caseStudy) setSelectedProject(project);
  };
  const move = (by: number) => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.current?.scrollBy({ left: by * rail.current.clientWidth * 0.8, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <div id="projects" className="scroll-mt-20">
      <SectionHead
        id="demos-title"
        title="Demos and personal builds"
        lead="Apps I built to show how I work. You can open them and try them. They are not client projects."
      />

      <article id={`project-card-${featured.id}`} className="featured">
        {featured.thumbnail && (
          <button type="button" onClick={() => open(featured)} aria-label={`How ${featured.title} works`} className="featured-pic pinked">
            <ProjectImage src={featured.thumbnail} alt={featured.thumbnailAlt ?? `${featured.title} screenshot`} sizes={FEATURED_SIZES} className="featured-img" />
          </button>
        )}
        <div>
          <h3 className="text-[28px] font-semibold text-foreground lg:text-4xl">
            {featured.caseStudy ? <button type="button" onClick={() => open(featured)} className="open-name">{featured.title}</button> : featured.title}
          </h3>
          <p className="mt-3 text-pretty text-[17px] leading-relaxed text-foreground">{featured.brief}</p>
          {featured.businessOutcome && <p className="mt-3 text-pretty text-base leading-relaxed text-muted">{featured.businessOutcome}</p>}
          {featured.tags.length > 0 && <p className="mt-3 text-sm text-muted">{featured.tags.slice(0, 2).join(" · ")}</p>}
          <p className="mt-3 flex flex-wrap items-center gap-x-7 font-semibold">
            {featured.liveUrl && (
              <a href={featured.liveUrl} target="_blank" rel="noopener noreferrer" className="stitch-link inline-flex min-h-11 items-center">
                {featured.liveUrlLabel || "Visit Site"}
              </a>
            )}
            {featured.caseStudy && (
              <button type="button" onClick={() => open(featured)} className="inline-flex min-h-11 items-center text-accent hover:text-accent-hover">
                How it works
              </button>
            )}
          </p>
        </div>
      </article>

      <div className="rail-nav">
        <button type="button" onClick={() => move(-1)} aria-label="Earlier demos"><ArrowLeft size={20} aria-hidden /></button>
        <button type="button" onClick={() => move(1)} aria-label="More demos"><ArrowRight size={20} aria-hidden /></button>
      </div>
      <div ref={rail} className="sample-rail" role="group" aria-label="More demos" tabIndex={0}>
        {rest.map((project) => <Sample key={project.id} project={project} onOpen={() => open(project)} />)}
      </div>

      <div className="zone-light contents">
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </div>
  );
}
