import { ArrowDown, ArrowRight, Clock, RotateCcw, ShieldCheck, TrendingUp } from "lucide-react";
import { PillLink, SectionHead } from "./ui";

const known = ["Customer records", "Past orders and visits", "Internal data and reports", "Prices and policies"];

const brain = [
  { name: "Skills", detail: "How each job is done" },
  { name: "Build knowledge", detail: "How we build and ship" },
  { name: "Company knowledge", detail: "Products and prices" },
  { name: "Rules", detail: "What each agent may touch" },
  { name: "Memory", detail: "What was learned last time" },
];

const agents = ["Claude Duet", "Metamuse", "Grokbot", "OpenAI Dots"];

const actions = [
  "Predict what customers need next",
  "Spot who is ready to buy again",
  "Personalise offers and service",
  "Test new ideas cheaply",
  "Scale what your best people know",
];

const newMoney = ["New products", "New customers", "New markets", "Higher margins", "New revenue streams"];

const basics = [
  { title: "Hours back", text: "Routine work gets done on its own, inside your apps and sites.", Icon: Clock },
  { title: "Your yes", text: "Risky steps wait for a person. Nothing goes out without you.", Icon: ShieldCheck },
];

const approvals = [
  "Posting or publishing: posts, profiles, videos",
  "Messages, emails and proposals sent in your name",
  "Spending, payments and orders",
  "Deleting or cancelling",
  "Signing or accepting terms",
  "Sharing files or data outside the company",
  "Changing logins, passwords or who has access",
  "Anything legal, HR or client sensitive",
];

function StepTitle({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 text-sm font-semibold text-foreground">
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-foreground text-xs font-semibold text-background tabular-nums">
        {n}
      </span>
      {children}
    </p>
  );
}

/** Joins two diagram columns: a right arrow on wide screens, a down arrow when stacked. */
function Joiner() {
  return (
    <div className="flex items-center justify-center py-1 lg:py-0" aria-hidden>
      <span className="grid h-9 w-9 place-items-center rounded-full border border-border bg-surface text-muted">
        <ArrowDown size={16} className="lg:hidden" />
        <ArrowRight size={16} className="hidden lg:block" />
      </span>
    </div>
  );
}

/** The company brain: what a business already knows, one shared brain, several agents, and what comes out. */
export default function AgentBrain() {
  return (
    <section id="agents" aria-labelledby="agents-title" className="zone-light zone-white relative px-5 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          id="agents-title"
          n=""
          label="How I work with AI agents"
          title="One brain for all your AI agents"
          lead="Most companies use AI one chat at a time. Every tool starts from zero and forgets what it learned. I set up one company brain that every AI agent works from, with clear rules. The agents turn what your business already knows into new revenue, not just saved hours, and only the risky steps come to a person."
        />

        {/* Diagram */}
        <figure className="mt-14 rounded-2xl border border-border bg-[#f6f8fa] p-4 sm:p-6 md:p-8" aria-labelledby="agents-diagram-caption">
          <figcaption id="agents-diagram-caption" className="sr-only">
            Your business data feeds one company brain. Claude Duet, Metamuse, Grokbot and OpenAI Dots all work from that brain. They use it to predict what customers need, spot who is ready to buy again, personalise offers, test ideas cheaply and scale what your best people know. That leads to new products, new customers, new markets, higher margins and new revenue streams, plus hours back, with risky steps waiting for your yes. Your fixes go back into the brain as new rules.
          </figcaption>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.15fr)_auto_minmax(0,1fr)] lg:items-stretch lg:gap-4">
            {/* 1. What you already have */}
            <div className="rounded-xl border border-border bg-surface p-5 shadow-[0_6px_20px_-12px_rgba(7,18,28,0.18)]">
              <StepTitle n={1}>What your business already knows</StepTitle>
              <ul className="mt-4 space-y-2">
                {known.map((k) => (
                  <li key={k} className="rounded-lg bg-[#f1f4f7] px-3 py-2 text-[15px] text-foreground">
                    {k}
                  </li>
                ))}
              </ul>
            </div>

            <Joiner />

            {/* 2. The brain */}
            <div className="rounded-xl border-2 border-accent bg-surface p-5 shadow-[0_10px_28px_-14px_rgba(2,111,169,0.35)]">
              <StepTitle n={2}>One company brain</StepTitle>
              <p className="mt-1 pl-[34px] text-sm text-muted">A shared folder every agent reads</p>
              <dl className="mt-4 divide-y divide-border">
                {brain.map((b) => (
                  <div key={b.name} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 py-2">
                    <dt className="text-[15px] font-medium text-foreground">{b.name}</dt>
                    <dd className="text-sm text-muted">{b.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <Joiner />

            {/* 3. The agents */}
            <div className="rounded-xl border border-border bg-surface p-5 shadow-[0_6px_20px_-12px_rgba(7,18,28,0.18)]">
              <StepTitle n={3}>Agents that act on it</StepTitle>
              <ul className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-1">
                {agents.map((a) => (
                  <li key={a} className="flex items-center gap-2.5 rounded-lg border border-border px-3 py-2 text-[15px] font-medium text-foreground">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden />
                    {a}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted">Each has its own workspace and tools.</p>
            </div>
          </div>

          {/* Row 1 to row 2 */}
          <p className="my-5 flex items-center gap-3 text-sm font-medium text-muted">
            <span className="h-px flex-1 bg-border" aria-hidden />
            <ArrowDown size={15} aria-hidden className="shrink-0" />
            Then the agents put it to work
            <span className="h-px flex-1 bg-border" aria-hidden />
          </p>

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.15fr)_auto_minmax(0,1fr)] lg:items-stretch lg:gap-4">
            {/* 4. What the agents do with it */}
            <div className="rounded-xl border border-border bg-surface p-5 shadow-[0_6px_20px_-12px_rgba(7,18,28,0.18)]">
              <StepTitle n={4}>What the agents do with it</StepTitle>
              <ul className="mt-4 space-y-2">
                {actions.map((k) => (
                  <li key={k} className="rounded-lg bg-[#f1f4f7] px-3 py-2 text-[15px] text-foreground">
                    {k}
                  </li>
                ))}
              </ul>
            </div>

            <Joiner />

            {/* 5. Where new money comes from */}
            <div className="rounded-xl border-2 border-accent bg-[#eaf4fa] p-5 shadow-[0_10px_28px_-14px_rgba(2,111,169,0.35)]">
              <StepTitle n={5}>Where new money comes from</StepTitle>
              <ul className="mt-4 space-y-2">
                {newMoney.map((m) => (
                  <li key={m} className="flex items-center gap-2.5 rounded-lg bg-surface px-3 py-2 text-[15px] font-medium text-foreground">
                    <TrendingUp size={16} className="shrink-0 text-accent" aria-hidden />
                    {m}
                  </li>
                ))}
              </ul>
            </div>

            {/* Spacer keeps the columns lined up with the row above */}
            <div className="hidden w-9 lg:block" aria-hidden />

            {/* Plus the basics */}
            <div className="mt-3 flex flex-col gap-3 lg:mt-0">
              <p className="text-sm font-semibold text-foreground">And every day</p>
              {basics.map((o) => (
                <div key={o.title} className="flex-1 rounded-xl border border-border bg-surface p-5">
                  <p className="flex items-center gap-2 text-base font-semibold text-foreground">
                    <o.Icon size={18} className="text-muted" aria-hidden />
                    {o.title}
                  </p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{o.text}</p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-5 flex items-center gap-2 text-sm text-muted">
            <RotateCcw size={15} aria-hidden className="shrink-0" />
            Your fixes go back into the brain as new rules, so the next round comes out your way.
          </p>
        </figure>

        {/* The words */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          <div>
            <h3 className="text-xl font-semibold text-foreground">It finds money, not just time</h3>
            <p className="mt-3 text-pretty text-base leading-relaxed text-muted">
              Most AI work stops at saving hours. The bigger win is already sitting in your customer records and internal data: who is due back, who is drifting away, what they bought before. The agents read that, get the follow-up ready, and point to new products, customers and markets worth testing. Day to day I analyse retention data and build AI agents that act on it.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-foreground">You talk, the agents do the clicking</h3>
            <p className="mt-3 text-pretty text-base leading-relaxed text-muted">
              Each agent has its own workspace, sign-ins and specialist tools, and they all share the same company accounts, documents and brain. You ask in plain words and the work gets done inside your sites and apps. Nobody clicks through screens to do repetitive digital work.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-foreground">It gets better every week</h3>
            <p className="mt-3 text-pretty text-base leading-relaxed text-muted">
              Your review is also feedback. Fix the tone of a proposal or the style of a post once, and the agent writes that fix into the brain. The next draft comes out your way.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-[#f6f8fa] p-6 md:p-8">
          <h3 className="text-xl font-semibold text-foreground">Only risky steps come to you</h3>
          <p className="mt-2 text-pretty text-base leading-relaxed text-muted">
            Anything that speaks for you, spends for you or can&apos;t be undone waits for a person:
          </p>
          <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2.5 text-base text-foreground sm:grid-cols-2">
            {approvals.map((a) => (
              <li key={a} className="flex gap-3">
                <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                {a}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl text-pretty text-base leading-relaxed text-foreground">
            I run this myself every day. Claude Duet, Metamuse, Grokbot and OpenAI Dots all work from one brain folder. I can set the same thing up for your company.
          </p>
          <PillLink href="/brief?type=business" className="shrink-0">Set this up for my company</PillLink>
        </div>
      </div>
    </section>
  );
}
