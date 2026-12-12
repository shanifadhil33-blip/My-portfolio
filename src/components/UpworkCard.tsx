import { ArrowUpRight, Star } from "lucide-react";
import { UPWORK_URL } from "@/lib/site";

function UpworkLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
    </svg>
  );
}

export default function UpworkCard() {
  return (
    <section aria-label="Upwork reviews" className="zone-dark relative">
      <div className="mx-auto max-w-6xl px-5 pb-16 sm:px-6">
        <a
          href={UPWORK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block overflow-hidden rounded-[28px] p-px transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.99]"
          style={{ background: "linear-gradient(135deg, rgba(20,168,0,0.75), rgba(255,255,255,0.08) 40%, rgba(255,255,255,0.04) 60%, rgba(20,168,0,0.45))" }}
        >
          <div
            className="relative flex flex-col gap-6 rounded-[27px] px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-7"
            style={{ background: "radial-gradient(120% 140% at 0% 0%, rgba(20,168,0,0.22), rgba(10,14,12,0.92) 55%), #0b0f0d" }}
          >
            <div aria-hidden className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#14a800]/20 blur-3xl transition-opacity duration-300 group-hover:opacity-90" />
            <div className="relative flex items-center gap-5">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#14a800] text-white shadow-[0_10px_30px_rgba(20,168,0,0.45),inset_0_1px_0_rgba(255,255,255,0.35)] sm:h-[72px] sm:w-[72px]">
                <UpworkLogo className="h-9 w-9 sm:h-10 sm:w-10" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-[0.13em] text-[#6fda5c] uppercase">Top Rated on Upwork</p>
                <p className="mt-1 text-xl font-medium tracking-[-0.02em] text-foreground sm:text-2xl">Verified client reviews</p>
                <p className="mt-1.5 flex items-center gap-1.5 text-sm text-muted">
                  <span className="flex text-[#f5b301]" aria-hidden>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                    ))}
                  </span>
                  <span>5.0 rating</span>
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {["$10K+ earned", "100% Job Success", "Top Rated"].map((stat) => (
                    <li key={stat} className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-sm font-medium text-foreground backdrop-blur">
                      {stat}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <span className="relative inline-flex min-h-12 items-center justify-center gap-2 self-stretch rounded-full bg-[#14a800] px-6 text-base font-medium text-white shadow-[0_8px_24px_rgba(20,168,0,0.35)] transition-colors duration-150 group-hover:bg-[#108a00] sm:self-auto">
              See all reviews on Upwork <ArrowUpRight size={18} aria-hidden />
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}
