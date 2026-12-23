import { ArrowDown, ArrowRight, Bot, Clock, Crown, Hammer, Megaphone, PenLine, RotateCcw, ShieldCheck, TrendingUp, Workflow } from "lucide-react";
import { PillLink, SectionHead } from "./ui";

const known = ["Customer records", "Past orders and visits", "Internal data and reports", "Prices and policies"];

const opensUp = ["New products", "New customers", "New markets", "Higher margins", "New revenue streams"];

const brain = [
  { name: "Skills", detail: "How each job is done" },
  { name: "Build knowledge", detail: "How we build and ship" },
  { name: "Company knowledge", detail: "Products and prices" },
  { name: "Rules", detail: "What each agent may touch" },
  { name: "Memory", detail: "What was learned last time" },
];

const specialists = [
  { name: "Operations and reporting", Icon: Workflow },
  { name: "Sales and outreach", Icon: Megaphone },
  { name: "Content and social", Icon: PenLine },
  { name: "Builds and tools", Icon: Hammer },
];

const platforms = [
  { when: "Already on ChatGPT", name: "OpenAI Dots", text: "Built on your existing ChatGPT subscription." },
  { when: "Already on Claude", name: "Claude Duet", text: "Built on your existing Claude subscription." },
  { when: "Starting fresh", name: "Grok Bot", text: "Full multi agent setup with no prior AI subscription." },
  { when: "Small team, no AI budget", name: "Meta Muse", text: "Start with the free plan and grow from there." },
];

const outcomes = [
  { title: "Hours back", text: "Routine work gets done on its own, inside your apps and sites.", key: false, Icon: Clock },
  { title: "New revenue", text: "Customers who are due back or drifting away get spotted, with the follow up drafted.", key: true, Icon: TrendingUp },
  { title: "Your yes", text: "Risky steps wait for a person. Nothing goes out without you.", key: false, Icon: ShieldCheck },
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
            Your business data feeds one company brain, and can open up new products, new customers, new markets, higher margins and new revenue streams. A manager agent and specialist agents work from that brain. The same setup runs on the AI platform the company already uses. The result is hours back, new revenue, and risky steps that wait for your yes. Your fixes go back into the brain as new rules.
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
              <div className="mt-4 border-t border-border pt-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <TrendingUp size={16} className="shrink-0 text-accent" aria-hidden />
                  What it can open up
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {opensUp.map((o) => (
                    <li key={o} className="rounded-full border border-accent/40 bg-[#eaf4fa] px-3 py-1 text-sm font-medium text-foreground">
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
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
              <div className="mt-4 rounded-lg border-2 border-accent bg-[#eaf4fa] px-3 py-2.5">
                <p className="flex items-center gap-2 text-[15px] font-semibold text-foreground">
                  <Crown size={16} className="shrink-0 text-accent" aria-hidden />
                  Manager agent
                </p>
                <p className="mt-0.5 pl-6 text-sm text-muted">Coordinates the team and reports to you</p>
              </div>
              <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                {specialists.map((a) => (
                  <li key={a.name} className="flex items-center gap-2.5 rounded-lg border border-border px-3 py-2 text-[15px] font-medium text-foreground">
                    <a.Icon size={16} className="shrink-0 text-accent" aria-hidden />
                    {a.name}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-muted">One main agent coordinates specialist agents, each with its own workspace and tools.</p>
            </div>
          </div>

          {/* What comes out */}
          <div className="mt-6 border-t border-border pt-6">
            <p className="text-sm font-semibold text-foreground">What comes out</p>
            <ul className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
              {outcomes.map((o) => (
                <li
                  key={o.title}
                  className={`rounded-xl p-5 ${o.key ? "border-2 border-accent bg-[#eaf4fa]" : "border border-border bg-surface"}`}
                >
                  <p className="flex items-center gap-2 text-base font-semibold text-foreground">
                    <o.Icon size={18} className={o.key ? "text-accent" : "text-muted"} aria-hidden />
                    {o.title}
                  </p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{o.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted">
              <RotateCcw size={15} aria-hidden className="shrink-0" />
              Your fixes go back into the brain as new rules, so the next round comes out your way.
            </p>
          </div>
        </figure>

        {/* The words */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          <div>
            <h3 className="text-xl font-semibold text-foreground">It finds money, not just time</h3>
            <p className="mt-3 text-pretty text-base leading-relaxed text-muted">
              Most AI work stops at saving hours. The bigger win is already sitting in your customer records and internal data: who is due back, who is drifting away, what they bought before. The agents read that, get the follow up ready, and point to new products, customers and markets worth testing. Day to day I analyse retention data and build AI agents that act on it.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-foreground">You talk, the agents do the clicking</h3>
            <p className="mt-3 text-pretty text-base leading-relaxed text-muted">
              Each agent has its own workspace, logins and specialist tools, and they all share the same company accounts, documents and brain. You ask in plain words and the work gets done inside your sites and apps. Nobody clicks through screens to do repetitive digital work.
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

        {/* Platforms */}
        <div className="mt-12">
          <h3 className="text-xl font-semibold text-foreground">Built on the AI you already have</h3>
          <p className="mt-2 max-w-2xl text-pretty text-base leading-relaxed text-muted">
            You do not need four subscriptions. I set the same brain up on whichever platform fits your company&apos;s current plan and budget.
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {platforms.map((p) => (
              <li key={p.name} className="flex flex-col rounded-xl border border-border bg-surface p-5 shadow-[0_6px_20px_-12px_rgba(7,18,28,0.18)]">
                <p className="text-sm font-medium text-muted">{p.when}</p>
                <p className="mt-2 flex items-center gap-2 text-lg font-semibold text-foreground">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#eaf4fa] text-accent" aria-hidden>
                    <Bot size={18} />
                  </span>
                  {p.name}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl text-pretty text-base leading-relaxed text-foreground">
            I run this myself every day from one shared brain folder. I can set the same system up for your company on the platform that fits your plan and budget.
          </p>
          <PillLink href="/brief?type=business" className="shrink-0">Set this up for my company</PillLink>
        </div>
      </div>
    </section>
  );
}
