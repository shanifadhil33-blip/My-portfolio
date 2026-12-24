/** The site mark: a woven garment label with the name on it. */
export default function WovenLabel({ className = "" }: { className?: string }) {
  return (
    <span className={`woven ${className}`}>
      Adhil Shanif
      <small>Custom software and AI · Dubai</small>
    </span>
  );
}
