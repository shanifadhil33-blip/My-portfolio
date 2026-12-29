"use client";

import { useRef, useState } from "react";
import type { ClientCaseStudy } from "@/data/clientWork";
import ClientCasePanel from "./ClientCasePanel";
import { PieceOutline, RingsArt, ShortlistArt, type PieceShape } from "./Piece";

export default function ClientCaseCard({ study, shape }: { study: ClientCaseStudy; shape: PieceShape }) {
  const [open, setOpen] = useState(false);
  const [origin, setOrigin] = useState<DOMRect | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const titleId = `client-case-${study.id}-title`;

  const openPanel = () => {
    setOrigin(toggleRef.current?.getBoundingClientRect() ?? null);
    setOpen(true);
  };

  const closePanel = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };

  return (
    <article
      id={`client-case-${study.id}`}
      aria-labelledby={titleId}
      className={`piece client-case-card piece-${shape}`}
    >
      <PieceOutline shape={shape} />
      <div className="piece-body">
        {study.id === "vision-screening" ? <RingsArt /> : <ShortlistArt />}
        <div className="piece-words">
          <h3 id={titleId} className="piece-title">{study.title}</h3>
          <p className="piece-client">{study.client}</p>
          <p className="client-case-summary piece-text">{study.summary}</p>
          <p className="piece-tags">{study.stack.slice(0, 2).join(" · ")}</p>
          <p className="piece-open" aria-hidden="true"><span className="stitch-link">Open</span></p>
        </div>
      </div>
      <button
        ref={toggleRef}
        type="button"
        className="client-case-toggle absolute inset-0 z-10"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`Open ${study.title}`}
        onClick={openPanel}
      />
      {open ? <ClientCasePanel study={study} origin={origin} onClose={closePanel} /> : null}
    </article>
  );
}
