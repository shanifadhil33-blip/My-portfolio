// Pattern pieces: the outlines and small drawings that hold client work.

const outlines = {
  front: [
    "M0 1 H78 C79 9 86 14 100 15 V95 L96 100 H0 Z",
    "M1.8 3 H76 C78 11 85 16.5 98.2 17.5 V94 L95 97.8 H1.8 Z",
  ],
  sleeve: [
    "M0 14 C14 12 28 1 50 1 C72 1 86 12 100 14 L95 100 H5 Z",
    "M2.8 16.5 C16 14.5 29 4 50 4 C71 4 84 14.5 97.2 16.5 L92.8 97 H7.2 Z",
  ],
  pocket: [
    "M0 1 H100 V80 C100 92 88 100 72 100 H0 Z",
    "M2.5 4 H97.5 V79.5 C97.5 90 86.5 97 71.5 97 H2.5 Z",
  ],
} as const;

export type PieceShape = keyof typeof outlines;

/** Cut line and seam line, stretched to fit whatever the piece holds. */
export function PieceOutline({ shape }: { shape: PieceShape }) {
  const [cut, seam] = outlines[shape];
  return (
    <svg className="piece-cut" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      <path className="cut-line" d={cut} />
      <path className="seam-line" d={seam} />
    </svg>
  );
}

const sites = [
  { cloth: "#25427f", x: 176, y: 34 },
  { cloth: "#5a1732", x: 330, y: 64 },
  { cloth: "#3f5a4c", x: 214, y: 148 },
  { cloth: "#b8862b", x: 368, y: 178 },
];

/** One dashed site pattern, and four sites cut from it. */
export function SitesArt() {
  return (
    <svg className="piece-art" viewBox="0 30 504 252" role="img" aria-label="One dashed website pattern, and four websites cut from it in different colours">
      <path transform="translate(4 74) scale(1.45)" d="M0 0H92V70H0Z M10 14H50 M10 28H82 M10 40H70 M10 52H34V61H10Z" fill="none" stroke="#131d36" strokeWidth="1.5" strokeDasharray="5 3.5" />
      {sites.map(({ cloth, x, y }) => (
        <g key={cloth} transform={`translate(${x} ${y}) scale(1.45)`}>
          <path d="M0 0H92V70H0Z" fill={cloth} />
          <path d="M10 14H50 M10 28H82 M10 40H70" stroke="#fff" strokeWidth="2.5" fill="none" opacity=".9" />
          <path d="M10 52H34V61H10Z" fill="#f5cf45" />
        </g>
      ))}
    </svg>
  );
}

/** Many options, a short list sewn on. */
export function ShortlistArt() {
  return (
    <svg className="piece-art" viewBox="0 0 396 68" role="img" aria-label="Nine buttons, three of them sewn on: a short list picked from many options">
      {Array.from({ length: 9 }, (_, i) => {
        const on = i === 1 || i === 4 || i === 6;
        const x = 26 + i * 43;
        return (
          <g key={i} transform={`translate(${x} 34)`}>
            <circle r="18" fill={on ? "#25427f" : "#eef2f8"} stroke={on ? "#182c59" : "#9fadc8"} strokeWidth="1.5" />
            {[[-5, -5], [5, -5], [-5, 5], [5, 5]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r="2" fill={on ? "#0f1c3c" : "#9fadc8"} />)}
            {on ? <path d="M-5 -5L5 5M5 -5L-5 5" stroke="#f5cf45" strokeWidth="2.6" strokeLinecap="round" /> : null}
          </g>
        );
      })}
    </svg>
  );
}

const rings = [
  { d: 60, x: 0, turn: 0 },
  { d: 46, x: 86, turn: 90 },
  { d: 34, x: 158, turn: 180 },
  { d: 25, x: 218, turn: 270 },
  { d: 18, x: 269, turn: 0 },
  { d: 12, x: 313, turn: 90 },
  { d: 8, x: 351, turn: 180 },
];

/** Landolt C rings, the shape used in the staff test. */
export function RingsArt() {
  return (
    <svg className="piece-art" viewBox="0 0 396 68" role="img" aria-label="A row of rings with a gap, each smaller than the last, as used in an eye test">
      {rings.map(({ d, x, turn }) => (
        <g key={d} transform={`translate(${x + d / 2} 34) rotate(${turn})`}>
          <circle r={d * 0.4} fill="none" stroke="#131d36" strokeWidth={d * 0.2} />
          <rect x="0" y={-d * 0.1} width={d * 0.56} height={d * 0.2} fill="#fff" />
        </g>
      ))}
    </svg>
  );
}
