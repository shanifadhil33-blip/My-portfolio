import Thread from "./Thread";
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
  { name: "Operations and reporting" },
  { name: "Sales and outreach" },
  { name: "Content and social" },
  { name: "Builds and tools" },
];

const platforms = [
  { when: "Already on ChatGPT", name: "OpenAI Dots", text: "Built on your existing ChatGPT subscription." },
  { when: "Already on Claude", name: "Claude Duet", text: "Built on your existing Claude subscription." },
  { when: "Starting fresh", name: "Grok Bot", text: "Full multi agent setup with no prior AI subscription." },
  { when: "Small team, no AI budget", name: "Meta Muse", text: "Start with the free plan and grow from there." },
];

const outcomes = [
  { title: "Hours back", text: "Routine work gets done on its own, inside your apps and sites." },
  { title: "New revenue", text: "Customers who are due back or drifting away get spotted, with the follow up drafted." },
  { title: "Your yes", text: "Risky steps wait for a person. Nothing goes out without you." },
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

/** The company brain: what a business already knows, one shared brain, several agents, and what comes out. */
export default function AgentBrain() {
  return (
    <section id="agents" aria-labelledby="agents-title" className="zone-lining relative px-5 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          id="agents-title"
          label="How I work with AI agents"
          title="One brain for all your AI agents"
          lead="Most companies use AI one chat at a time. Every tool starts from zero and forgets what it learned. I set up one company brain that every AI agent works from, with clear rules. The agents turn what your business already knows into new revenue, not just saved hours, and only the risky steps come to a person."
        />

        {/* Diagram */}
        <figure className="mt-14" aria-labelledby="agents-diagram-caption">
          <figcaption id="agents-diagram-caption" className="sr-only">
            Your business data feeds one company brain, and can open up new products, new customers, new markets, higher margins and new revenue streams. A manager agent and specialist agents work from that brain. The same setup runs on the AI platform the company already uses. The result is hours back, new revenue, and risky steps that wait for your yes. Your fixes go back into the brain as new rules.
          </figcaption>

          <div className="lining-cols">
            <div>
              <p className="lining-title">What your business already knows</p>
              <ul className="lining-list">
                {known.map((k) => <li key={k}>{k}</li>)}
              </ul>
            </div>
            <div>
              <p className="lining-title">One company brain</p>
              <p className="mt-1 text-base text-muted">A shared folder every agent reads</p>
              <dl className="mt-3">
                {brain.map((b) => (
                  <div key={b.name} className="lining-row">
                    <dt>{b.name}</dt>
                    <dd>{b.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <p className="lining-title">What it can open up</p>
              <ul className="lining-list">
                {opensUp.map((o) => <li key={o}>{o}</li>)}
              </ul>
            </div>
          </div>

          <div className="lining-agents">
            <p className="lining-title">Agents that act on it</p>
            <p className="mt-2 max-w-2xl text-pretty text-base leading-relaxed text-muted">
              <b className="font-semibold text-foreground">Manager agent.</b> Coordinates the team and reports to you. One main agent coordinates specialist agents, each with its own workspace and tools.
            </p>
            <Thread stops={specialists.map((a) => a.name)} />
          </div>

          <div className="lining-out">
            <p className="lining-title">What comes out</p>
            <ul className="mt-5 grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-10">
              {outcomes.map((o) => (
                <li key={o.title}>
                  <p className="font-display text-2xl font-semibold">{o.title}</p>
                  <p className="mt-1.5 text-base leading-relaxed text-muted">{o.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-7 text-base leading-relaxed text-foreground">
              Your fixes go back into the brain as new rules, so the next round comes out your way.
            </p>
          </div>
        </figure>

        {/* The words */}
        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          <div>
            <h3 className="text-[22px] font-semibold leading-snug text-foreground">It finds money, not just time</h3>
            <p className="mt-3 text-pretty text-base leading-relaxed text-muted">
              Most AI work stops at saving hours. The bigger win is already sitting in your customer records and internal data: who is due back, who is drifting away, what they bought before. The agents read that, get the follow up ready, and point to new products, customers and markets worth testing. Day to day I analyse retention data and build AI agents that act on it.
            </p>
          </div>
          <div>
            <h3 className="text-[22px] font-semibold leading-snug text-foreground">You talk, the agents do the clicking</h3>
            <p className="mt-3 text-pretty text-base leading-relaxed text-muted">
              Each agent has its own workspace, logins and specialist tools, and they all share the same company accounts, documents and brain. You ask in plain words and the work gets done inside your sites and apps. Nobody clicks through screens to do repetitive digital work.
            </p>
          </div>
          <div>
            <h3 className="text-[22px] font-semibold leading-snug text-foreground">It gets better every week</h3>
            <p className="mt-3 text-pretty text-base leading-relaxed text-muted">
              Your review is also feedback. Fix the tone of a proposal or the style of a post once, and the agent writes that fix into the brain. The next draft comes out your way.
            </p>
          </div>
        </div>

        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-foreground sm:text-[28px]">Only risky steps come to you</h3>
          <p className="mt-2 text-pretty text-base leading-relaxed text-muted">
            Anything that speaks for you, spends for you or can&apos;t be undone waits for a person:
          </p>
          <ul className="lining-list lining-two">
            {approvals.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </div>

        {/* Platforms */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-foreground sm:text-[28px]">Built on the AI you already have</h3>
          <p className="mt-2 max-w-2xl text-pretty text-base leading-relaxed text-muted">
            You do not need four subscriptions. I set the same brain up on whichever platform fits your company&apos;s current plan and budget.
          </p>
          <ul className="mt-7 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {platforms.map((p) => (
              <li key={p.name}>
                <span className="woven woven-lining">{p.name}<small>{p.when}</small></span>
                <p className="mt-3 text-base leading-relaxed text-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl text-pretty text-lg leading-relaxed text-foreground">
            I run this myself every day from one shared brain folder. I can set the same system up for your company on the platform that fits your plan and budget.
          </p>
          <PillLink href="/brief?type=business" className="shrink-0">Set this up for my company</PillLink>
        </div>
      </div>
    </section>
  );
}
