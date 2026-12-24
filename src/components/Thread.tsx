const reel = (
  <>
    <path d="M0 0H76V13H0ZM0 77H76V90H0Z" fill="#fff5f7" />
    <path d="M7 13H69V77H7Z" fill="#f5cf45" />
    <path d="M7 21L69 17M7 30L69 26M7 39L69 35M7 48L69 44M7 57L69 53M7 66L69 62M7 75L69 71" stroke="#b08d1d" strokeWidth="1.5" />
  </>
);

const narrow = [
  { x: 108, y: 93 },
  { x: 52, y: 149 },
  { x: 160, y: 205 },
  { x: 52, y: 262 },
];
const wide = [
  { x: 178, y: 46 },
  { x: 318, y: 178 },
  { x: 500, y: 46 },
  { x: 664, y: 178 },
];

/** One spool, the company brain, with a single thread running through every agent and a knot that waits for a yes. */
export default function Thread({ stops }: { stops: string[] }) {
  return (
    <>
      <ul className="sr-only">
        {stops.map((stop) => <li key={stop}>{stop}</li>)}
      </ul>
      <svg className="thread thread-narrow" viewBox="0 0 350 392" aria-hidden>
        <path className="thread-run" d="M96 62C200 48 326 52 326 92C326 128 24 104 24 144C24 184 326 160 326 200C326 240 24 216 24 256C24 296 250 270 282 300C312 330 268 352 258 328C250 306 292 300 322 326" />
        <g transform="translate(20 10)">{reel}</g>
        <text className="thread-big" x="116" y="36">Company brain</text>
        {stops.map((stop, i) => <text key={stop} {...narrow[i]}>{stop}</text>)}
        <text className="thread-big" x="20" y="382">Risky steps wait for your yes</text>
      </svg>
      <svg className="thread thread-wide" viewBox="0 0 1104 236" aria-hidden>
        <path className="thread-run" d="M104 96C190 60 220 60 262 104S350 160 410 104S500 48 566 104S660 160 724 104S820 50 884 100C930 134 962 136 962 108C962 84 930 88 938 112C946 134 990 128 1020 104" />
        <g transform="translate(14 44) scale(1.18)">{reel}</g>
        <text className="thread-big" x="14" y="192">Company brain</text>
        {stops.map((stop, i) => <text key={stop} {...wide[i]}>{stop}</text>)}
        <text className="thread-big" x="842" y="192">Risky steps wait</text>
        <text className="thread-big" x="842" y="218">for your yes</text>
      </svg>
    </>
  );
}
