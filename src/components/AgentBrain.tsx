import { ArrowDown } from "lucide-react";
import { PillLink, SectionHead } from "./ui";

const agents = ["Claude Duet", "Metamuse", "Grokbot", "ChatGPT and Dot"];

const brain = [
  { name: "Skills", detail: "How each job is done, step by step." },
  { name: "Build knowledge", detail: "How we build and ship, and what done means." },
  { name: "Company knowledge", detail: "Products, prices, policies and past decisions." },
  { name: "Rules", detail: "What each agent can read, draft, or never touch." },
  { name: "Memory", detail: "What was learned last time, dated and kept current." },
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

/** The company brain: several AI agents working from one shared folder of skills, knowledge and rules. */
export default function AgentBrain() {
  return (
    <section id="agents" aria-labelledby="agents-title" className="zone-dark zone-raised relative px-5 py-24 sm:px-6 md:py-36">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          id="agents-title"
          n=""
          label="How I work with AI agents"
          title="One brain for all your AI agents"
          lead="Most companies use AI one chat at a time. Every tool starts from zero and forgets what it learned. I set up one company brain that every AI agent works from, with clear rules. The agents do the routine work, and only the risky steps come to a person."
        />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* The setup, drawn as a flow */}
          <div className="lg:col-span-6" aria-label="How the agents, the brain and your approval fit together">
            <ul className="grid grid-cols-2 gap-3">
              {agents.map((a) => (
                <li key={a} className="rounded-lg border border-border px-4 py-3 text-center text-base font-medium text-foreground">
                  {a}
                </li>
              ))}
            </ul>
            <p className="my-3 flex items-center justify-center gap-2 text-sm text-muted">
              <ArrowDown size={16} aria-hidden /> every agent reads the same brain
            </p>
            <div className="rounded-xl border border-accent/50 bg-surface p-5">
              <p className="text-lg font-semibold text-foreground">Company brain</p>
              <p className="mt-1 text-sm text-muted">One shared folder of skills and knowledge</p>
              <dl className="mt-4 divide-y divide-border border-t border-border">
                {brain.map((b) => (
                  <div key={b.name} className="grid grid-cols-[9rem_minmax(0,1fr)] gap-3 py-2.5 text-sm">
                    <dt className="font-medium text-foreground">{b.name}</dt>
                    <dd className="text-muted">{b.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="my-3 flex items-center justify-center gap-2 text-sm text-muted">
              <ArrowDown size={16} aria-hidden /> agents do the work inside your apps and sites
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-border px-4 py-3">
                <p className="text-base font-medium text-foreground">Routine work</p>
                <p className="mt-1 text-sm text-muted">Done on its own. No waiting on you.</p>
              </div>
              <div className="rounded-lg border-2 border-accent px-4 py-3">
                <p className="text-base font-medium text-foreground">Risky steps</p>
                <p className="mt-1 text-sm text-muted">Come to you for a yes or a fix.</p>
              </div>
            </div>
            <p className="mt-3 text-center text-sm text-muted">Your fixes go back into the brain as new rules.</p>
          </div>

          {/* The words */}
          <div className="space-y-10 lg:col-span-6">
            <div>
              <h3 className="text-xl font-semibold text-foreground">You talk, the agents do the clicking</h3>
              <p className="mt-3 text-pretty text-base leading-relaxed text-muted">
                Each agent has its own workspace, sign-ins and specialist tools, and they all share the same company accounts, documents and brain. You ask in plain words and the work gets done inside your sites and apps. Nobody clicks through screens to do repetitive digital work.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">Only risky steps come to you</h3>
              <p className="mt-3 text-pretty text-base leading-relaxed text-muted">
                Anything that speaks for you, spends for you or can&apos;t be undone waits for a person:
              </p>
              <ul className="mt-3 space-y-1.5 text-base text-foreground">
                {approvals.map((a) => (
                  <li key={a} className="flex gap-3">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-muted" aria-hidden />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">It gets better every week</h3>
              <p className="mt-3 text-pretty text-base leading-relaxed text-muted">
                Your review is also feedback. Fix the tone of a proposal or the style of a post once, and the agent writes that fix into the brain. The next draft comes out your way.
              </p>
            </div>
            <div className="border-t border-border pt-8">
              <p className="text-pretty text-base leading-relaxed text-foreground">
                I run this myself every day. Claude Duet, Metamuse, Grokbot and ChatGPT with its Dot agent all work from one brain folder. I can set the same thing up for your company.
              </p>
              <div className="mt-6">
                <PillLink href="/brief?type=business">Set this up for my company</PillLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
