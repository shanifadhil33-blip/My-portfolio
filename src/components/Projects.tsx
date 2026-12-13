"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import type { Project } from "@/data/projects";

/** One project as a quiet row: name, one line, and a way to open it. */
function ProjectRow({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const canOpen = Boolean(project.caseStudy);
  return (
    <li id={`project-card-${project.id}`} className="grid grid-cols-1 gap-2 border-t border-border py-6 sm:grid-cols-12 sm:gap-6">
      <h4 className="text-lg font-medium text-foreground sm:col-span-4">
        {canOpen ? (
          <button type="button" onClick={onOpen} className="cursor-pointer text-left underline-offset-4 hover:underline">
            {project.title}
          </button>
        ) : (
          project.title
        )}
      </h4>
      <div className="sm:col-span-8">
        <p className="text-pretty text-base leading-relaxed text-muted">{project.brief}</p>
        <p className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted">
          {project.tags.length > 0 && <span>{project.tags.slice(0, 2).join(" · ")}</span>}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-medium text-accent hover:text-accent-hover">
              Open the app <ArrowUpRight size={14} aria-hidden />
            </a>
          )}
          {canOpen && (
            <button type="button" onClick={onOpen} className="inline-flex min-h-11 cursor-pointer items-center font-medium text-foreground hover:underline underline-offset-4">
              How it works
            </button>
          )}
        </p>
      </div>
    </li>
  );
}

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

        <ul className="mt-10 border-b border-border">
          {rest.map((project) => (
            <ProjectRow key={project.id} project={project} onOpen={() => setSelectedProject(project)} />
          ))}
        </ul>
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
