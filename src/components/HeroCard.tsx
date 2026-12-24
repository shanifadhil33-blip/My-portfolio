"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Mail, MoveHorizontal } from "lucide-react";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, UPWORK_URL, WHATSAPP_URL } from "@/lib/site";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./ui";

const DEG_PER_PX = 0.55;

const iconLink =
  "flex h-11 w-11 items-center justify-center rounded-full bg-[#25427f] text-white transition-colors duration-150 hover:bg-[#182c59] active:bg-[#131d36]";

// Runs just outside the edge of adhil-cutout-soft.webp, in that picture's own pixels.
const STITCH =
  "M-6,984 -2,972 2,960 7,948 11,936 15,924 18,912 21,900 25,888 30,876 34,864 40,852 46,840 51,828 55,816 58,804 61,792 64,780 68,768 72,756 76,744 80,732 84,720 91,708 102,696 121,684 148,672 181,660 217,648 255,636 295,624 336,612 373,600 399,588 416,576 424,564 427,552 425,540 422,528 417,516 413,504 408,492 401,480 392,468 383,456 376,444 371,432 368,420 364,408 361,396 359,384 357,372 357,360 359,348 362,336 366,324 368,312 367,300 364,288 361,276 357,264 353,252 350,240 346,228 343,216 340,204 339,192 339,180 340,168 342,156 344,144 348,132 352,120 358,108 366,96 375,84 385,72 397,60 411,48 428,36 447,24 472,12 500,1 529,-7 559,-10 600,-7 653,1 702,12 738,24 761,36 778,48 791,60 802,72 810,84 818,96 825,108 831,120 837,132 842,144 845,156 848,168 849,180 849,192 848,204 846,216 843,228 838,240 830,252 822,264 814,276 809,288 806,300 805,312 806,324 808,336 810,348 811,360 810,372 809,384 807,396 804,408 801,420 798,432 794,444 790,456 786,468 783,480 780,492 777,504 773,516 769,528 764,540 758,552 753,564 755,576 770,588 800,600 838,612 876,624 910,636 943,648 973,660 998,672 1017,684 1029,696 1037,708 1043,720 1047,732 1051,744 1054,756 1056,768 1058,780 1060,792 1063,804 1066,816 1068,828 1071,840 1073,852 1075,864 1076,876 1077,888 1079,900 1081,912 1083,924 1086,936 1090,948 1093,960 1096,972 1098,984";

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
    <div className="hero-man" data-back={showingBack}>
      <p className="man-note man-role">
        <b>Adhil Shanif</b>
        Applied AI <span>Engineer · Dubai</span>
      </p>
      <p className={`man-note man-hint ${hinted ? "opacity-100" : "opacity-70"}`}>
        <MoveHorizontal size={16} aria-hidden /> Swipe or <span>tap to flip</span>
      </p>
      <div
        className="hero-coin coin-scene relative w-full select-none"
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
            className="coin-face hero-cutout absolute inset-0"
            style={{ transform: "translateZ(1px)" }}
          >
            {/* White stitches follow the outline of the photo and sew themselves in once. */}
            <svg viewBox="-16 -20 1121 1038" className="stitches" aria-hidden>
              <mask id="sew" maskUnits="userSpaceOnUse" x="-60" y="-60" width="1220" height="1140">
                <path d={STITCH} pathLength={1} className="sew-in" />
              </mask>
              <path d={STITCH} mask="url(#sew)" className="thread-line" />
            </svg>
            <Image
              src="/adhil-cutout-soft.webp"
              unoptimized
              alt="Portrait of Adhil Shanif"
              width={1089}
              height={1018}
              priority
              draggable={false}
              className="cutout pointer-events-none"
            />
          </button>

          {/* Back */}
          <div
            inert={!showingBack}
            className="coin-face man-back absolute inset-0 flex flex-col items-center justify-center text-center"
            style={{ transform: "rotateY(180deg) translateZ(1px)" }}
          >
            <p className="text-sm text-[#4c5873]">Get in touch</p>
            <p className="font-display mt-1 text-[26px] font-semibold">Adhil Shanif</p>
            <p className="mt-0.5 text-sm text-[#4c5873]">Applied AI Engineer · Dubai</p>
            <div className="mt-5 grid grid-cols-4 gap-2.5">
              <a href={`mailto:${EMAIL}`} className={iconLink} aria-label="Email" title="Email"><Mail size={18} aria-hidden /></a>
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="LinkedIn" title="LinkedIn"><LinkedinIcon size={18} /></a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="WhatsApp" title="WhatsApp"><WhatsappIcon size={18} /></a>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={iconLink} aria-label="GitHub" title="GitHub"><GithubIcon size={18} /></a>
            </div>
            <a href={UPWORK_URL} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold underline decoration-dashed underline-offset-[6px]">
              Top Rated on Upwork
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
