import { Star } from "lucide-react";

/** Read only stars, for showing a rating. */
export default function StarRow({ rating, size = 18 }: { rating: number; size?: number }) {
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className="inline-flex gap-0.5 text-[#f5b301]">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={size} aria-hidden fill={i < rating ? "currentColor" : "none"} strokeWidth={i < rating ? 0 : 1.5} className={i < rating ? "" : "text-foreground/25"} />
      ))}
    </span>
  );
}
