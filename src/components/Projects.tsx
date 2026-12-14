"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import ProjectImage, { CARD_IMAGE_SIZES } from "./ProjectImage";

/** Asks for a large enough file for each card width, so screenshots stay sharp. */
const SMALL_CARD_SIZES = "(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(50vw - 36px), 400px";
import ProjectModal from "./ProjectModal";
import type { Project } from "@/data/projects";

/** Smaller demo card: picture first, then the name, one line and the ways to open it. */
function SmallCard({ project, onOpen, className = "" }: { project: Project; onOpen: () => void; className?: string }) {
  const canOpen = Boolean(project.caseStudy);
  return (
    <article id={`project-card-${project.id}`} className={`flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-surface ${className}`}>
      {project.thumbnail && (
        <button
          type="button"
          onClick={onOpen}
          disabled={!canOpen}
          aria-label={`How ${project.title} works`}
          className="block aspect-[16/10] w-full shrink-0 cursor-pointer overflow-hidden border-b border-border bg-[#f6f5f3]"
        >
          <ProjectImage
            src={project.thumbnail}
            alt={project.thumbnailAlt ?? `${project.title} screenshot`}
            sizes={SMALL_CARD_SIZES}
            className="block h-full w-full object-cover object-top"
          />
        </button>
      )}
      <div className="flex min-w-0 flex-grow flex-col p-5">
        <h4 className="text-lg font-medium text-foreground">{project.title}</h4>
        <p className="mt-2 line-clamp-3 text-pretty text-base leading-relaxed text-muted">{project.brief}</p>
        {project.tags.length > 0 && <p className="mt-3 text-sm text-muted">{project.tags.slice(0, 2).join(" · ")}</p>}
        <p className="mt-auto flex flex-wrap items-center gap-x-5 pt-3 text-sm">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-medium text-accent hover:text-accent-hover">
              Open the app <ArrowUpRight size={14} aria-hidden />
            </a>
          )}
          {canOpen && (
            <button type="button" onClick={onOpen} className="inline-flex min-h-11 cursor-pointer items-center font-medium text-foreground underline-offset-4 hover:underline">
              How it works
            </button>
          )}
        </p>
      </div>
    </article>
  );
}

/** Column spans on wide screens, so the grid reads 7+5, 4+4+4, 6+6, 4+4+4 instead of identical cards. */
// Two rows of three, then a row of four smaller cards, so no card is stretched past its screenshot.
const SPANS = ["lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3", "lg:col-span-3"];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [featured, ...rest] = projects;

  return (
    <div id="projects" className="scroll-mt-20">
      <div>
        <h3 className="text-2xl font-semibold tracking-tight text-foreground">
          Demos and personal builds
        </h3>
        <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-muted">
          Apps I built to show how I work. You can open them and try them. They are not client projects.
        </p>

        <div className="featured-project mt-12">
          <ProjectCard
            project={featured}
            onClick={() => {
              if (featured.caseStudy) setSelectedProject(featured);
            }}
          />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {rest.map((project, i) => (
            <SmallCard
              key={project.id}
              project={project}
              className={SPANS.at(i) ?? "lg:col-span-4"}
              onOpen={() => {
                if (project.caseStudy) setSelectedProject(project);
              }}
            />
          ))}
        </div>
      </div>

      <div className="zone-dark contents">
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </div>
  );
}
