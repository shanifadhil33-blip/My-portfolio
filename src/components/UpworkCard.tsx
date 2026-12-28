import { Star } from "lucide-react";
import { UPWORK_URL } from "@/lib/site";

function UpworkLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
    </svg>
  );
}

/** Our own Top Rated mark: a blue rosette with a white star, not Upwork's badge artwork. */
function TopRatedStar() {
  return (
    <svg viewBox="0 0 24 24" width={26} height={26} aria-hidden className="shrink-0">
      <path fill="#25427f" d="M14.74 1.76A3.07 3.07 0 0 1 19.5 4.5A3.07 3.07 0 0 1 22.24 9.26A3.07 3.07 0 0 1 22.24 14.74A3.07 3.07 0 0 1 19.5 19.5A3.07 3.07 0 0 1 14.74 22.24A3.07 3.07 0 0 1 9.26 22.24A3.07 3.07 0 0 1 4.5 19.5A3.07 3.07 0 0 1 1.76 14.74A3.07 3.07 0 0 1 1.76 9.26A3.07 3.07 0 0 1 4.5 4.5A3.07 3.07 0 0 1 9.26 1.76A3.07 3.07 0 0 1 14.74 1.76Z" />
      <path fill="#fff" stroke="#fff" strokeWidth={1} strokeLinejoin="round" d="M12 6.7L13.44 10.32L17.33 10.57L14.33 13.06L15.29 16.83L12 14.75L8.71 16.83L9.67 13.06L6.67 10.57L10.56 10.32Z" />
    </svg>
  );
}

/** The Upwork numbers, printed on a garment care label that hangs from under the tape. */
export default function UpworkCard() {
  return (
    <aside aria-label="Upwork profile" className="care">
      <p className="flex items-center justify-center gap-2 text-sm font-semibold">
        <UpworkLogo className="h-5 w-5" /> Freelancer profile
      </p>
      <p className="mt-1 text-sm text-muted">Adhil S. · United Arab Emirates</p>
      <hr />
      <p className="care-big">100% Job Success</p>
      <p className="mt-1 flex items-center justify-center gap-2">
        <TopRatedStar /> Top Rated
      </p>
      <hr />
      <p className="care-big">5.0</p>
      <p className="my-1 flex justify-center gap-1" role="img" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }, (_, i) => <Star key={i} size={22} aria-hidden fill="#e0b21d" strokeWidth={0} />)}
      </p>
      <p>client reviews</p>
      <hr />
      <p className="care-big">$10K+</p>
      <p>earned</p>
      <hr />
      <a href={UPWORK_URL} target="_blank" rel="noopener noreferrer" className="stitch-link inline-flex min-h-11 items-center text-[15px] font-semibold">
        See all reviews on Upwork
      </a>
    </aside>
  );
}
