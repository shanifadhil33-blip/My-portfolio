import Image from "next/image";
import { ArrowUpRight, Crown, MapPin, Star } from "lucide-react";
import { UPWORK_URL } from "@/lib/site";

function UpworkLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
    </svg>
  );
}

/** Blue hexagon with a star, the Top Rated mark. */
function TopRatedMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="h-6 w-6 shrink-0">
      <path d="M12 1.6 21 6.8v10.4l-9 5.2-9-5.2V6.8z" fill="#2f6bff" />
      <path d="m12 7.1 1.46 2.96 3.27.48-2.37 2.3.56 3.25L12 14.56l-2.92 1.53.56-3.25-2.37-2.3 3.27-.48z" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function Stat({ value, label, children }: { value: string; label: string; children?: React.ReactNode }) {
  return (
    <div className="min-w-0 px-3 first:pl-0 last:pr-0 sm:px-5">
      <p className="flex items-center gap-1.5 text-[22px] font-semibold leading-none tracking-[-0.02em] text-foreground sm:text-3xl">
        {value}
        {children}
      </p>
      <p className="mt-2 text-sm leading-tight text-muted">{label}</p>
    </div>
  );
}

export default function UpworkCard() {
  return (
    <section aria-label="Upwork profile" className="upwork-band zone-dark relative pb-20 md:pb-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div
          className="relative rounded-[28px] p-px shadow-[0_30px_80px_-30px_rgba(20,168,0,0.45)]"
          style={{ background: "linear-gradient(135deg, rgba(20,168,0,0.85), rgba(255,255,255,0.1) 38%, rgba(255,255,255,0.05) 62%, rgba(20,168,0,0.55))" }}
        >
          <div
            className="relative overflow-hidden rounded-[27px] px-5 py-6 sm:px-8 sm:py-8"
            style={{ background: "radial-gradient(110% 130% at 0% 0%, rgba(20,168,0,0.24), rgba(10,14,12,0.94) 55%), #0b0f0d" }}
          >
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#14a800]/25 blur-3xl" />
            <div aria-hidden className="pointer-events-none absolute -bottom-28 left-1/3 h-56 w-56 rounded-full bg-[#14a800]/10 blur-3xl" />

            <p className="relative flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-black shadow-[0_8px_22px_rgba(0,0,0,0.45),inset_0_0_0_1px_rgba(255,255,255,0.6)]">
                <UpworkLogo className="h-6 w-6" />
              </span>
              <span className="text-base font-medium text-foreground">Freelancer profile</span>
            </p>

            <div className="relative mt-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
              <div className="min-w-0">
                <div className="flex items-center gap-4 sm:gap-5">
                  <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full ring-2 ring-[#14a800]/70 ring-offset-2 ring-offset-[#0b0f0d] sm:h-24 sm:w-24">
                    <Image
                      src="/adhil-portrait.jpg"
                      alt="Portrait of Adhil Shanif"
                      fill
                      sizes="96px"
                      className="rounded-full object-cover object-[50%_22%]"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-[28px]">Adhil S.</p>
                    <p className="mt-1 flex items-center gap-1.5 text-base text-muted">
                      <MapPin size={16} aria-hidden className="shrink-0" />
                      United Arab Emirates
                    </p>
                  </div>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  <li className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] py-1 pr-3.5 pl-1.5 text-sm font-medium text-foreground backdrop-blur">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2f6bff] text-white">
                      <Crown size={13} aria-hidden fill="currentColor" strokeWidth={1.5} />
                    </span>
                    100% Job Success
                  </li>
                  <li className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] py-1 pr-3.5 pl-1.5 text-sm font-medium text-foreground backdrop-blur">
                    <TopRatedMark />
                    Top Rated
                  </li>
                </ul>
              </div>

              <div className="flex shrink-0 flex-col gap-4 lg:w-[24rem]">
                <div className="grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 backdrop-blur sm:px-5">
                  <Stat value="$10K+" label="Total earnings" />
                  <Stat value="4" label="Total jobs" />
                  <Stat value="5.0" label="2 reviews">
                    <Star size={18} aria-hidden fill="#f5b301" strokeWidth={0} />
                  </Stat>
                </div>
                <a
                  href={UPWORK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#14a800] px-6 text-base font-medium text-white shadow-[0_8px_24px_rgba(20,168,0,0.35)] transition-[background-color,transform] duration-150 hover:bg-[#108a00] active:scale-[0.98]"
                >
                  See all reviews on Upwork <ArrowUpRight size={18} aria-hidden />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
