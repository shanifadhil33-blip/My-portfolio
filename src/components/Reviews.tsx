import { Star } from "lucide-react";
import { UPWORK_URL } from "@/lib/site";

// Each review is printed whole and in order. "key" is the part set large.
const reviews = [
  {
    before:
      "He successfully designed and built the foundations and administration system for a complex multi-site recommendation platform, taking it from the initial architecture through to a working, versioned publishing system. He is highly capable, thoughtful and exceptionally thorough.",
    key: "He does not simply implement instructions mechanically; he understands the wider commercial objective, identifies potential problems early and proposes sensible, well-reasoned solutions.",
    after:
      "He takes genuine ownership of the outcome, tests carefully and frequently goes beyond the immediate specification to ensure that the underlying system is secure, scalable and maintainable.",
    attribution: "Client, multi site recommendation platform (Upwork)",
  },
  {
    before:
      "Technically excellent and, just as importantly, a genuinely reliable collaborator: clear communication, precise documentation (his credential-rotation inventory and deployment notes were exceptional), and careful, methodical work.",
    key: "He flagged issues proactively, filed follow-ups without being asked, and made the whole process smooth. Would work with him again without hesitation.",
    after: "",
    attribution: "Upwork client",
  },
];

export default function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className="zone-dark weave relative px-5 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h3 id="reviews-title" className="text-3xl font-semibold text-foreground sm:text-4xl">Client reviews</h3>
        <div className="reviews">
          {reviews.map((review) => (
            <figure key={review.attribution}>
              <div className="flex items-center gap-2">
                <span className="inline-flex gap-1" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, i) => <Star key={i} size={28} aria-hidden fill="#f5cf45" strokeWidth={0} />)}
                </span>
                <p className="font-display text-2xl font-semibold leading-none">5.0</p>
              </div>
              <blockquote>
                <p className="review-small">{review.before}</p>
                <p className="review-key">{review.key}</p>
                {review.after ? <p className="review-small">{review.after}</p> : null}
              </blockquote>
              <figcaption className="mt-4 text-[15px] text-muted">{review.attribution}</figcaption>
            </figure>
          ))}
        </div>
        <a
          href={UPWORK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="stitch-link mt-10 inline-flex min-h-11 items-center text-base font-semibold"
        >
          See all reviews on Upwork
        </a>
      </div>
    </section>
  );
}
