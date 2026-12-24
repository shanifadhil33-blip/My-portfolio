"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Move3d, RotateCcw } from "lucide-react";
import { agencyLayer, engineeringLayers, wholeBuild, type LayerCard, type Mode } from "@/data/agencyLayers";
import LayerCardModal, { type CardOwner, type Pose, type Rect } from "./LayerCardModal";

const DEFAULT_SPIN = -38;
const DEFAULT_TILT = 58;

// The caps and corner walls use the same eight chords per quarter circle.
// Shared endpoints close the box without the old full-width corner fins.
const CORNER_STEPS = 8;
const corners = [
  { x: "calc(100% - var(--r))", y: "var(--r)", start: -90 },
  { x: "calc(100% - var(--r))", y: "calc(100% - var(--r))", start: 0 },
  { x: "var(--r)", y: "calc(100% - var(--r))", start: 90 },
  { x: "var(--r)", y: "var(--r)", start: 180 },
];
const cornerPoint = (center: string, offset: number) => `calc(${center} + var(--r) * ${offset.toFixed(8)})`;
const capPoints: string[] = [];
const cornerWalls = corners.flatMap(({ x, y, start }) => {
  for (let step = 0; step <= CORNER_STEPS; step++) {
    const angle = (start + step * 90 / CORNER_STEPS) * Math.PI / 180;
    capPoints.push(`${cornerPoint(x, Math.cos(angle))} ${cornerPoint(y, Math.sin(angle))}`);
  }
  return Array.from({ length: CORNER_STEPS }, (_, step) => {
    const angle = start + step * 90 / CORNER_STEPS;
    const radians = angle * Math.PI / 180;
    const mid = angle + 45 / CORNER_STEPS;
    return {
      left: cornerPoint(x, Math.cos(radians)),
      top: cornerPoint(y, Math.sin(radians)),
      // Subpixel bleed seals rasterized seams between non-coplanar walls.
      width: `calc(var(--r) * ${(2 * Math.sin(Math.PI / (4 * CORNER_STEPS))).toFixed(8)} + .8px)`,
      transform: `rotateZ(${mid + 90}deg) rotateX(90deg) translateX(-.4px)`,
      // Blend the adjoining side colours according to the wall's normal.
      "--wall": `color-mix(in srgb, var(--side-light) ${(Math.sin(mid * Math.PI / 180) ** 2 * 100).toFixed(4)}%, var(--side-dark))`,
    } as React.CSSProperties;
  });
});
const capOutline = `polygon(${capPoints.join(", ")})`;

type Slab = { card: LayerCard; owner: CardOwner };

/** Every layer is a folded cloth in its own colour. */
const CLOTH: Record<string, { cloth: string; ink: string }> = {
  deploy: { cloth: "#cfd9ea", ink: "#131d36" },
  data: { cloth: "#6d2140", ink: "#ffffff" },
  integrations: { cloth: "#f7f9fc", ink: "#131d36" },
  backend: { cloth: "#3f5a4c", ink: "#ffffff" },
  ai: { cloth: "#cfd9ea", ink: "#131d36" },
  frontend: { cloth: "#7a2c48", ink: "#ffffff" },
  top: { cloth: "#f7f9fc", ink: "#131d36" },
};

// A neighbouring front wall can overlap the next layer's label in the 3D hit order.
// Prefer the actual label or cap at this point, without changing the visible faces.
const layerAtPoint = (scene: HTMLElement, x: number, y: number) => {
  const hits = document.elementsFromPoint(x, y).filter((node) =>
    scene.contains(node) && node.closest("[data-layer]") && !node.closest('[data-out="true"]'),
  );
  const hit = hits[0]?.closest(".slab-top") ? hits[0]
    : hits.find((node) => node.closest(".slab-label"))
      ?? hits.find((node) => node.closest(".slab-top"))
      ?? hits[0];
  return hit?.closest<HTMLElement>("[data-layer]")?.dataset.layer ?? null;
};

const drawerBounds = (shift: HTMLElement) => {
  const parts = [...shift.querySelectorAll(".slab-top, .slab-side, .slab-label")].map((node) => node.getBoundingClientRect());
  return parts.reduce((box, part) => ({
    left: Math.min(box.left, part.left),
    top: Math.min(box.top, part.top),
    right: Math.max(box.right, part.right),
    bottom: Math.max(box.bottom, part.bottom),
  }), { left: Infinity, top: Infinity, right: -Infinity, bottom: -Infinity });
};

const drawerLimit = (scene: HTMLElement) => {
  const box = scene.getBoundingClientRect();
  const pad = 8;
  return {
    left: Math.max(pad, box.left + pad),
    top: Math.max(pad, box.top + pad),
    right: Math.min(window.innerWidth - pad, box.right - pad),
    bottom: Math.min(window.innerHeight - pad, box.bottom - pad),
  };
};

const drawerFits = (box: ReturnType<typeof drawerBounds>, limit: ReturnType<typeof drawerLimit>) =>
  box.left >= limit.left && box.right <= limit.right && box.top >= limit.top && box.bottom <= limit.bottom;

// Probe synchronously with transitions disabled so no intermediate pose can paint.
const clampDrawer = (shift: HTMLElement, requested: number, limit: ReturnType<typeof drawerLimit>) => {
  let lo = 0;
  let hi = 320;
  let best = 0;
  for (let step = 0; step < 12; step++) {
    const mid = (lo + hi) / 2;
    shift.style.transform = `translateX(${mid}px)`;
    if (drawerFits(drawerBounds(shift), limit)) { best = mid; lo = mid; }
    else hi = mid;
  }
  const applied = Math.min(Math.max(0, requested), best);
  shift.style.transform = `translateX(${applied}px)`;
  return { applied, limit: best };
};

// The top layer always shows the team card; the old mode switch is gone.
const mode: Mode = "whitelabel";

export default function LayerStack({ aside }: { aside?: ReactNode }) {
  const [selected, setSelected] = useState<string>("backend");
  const [openId, setOpenId] = useState<string | null>(null);
  const [from, setFrom] = useState<Rect | null>(null);
  const [pose, setPose] = useState<Pose | null>(null);
  const [open, setOpen] = useState(false);
  const sceneRef = useRef<HTMLDivElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const view = useRef({ spin: DEFAULT_SPIN, tilt: DEFAULT_TILT });
  const g = useRef<{ pointerId: number; x: number; y: number; spin: number; tilt: number; mode: "pending" | "rotate" | "slide"; layer: string | null; pulled: number; limit: number } | null>(null);
  const touched = useRef(false);
  const movingDrawers = useRef(new Set<string>());
  const returnUntil = useRef(new Map<string, number>());

  const slabs: Slab[] = [
    ...engineeringLayers.map((l) => ({ card: l, owner: "mine" as CardOwner })),
    { card: agencyLayer[mode], owner: "brand" as CardOwner },
  ];
  // Card order when stepping: whole build, then the stack from top to bottom.
  const deck: Slab[] = [{ card: wholeBuild, owner: "whole" }, ...[...slabs].reverse()];
  const selIndex = slabs.findIndex((s) => s.card.id === selected);

  const applyView = (animate = false) => {
    const el = stackRef.current;
    if (!el) return;
    el.style.setProperty("--view-duration", animate ? "700ms" : "0ms");
    el.style.transform = `rotateX(${view.current.tilt}deg) rotateZ(${view.current.spin}deg)`;
  };

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOpen(entry.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    applyView();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => io.disconnect();
    let frame = 0;
    const t0 = performance.now();
    const loop = (t: number) => {
      if (touched.current) return;
      view.current.spin = DEFAULT_SPIN + Math.sin((t - t0) / 1800) * 7;
      applyView();
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    // WebKit can ignore touch-action on transformed faces. Cancel native panning
    // only for a gesture that started on a layer, leaving empty padding scrollable.
    const holdLayer = (event: TouchEvent) => {
      if (g.current?.layer && event.cancelable) event.preventDefault();
    };
    scene.addEventListener("touchstart", holdLayer, { passive: false });
    scene.addEventListener("touchmove", holdLayer, { passive: false });
    return () => {
      scene.removeEventListener("touchstart", holdLayer);
      scene.removeEventListener("touchmove", holdLayer);
    };
  }, []);

  const slabEl = (id: string) => stackRef.current?.querySelector<HTMLElement>(`[data-layer="${id}"]`) ?? null;

  const rectOf = (id: string): Rect | null => {
    const target = id === "whole" ? stackRef.current : slabEl(id)?.querySelector<HTMLElement>(".slab-top");
    if (!target) return null;
    const r = target.getBoundingClientRect();
    return { x: r.left, y: r.top, w: Math.max(40, r.width), h: Math.max(40, r.height) };
  };

  const poseNow = (): Pose => ({ tilt: view.current.tilt, spin: view.current.spin, size: stackRef.current?.offsetWidth ?? 160 });

  const openCard = (id: string, fromDrawer = false) => {
    touched.current = true;
    if (!fromDrawer) snapDrawer(true);
    if (id !== "whole") setSelected(id);
    setFrom(rectOf(id));
    setPose(poseNow());
    setOpenId(id);
  };

  const openIdRef = useRef<string | null>(null);
  openIdRef.current = openId;
  // The layer whose card is flying home. Its slab is already in the home slot, hidden.
  const returningId = useRef<string | null>(null);
  const step = useCallback((dir: -1 | 1) => {
    const cur = openIdRef.current;
    if (!cur) return;
    const ids = [wholeBuild.id, "top", ...[...engineeringLayers].reverse().map((l) => l.id)];
    const next = ids[(ids.indexOf(cur) + dir + ids.length) % ids.length];
    if (next !== "whole") setSelected(next);
    setFrom(rectOf(next)); // closing puts the card back where this layer sits
    setPose(poseNow());
    setOpenId(next);
    // rectOf only reads the DOM.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Screen direction of the slab's own right edge, after the current isometric turn.
  const rightOnScreen = () => {
    const spin = (view.current.spin * Math.PI) / 180;
    const tilt = (view.current.tilt * Math.PI) / 180;
    const x = Math.cos(spin);
    const y = Math.sin(spin) * Math.cos(tilt);
    const len = Math.hypot(x, y) || 1;
    return { x: x / len, y: y / len, perLocal: len };
  };

  const slideDrawer = (id: string, requested: number, dragging = true) => {
    const el = slabEl(id);
    const scene = sceneRef.current;
    const shift = el?.querySelector<HTMLElement>(".slab-shift");
    if (!el || !scene || !shift) return { applied: 0, limit: 0 };
    const start = getComputedStyle(shift).transform;
    returnUntil.current.delete(id);
    shift.style.transitionDuration = "";
    el.dataset.dragging = "true";
    const moved = clampDrawer(shift, requested, drawerLimit(scene));
    if (!dragging) {
      // Probes never paint; ease from the actual pulled pose on release.
      shift.style.transform = start;
      shift.getBoundingClientRect();
      el.dataset.dragging = "false";
      shift.style.transform = `translateX(${moved.applied}px)`;
    }
    movingDrawers.current.add(id);
    return moved;
  };

  const snapDrawer = (immediate = false) => {
    stackRef.current?.querySelectorAll<HTMLElement>(".slab").forEach((slab) => {
      slab.dataset.dragging = String(immediate);
      const shift = slab.querySelector<HTMLElement>(".slab-shift");
      if (shift) {
        returnUntil.current.set(slab.dataset.layer!, performance.now() + 480);
        shift.style.transitionDuration = "";
        shift.style.transform = "translateX(0px)";
        if (immediate) {
          shift.getBoundingClientRect();
          slab.dataset.dragging = "false";
        }
      }
    });
  };

  useEffect(() => {
    if (!open) return;
    let frame = 0;
    const constrain = () => {
      const scene = sceneRef.current;
      if (scene && movingDrawers.current.size) {
        const limit = drawerLimit(scene);
        for (const id of movingDrawers.current) {
          const slab = stackRef.current?.querySelector<HTMLElement>(`[data-layer="${id}"]`);
          const shift = slab?.querySelector<HTMLElement>(".slab-shift");
          if (!slab || !shift) { movingDrawers.current.delete(id); continue; }
          // The lifted-out slab keeps its drawn pose until the card closes.
          if (slab.dataset.out === "true") continue;
          const x = new DOMMatrixReadOnly(getComputedStyle(shift).transform).m41;
          if (x <= 0) {
            shift.style.transitionDuration = "";
            returnUntil.current.delete(id);
            if (g.current?.layer !== id) movingDrawers.current.delete(id);
            continue;
          }
          // Recheck during the press, return animation, scrolling and resizing too.
          if (!drawerFits(drawerBounds(shift), limit)) {
            const dragging = slab.dataset.dragging;
            slab.dataset.dragging = "true";
            clampDrawer(shift, x, limit);
            shift.getBoundingClientRect();
            slab.dataset.dragging = dragging;
            if (!(g.current?.mode === "slide" && g.current.layer === id)) {
              // A clamp correction must not restart the 480ms return clock.
              shift.style.transitionDuration = `${Math.max(0, (returnUntil.current.get(id) ?? performance.now()) - performance.now())}ms`;
              shift.style.transform = "translateX(0px)";
            }
          }
        }
      }
      frame = requestAnimationFrame(constrain);
    };
    frame = requestAnimationFrame(constrain);
    return () => cancelAnimationFrame(frame);
  }, [open]);

  // After the flying card unmounts, reveal the home slab in the pose it already holds.
  // Doing this before paint avoids a frame where the layer is still lifted or slid out.
  useLayoutEffect(() => {
    if (openId) return;
    const id = returningId.current;
    if (!id) return;
    returningId.current = null;
    const slab = stackRef.current?.querySelector<HTMLElement>(`[data-layer="${id}"]`);
    if (!slab) return;
    const shift = slab.querySelector<HTMLElement>(".slab-shift");
    const faces = [...slab.querySelectorAll<HTMLElement>(".slab-top, .slab-side")];
    // data-out is already gone. Drop the inline hold without letting --exit or opacity animate.
    slab.style.transition = "none";
    slab.style.removeProperty("--exit");
    slab.style.removeProperty("--press");
    if (shift) {
      shift.style.transition = "none";
      shift.style.transform = "";
    }
    faces.forEach((face) => {
      face.style.transition = "none";
      face.style.opacity = "1";
    });
    delete slab.dataset.returning;
    delete slab.dataset.show;
    delete slab.dataset.dragging;
    slab.getBoundingClientRect();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        slab.style.transition = "";
        if (shift) shift.style.transition = "";
        faces.forEach((face) => {
          face.style.transition = "";
          face.style.opacity = "";
        });
      });
    });
  }, [openId]);

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if (e.button !== 0 || !e.isPrimary || g.current) return;
    const layer = layerAtPoint(e.currentTarget, e.clientX, e.clientY);
    g.current = { pointerId: e.pointerId, x: e.clientX, y: e.clientY, spin: view.current.spin, tilt: view.current.tilt, mode: "pending", layer, pulled: 0, limit: 0 };
    if (layer) {
      e.preventDefault();
      e.currentTarget.setPointerCapture(e.pointerId);
      touched.current = true;
      slabEl(layer)?.setAttribute("data-pressed", "true");
    }
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const d = g.current;
    if (!d || d.pointerId !== e.pointerId) return;
    if (d.layer) e.preventDefault();
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (d.mode === "pending") {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      const axis = rightOnScreen();
      const along = dx * axis.x + dy * axis.y;
      const perp = Math.abs(-dx * axis.y + dy * axis.x);
      if (d.layer && along > 6 && along > perp) d.mode = "slide";
      else if (!d.layer && Math.abs(dy) > Math.abs(dx)) { cancelGesture(); return; }
      else d.mode = "rotate";
      touched.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      snapDrawer(true);
    }
    if (d.mode === "rotate") {
      // Free rotation on both axes, so the stack can turn all the way round and show its underside.
      view.current.spin = d.spin - dx * 0.45;
      view.current.tilt = d.tilt - dy * 0.4;
      applyView();
    } else if (d.mode === "slide" && d.layer) {
      const axis = rightOnScreen();
      const along = (e.clientX - d.x) * axis.x + (e.clientY - d.y) * axis.y;
      const moved = slideDrawer(d.layer, Math.max(0, along / axis.perLocal));
      d.pulled = moved.applied;
      d.limit = moved.limit;
    }
  }

  function onPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    const d = g.current;
    if (!d || d.pointerId !== e.pointerId) return;
    g.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    if (d.layer) slabEl(d.layer)?.removeAttribute("data-pressed");
    if (d.mode === "pending" && d.layer) {
      openCard(d.layer);
      return;
    }
    if (d.mode === "slide" && d.layer) {
      if (d.limit > 12 && d.pulled >= d.limit * 0.4) {
        slideDrawer(d.layer, d.limit, false);
        openCard(d.layer, true);
      } else snapDrawer();
    }
  }

  function cancelGesture(e?: React.PointerEvent<HTMLDivElement>) {
    const d = g.current;
    if (e && d?.pointerId !== e.pointerId) return;
    g.current = null;
    if (d && sceneRef.current?.hasPointerCapture(d.pointerId)) sceneRef.current.releasePointerCapture(d.pointerId);
    if (d?.layer) slabEl(d.layer)?.removeAttribute("data-pressed");
    snapDrawer();
  }

  const resetView = () => {
    touched.current = true;
    cancelGesture();
    view.current = { spin: DEFAULT_SPIN, tilt: DEFAULT_TILT };
    applyView(true);
  };

  // Commit every layer to its resting slot with no motion, then read where the open
  // layer actually sits. The card animates to that rect. The slab stays hidden until it arrives.
  const prepareReturn = (): { rect: Rect; pose: Pose } | null => {
    const id = openIdRef.current;
    const stack = stackRef.current;
    if (!id || !stack) return null;
    const slabs = [...stack.querySelectorAll<HTMLElement>(".slab")];
    slabs.forEach((el) => {
      el.style.transition = "none";
      const shift = el.querySelector<HTMLElement>(".slab-shift");
      if (shift) {
        shift.style.transition = "none";
        shift.style.transform = "translateX(0px)";
      }
      delete el.dataset.dragging;
    });
    movingDrawers.current.clear();
    returnUntil.current.clear();
    const slab = id === "whole" ? null : stack.querySelector<HTMLElement>(`[data-layer="${id}"]`);
    if (slab) {
      // Inline values beat the lifted-out rule, including while its @property transition is frozen.
      slab.dataset.returning = "true";
      slab.style.transition = "none";
      slab.style.setProperty("--exit", "0px");
      slab.style.setProperty("--press", "0px");
      slab.querySelectorAll<HTMLElement>(".slab-top, .slab-side").forEach((face) => {
        face.style.transition = "none";
        face.style.opacity = "0";
      });
    }
    stack.getBoundingClientRect();
    const rect = rectOf(id);
    const pose = poseNow();
    slabs.forEach((el) => {
      if (el === slab) return;
      el.style.transition = "";
      const shift = el.querySelector<HTMLElement>(".slab-shift");
      if (shift) {
        shift.style.transition = "";
        shift.style.transform = "";
      }
    });
    if (!rect) {
      if (slab) delete slab.dataset.returning;
      return null;
    }
    returningId.current = id;
    return { rect, pose };
  };

  const parkAll = () => {
    const stack = stackRef.current;
    if (!stack) return;
    const slabs = [...stack.querySelectorAll<HTMLElement>(".slab")];
    slabs.forEach((slab) => {
      slab.style.transition = "none";
      slab.style.setProperty("--exit", "0px");
      slab.style.setProperty("--press", "0px");
      const shift = slab.querySelector<HTMLElement>(".slab-shift");
      if (shift) {
        shift.style.transition = "none";
        shift.style.transform = "";
      }
      delete slab.dataset.dragging;
      delete slab.dataset.returning;
      delete slab.dataset.show;
    });
    movingDrawers.current.clear();
    returnUntil.current.clear();
    stack.getBoundingClientRect();
    requestAnimationFrame(() => {
      slabs.forEach((slab) => {
        slab.style.transition = "";
        slab.style.removeProperty("--exit");
        slab.style.removeProperty("--press");
        const shift = slab.querySelector<HTMLElement>(".slab-shift");
        if (shift) shift.style.transition = "";
      });
    });
  };

  const handleClose = () => {
    // Reduced motion skips the flight, so the layer has to be parked before it reappears.
    if (!returningId.current) parkAll();
    setOpenId(null);
    setFrom(null);
  };

  const revealReturn = () => {
    const id = returningId.current;
    if (!id) return;
    const slab = stackRef.current?.querySelector<HTMLElement>(`[data-layer="${id}"]`);
    if (!slab) return;
    slab.dataset.show = "true";
    slab.querySelectorAll<HTMLElement>(".slab-top, .slab-side").forEach((face) => {
      face.style.transition = "none";
      face.style.opacity = "1";
    });
  };

  const openSlab = deck.find((s) => s.card.id === openId) ?? null;

  return (
    <div className="stack-layout grid min-w-0 grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="flex flex-col gap-3 lg:pt-6">{aside}</div>

      <div>
        <div className="stack-hints flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-muted">
          <span className="hidden items-center gap-1.5 sm:flex"><Move3d size={14} aria-hidden /> Drag to turn it any way</span>
          <span className="flex items-center gap-1.5"><ArrowRight size={14} aria-hidden /> Tap a layer to open its card, or drag it right</span>
          <button type="button" onClick={resetView} className="flex min-h-10 items-center gap-1 text-accent hover:underline">
            <RotateCcw size={12} aria-hidden /> Reset
          </button>
        </div>

        {/* Include the reserved space above the stack in the drawer clamp bounds. */}
        <div
          ref={sceneRef}
          className="slab-scene relative mx-auto w-full max-w-[32rem] sm:max-w-[min(32rem,calc(100svh-10rem))] cursor-grab pt-8 select-none active:cursor-grabbing sm:pt-[min(6rem,7svh)] sm:pb-4"
          data-open={open}
          style={{ touchAction: "pan-y" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={cancelGesture}
          onLostPointerCapture={cancelGesture}
          aria-hidden
        >
          <div className="slab-stage relative aspect-[4/5] sm:aspect-square">
            {/* Positioned with margins, not a transform, so the stack keeps the scene's perspective. */}
            <div className="slab-stack-wrap absolute top-[calc(66%+5rem)] left-1/2 -mt-[22%] -ml-[22%] aspect-square w-[44%]">
              <div ref={stackRef} className="slab-stack relative h-full w-full" style={{ "--cap": capOutline } as React.CSSProperties}>
                <div className="slab-shadow" />
                {slabs.map((s, i) => (
                  <div
                    key={s.card.id}
                    data-layer={s.card.id}
                    className={`slab slab-${s.owner}`}
                    data-out={openId === s.card.id}
                    style={{
                      "--i": i,
                      "--cloth": CLOTH[s.card.id]?.cloth,
                      "--ink": CLOTH[s.card.id]?.ink,
                      "--above": i > selIndex ? 1 : 0,
                      "--sel": i === selIndex ? 1 : 0,
                      "--next-above": i + 1 > selIndex ? 1 : 0,
                      "--next-sel": i + 1 === selIndex ? 1 : 0,
                      ...(i === slabs.length - 1 ? { "--room": "232px" } : {}),
                    } as React.CSSProperties}
                  >
                    <div className="slab-shift">
                      <span className="slab-side slab-bottom" />
                      <span className="slab-side slab-front" />
                      <span className="slab-side slab-right" />
                      <span className="slab-side slab-back" />
                      <span className="slab-side slab-left" />
                      {cornerWalls.map((style, corner) => (
                        <span key={corner} className="slab-side slab-corner" style={style} />
                      ))}
                      <span className="slab-top">
                        {s.owner === "brand" && (
                          <span className="absolute top-3 left-3 flex gap-1" aria-hidden>
                            <span className="h-1.5 w-1.5 rounded-full bg-[#25427f]/40" />
                            <span className="h-1.5 w-1.5 rounded-full bg-[#25427f]/40" />
                            <span className="h-1.5 w-1.5 rounded-full bg-[#25427f]/40" />
                          </span>
                        )}
                        <span className="slab-label">{s.card.label}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* The same layers as buttons: keyboard friendly, and an obvious way in for anyone who doesn't drag. */}
        <div className="mt-2 flex flex-wrap justify-center gap-2" aria-label="Open a layer">
          {deck.map((s) => (
            <button
              key={s.card.id}
              type="button"
              onClick={() => openCard(s.card.id)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-lg border px-3.5 text-sm transition-colors ${
                selected === s.card.id ? "border-accent bg-accent/10 text-foreground" : "border-border bg-surface text-muted hover:text-foreground"
              }`}
            >
              <span
                aria-hidden
                className="h-3 w-3 border border-white/40"
                style={{ background: CLOTH[s.card.id]?.cloth ?? "#f5cf45" }}
              />
              {s.card.label}
            </button>
          ))}
        </div>

        {/* Every card's content as plain text, so it is readable without the 3D view. */}
        <details className="hood-panel mt-5 rounded-2xl border border-border bg-surface">
          <summary className="flex min-h-12 cursor-pointer items-center justify-between px-5 text-sm font-medium text-foreground">
            Read every layer as text
            <span className="hood-chevron text-muted" aria-hidden>▾</span>
          </summary>
          <div className="space-y-6 px-5 pb-6">
            {deck.map((s) => (
              <div key={s.card.id}>
                <h4 className="text-base font-semibold text-foreground">{s.card.label}</h4>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.card.summary}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted"><span className="text-foreground">What I take on:</span> {s.card.take.join(". ")}.</p>
                <p className="mt-1 text-sm leading-relaxed text-muted"><span className="text-foreground">How it works:</span> {s.card.how.join(". ")}.</p>
                <p className="mt-1 text-sm leading-relaxed text-muted"><span className="text-foreground">What you get:</span> {s.card.get.join(". ")}.</p>
                <p className="mt-1 text-sm leading-relaxed text-muted"><span className="text-foreground">Proof:</span> {s.card.proof}</p>
              </div>
            ))}
          </div>
        </details>
      </div>

      {openSlab && (
        <LayerCardModal
          card={openSlab.card}
          owner={openSlab.owner}
          index={deck.findIndex((s) => s.card.id === openSlab.card.id)}
          total={deck.length}
          from={from}
          pose={pose}
          onStep={step}
          prepareReturn={prepareReturn}
          onReveal={revealReturn}
          onClose={handleClose}
        />
      )}
    </div>
  );
}
