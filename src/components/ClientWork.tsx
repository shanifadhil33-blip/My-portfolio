"use client";

import { useState } from "react";
import { clientProjects, clientCaseStudies } from "@/data/clientWork";
import type { Project } from "@/data/projects";
import ClientCaseCard from "./ClientCaseCard";
import { PieceOutline, SitesArt } from "./Piece";
import ProjectModal from "./ProjectModal";

export default function ClientWork() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div id="client-work" className="scroll-mt-20">
      <h3 className="text-2xl font-semibold text-foreground sm:text-[28px]">
        Client projects
      </h3>
      <p className="mt-2 max-w-2xl text-pretty text-base leading-relaxed text-muted">
        Details are anonymised to respect client confidentiality.
      </p>

      <div className="pieces">
        {clientProjects.map((project) => (
          <button
            key={project.id}
            id={`project-card-${project.id}`}
            type="button"
            aria-haspopup="dialog"
            onClick={() => setSelectedProject(project)}
            className="piece piece-front"
          >
            <PieceOutline shape="front" />
            <PieceOutline shape="wide" />
            <span className="piece-body">
              <SitesArt />
              <span className="piece-words">
                <span role="heading" aria-level={3} className="piece-title">{project.title}</span>
                <span className="piece-text">{project.brief}</span>
                <span className="piece-tags">{project.tags.slice(0, 2).join(" · ")}</span>
                <span aria-hidden="true" className="piece-open"><span className="stitch-link">Open</span></span>
              </span>
            </span>
          </button>
        ))}
        {clientCaseStudies.map((study, i) => (
          <ClientCaseCard key={study.id} study={study} shape={i % 2 ? "pocket" : "sleeve"} />
        ))}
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
