"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Mail, MoveHorizontal } from "lucide-react";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, UPWORK_URL, WHATSAPP_URL } from "@/lib/site";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./ui";

const DEG_PER_PX = 0.55;

const iconLink =
  "flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors duration-150 hover:border-white/40 hover:bg-white/10 active:bg-white/15";

/**
 * A cut-out portrait that turns like a card. Swipe or drag sideways to spin it, tap to flip.
 * The back carries the contact links. Vertical swipes still scroll the page.
 */
export default function HeroCard() {
  const coinRef = useRef<HTMLDivElement>(null);
  const angle = useRef(0);
  const drag = useRef<{ x: number; y: number; start: number; t: number; lastX: number; lastT: number; active: boolean; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const [showingBack, setShowingBack] = useState(false);
  const [hinted, setHinted] = useState(false);

  const apply = (deg: number, animate: boolean) => {
    const el = coinRef.current;
    if (!el) return;
    el.style.transition = animate ? "transform 650ms cubic-bezier(.2,.8,.2,1)" : "none";
    el.style.transform = `rotateY(${deg}deg)`;
  };

  const settle = (target: number) => {
    angle.current = target;
    apply(target, true);
    setShowingBack(Math.abs(Math.round(target / 180)) % 2 === 1);
  };

  const flip = () => settle(Math.round(angle.current / 180) * 180 + 180);

  // A small nudge on first view so people see the card turns.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t1 = setTimeout(() => { if (!drag.current && angle.current === 0) apply(-28, true); }, 1400);
    const t2 = setTimeout(() => { if (!drag.current && angle.current === 0) apply(0, true); setHinted(true); }, 2100);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    const now = performance.now();
    drag.current = { x: e.clientX, y: e.clientY, start: angle.current, t: now, lastX: e.clientX, lastT: now, active: false, moved: false };
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.active) {
      // Decide the gesture: sideways spins the coin, vertical is left to the page scroll.
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) { drag.current = null; return; }
      d.active = true;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    d.lastX = e.clientX;
    d.lastT = performance.now();
    angle.current = d.start + dx * DEG_PER_PX;
    apply(angle.current, false);
  }

  function onPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    drag.current = null;
    if (!d || !d.active) return;
    suppressClick.current = true;
    setTimeout(() => (suppressClick.current = false), 0);
    const dt = Math.max(1, performance.now() - d.lastT);
    const velocity = ((e.clientX - d.lastX) / dt) * DEG_PER_PX * 120; // a flick carries the spin further
    const projected = angle.current + velocity;
    let target = Math.round(projected / 180) * 180;
    // Any deliberate swipe turns the card at least once.
    if (target === Math.round(d.start / 180) * 180 && Math.abs(angle.current - d.start) > 25) {
      target += angle.current > d.start ? 180 : -180;
    }
    settle(target);
  }

  function onClickCapture(e: React.MouseEvent) {
    if (suppressClick.current) { e.preventDefault(); e.stopPropagation(); }
  }

  return (
    <div className="mx-auto flex w-full max-w-[20rem] flex-col items-center">
      <div
        className="hero-coin coin-scene relative aspect-[880/1024] w-[min(18rem,74vw)] select-none sm:w-[19rem] lg:w-[min(23rem,max(17rem,48svh))]"
        style={{ touchAction: "pan-y" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { drag.current = null; settle(Math.round(angle.current / 180) * 180); }}
        onClickCapture={onClickCapture}
      >
        <div ref={coinRef} className="coin relative h-full w-full">
          {/* Front */}
          <button
            type="button"
            onClick={flip}
            inert={showingBack}
            aria-label="Flip the card for contact links"
            className="coin-face hero-cutout absolute inset-0 overflow-hidden rounded-[28px]"
            style={{ transform: "translateZ(1px)" }}
          >
            <span aria-hidden className="hero-cutout-light pointer-events-none absolute inset-0" />
            <Image
              src="/adhil-cutout.webp"
              alt="Portrait of Adhil Shanif"
              fill
              priority
              draggable={false}
              sizes="(max-width: 640px) 74vw, 368px"
              className="pointer-events-none object-contain object-bottom"
            />
          </button>

          {/* Back */}
          <div
            inert={!showingBack}
            className="coin-face absolute inset-0 flex flex-col items-center justify-center rounded-[28px] bg-[radial-gradient(120%_90%_at_30%_10%,#13293a,#070d14_70%)] px-5 text-center text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]"
            style={{ transform: "rotateY(180deg) translateZ(1px)" }}
          >
            <p className="font-mono text-[11px] tracking-[0.2em] text-sky-300 uppercase">Get in touch</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight">Adhil Shanif</p>
            <p className="mt-1 text-sm text-white/60">Applied AI Engineer · Dubai</p>
            <div className="mt-6 grid grid-cols-2 gap-2.5 min-[380px]:grid-cols-4">
              <a href={`mailto:${EMAIL}`} className={iconLink} aria-label="Email" title="Email"><Mail size={17} aria-hidden /></a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="LinkedIn" title="LinkedIn"><LinkedinIcon size={17} /></a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="WhatsApp" title="WhatsApp"><WhatsappIcon size={17} /></a>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="GitHub" title="GitHub"><GithubIcon size={17} /></a>
            </div>
            <a href={UPWORK_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm text-sky-300 underline-offset-4 hover:underline">
              Top Rated on Upwork
            </a>
          </div>
        </div>
      </div>

      <div className="hero-caption mt-6 text-center">
        <p className="text-lg font-semibold tracking-tight text-foreground">Adhil Shanif</p>
        <p className="mt-0.5 text-sm text-muted">Applied AI Engineer · Dubai</p>
        <p className={`mt-3 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs text-muted transition-opacity duration-500 ${hinted ? "opacity-100" : "opacity-70"}`}>
          <MoveHorizontal size={13} aria-hidden /> Swipe or tap to flip
        </p>
      </div>
    </div>
  );
}
