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
        <p className="text-[15px] font-semibold text-accent">{study.client}</p>
        <h3 id={titleId}>{study.title}</h3>
        <p className="client-case-summary piece-text">{study.summary}</p>
        <p className="mt-3 text-[15px] text-muted">{study.stack.slice(0, 2).join(" · ")}</p>
        <p className="mt-2" aria-hidden="true">
          <span className="stitch-link inline-flex min-h-11 items-center font-semibold text-foreground">Open</span>
        </p>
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
