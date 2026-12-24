"use client";

import { useEffect, useRef } from "react";

const CM = 46;
const LENGTH = 90;
const ticks = Array.from({ length: LENGTH * 10 + 1 }, (_, i) => `M${((i * CM) / 10).toFixed(1)} 0V${i % 10 ? (i % 5 ? 11 : 17) : 25}`).join("");

/** The tape measure under the hero. It slides a little as the page scrolls. */
export default function Tape() {
  const band = useRef<HTMLDivElement>(null);
  const strip = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let queued = 0;
    const slide = () => {
      queued = 0;
      const top = band.current?.getBoundingClientRect().top;
      if (top === undefined || top < -80 || top > window.innerHeight + 80) return;
      if (strip.current) strip.current.style.transform = `translateX(${-(window.innerHeight - top) * 0.35 - 20}px)`;
    };
    const onScroll = () => { queued ||= requestAnimationFrame(slide); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(queued);
    };
  }, []);

  return (
    <div ref={band} className="tape" aria-hidden>
      <svg ref={strip} width={LENGTH * CM} height="66">
        <path d={ticks} stroke="#1b1a10" strokeWidth="1.4" />
        {Array.from({ length: LENGTH - 1 }, (_, i) => (
          <text key={i} x={(i + 1) * CM - 6} y="47" textAnchor="end">{i + 1}</text>
        ))}
      </svg>
    </div>
  );
}
