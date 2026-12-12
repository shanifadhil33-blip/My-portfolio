import { approvedReviews } from "@/lib/reviews-store";
import ReviewForm from "./ReviewForm";
import StarRow from "./StarRow";
import { SectionHead } from "./ui";

export default async function Reviews() {
  const reviews = await approvedReviews();
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="zone-light relative border-t border-border px-5 py-24 sm:px-6 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          id="reviews-title"
          n="05"
          label="Reviews"
          title="What clients say."
          lead="Worked with me? Leave a star rating and a few words. I read each one before it goes live."
        />
        <div className="mt-14 grid items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div className="min-w-0">
            {reviews.length > 0 ? (
              <ul className="flex flex-col gap-4">
                {reviews.map((review) => (
                  <li key={review.id} className="rounded-3xl border border-border bg-surface p-6 shadow-[var(--card-shadow)] sm:p-7">
                    <StarRow rating={review.rating} />
                    <p className="mt-4 whitespace-pre-line break-words text-pretty text-lg leading-relaxed text-foreground">{review.body}</p>
                    <p className="mt-4 text-base font-medium text-foreground">
                      {review.name}
                      {review.role ? <span className="font-normal text-muted">{`, ${review.role}`}</span> : null}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="rounded-3xl border border-dashed border-border bg-surface/60 p-7 sm:p-8">
                <StarRow rating={5} size={22} />
                <p className="mt-4 text-xl font-medium tracking-[-0.02em] text-foreground">Be the first to leave a review.</p>
                <p className="mt-2 max-w-md text-pretty text-base leading-relaxed text-muted">
                  Reviews from my Upwork clients are in the Work section above. Anything you write here shows on this page once I have approved it.
                </p>
              </div>
            )}
          </div>
          <ReviewForm />
        </div>
      </div>
    </section>
  );
}
