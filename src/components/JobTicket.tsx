"use client";

import { useState } from "react";
import { Check, FolderOpen, PenLine } from "lucide-react";

// Made up jobs for a made up AI and automation agency, labelled as an example on the page.
const jobs = [
  {
    agent: "Sales and outreach",
    ask: "Which leads should we follow up today?",
    suggests: "Three proposals got no answer. Should I follow up?",
    reads: ["Leads and past emails", "Services and prices", "Your message rules"],
    work: "Finds the leads who went quiet after a proposal, and writes each one a short follow up.",
    draft: "Hi Sara, you asked us about automating your order emails. Is it still on your list this month?",
    yes: "Send it",
    done: "Sent. It waited for your yes.",
    fix: "Offer a demo",
    fixed: "Hi Sara, you asked us about automating your order emails. Want to see a short demo first?",
    rule: "Every follow up offers a short demo.",
  },
  {
    agent: "Operations and reporting",
    ask: "Are our client projects on track?",
    suggests: "One project looks over its hours. Should I check them all?",
    reads: ["Project board", "Hours logged", "Your report layout"],
    work: "Checks every project against its deadline and hours, and puts what needs you on one page.",
    draft: "One website project is 12 hours over, because the client asked for two extra pages. Send a quote for them?",
    yes: "Send quote",
    done: "Quote sent. It waited for your yes.",
    fix: "Show the cost",
    fixed: "One website project is 12 hours over, which is $600 of work. The client asked for two extra pages. Send a quote for them?",
    rule: "Extra hours always show what they cost.",
  },
  {
    agent: "Content and social",
    ask: "Turn our last project into a post.",
    suggests: "We finished a project last week. Should I turn it into a post?",
    reads: ["Project notes", "Past posts", "Words you never use"],
    work: "Writes the post in your style, leaves the client's name out and picks a screenshot.",
    draft: "A client was copying every website lead into a sheet by hand. Now an agent does it the minute a lead comes in.",
    yes: "Post it",
    done: "Posted. Nobody saw it before your yes.",
    fix: "End with a question",
    fixed: "A client was copying every website lead into a sheet by hand. Now an agent does it. What does your team still do by hand?",
    rule: "Every post ends with a question.",
  },
  {
    agent: "Builds and tools",
    ask: "Build the website chatbot for our new client.",
    suggests: "Our new client's site has no chatbot. Should I build one?",
    reads: ["Client brief", "Past builds", "How we build and ship"],
    work: "Builds the chatbot, asks it 30 test questions and puts it on a private link.",
    draft: "The chatbot is ready and got 28 of 30 test questions right. Only you can open it for now.",
    yes: "Share it",
    done: "Shared with the client. It stayed private until your yes.",
    fix: "Fix those two",
    fixed: "The chatbot now gets all 30 test questions right. Only you can open it for now.",
    rule: "Every test question must pass before a build comes to you.",
  },
];

/** One job from the owner's question, or the agent's own suggestion, to the owner's yes, on a ticket. Pick an agent to see its kind of job. */
export default function JobTicket() {
  const [picked, setPicked] = useState(0);
  const [answer, setAnswer] = useState<"yes" | "fix" | null>(null);
  const job = jobs[picked];

  return (
    <div className="job">
      <div className="job-tabs" role="group" aria-label="Pick an agent">
        {jobs.map((j, i) => (
          <button key={j.agent} type="button" aria-pressed={i === picked} onClick={() => { setPicked(i); setAnswer(null); }}>
            {j.agent}
          </button>
        ))}
      </div>

      <ol className="job-ticket" aria-label={`Example job for ${job.agent}`}>
        <li>
          <h4><i>1</i>You ask</h4>
          <p className="job-ask">{job.ask}</p>
          <p className="job-or">Or it suggests</p>
          <p className="job-suggest">{job.suggests}</p>
        </li>
        <li>
          <h4><i>2</i>It reads the brain</h4>
          <ul className="job-reads">
            {job.reads.map((r) => <li key={r}><FolderOpen size={17} aria-hidden />{r}</li>)}
          </ul>
        </li>
        <li>
          <h4><i>3</i>It does the work</h4>
          <p>{job.work}</p>
        </li>
        <li className="job-you">
          <h4><i>4</i>You decide</h4>
          <p className="job-draft">{answer === "fix" ? job.fixed : job.draft}</p>
          <div aria-live="polite">
            {answer ? (
              <div className="job-result">
                {answer === "yes" ? <Check size={20} aria-hidden /> : <PenLine size={18} aria-hidden />}
                <p>{answer === "yes" ? job.done : <><b>New rule in the brain:</b> {job.rule}</>}</p>
              </div>
            ) : null}
          </div>
          {answer ? (
            <button type="button" className="job-again" onClick={() => setAnswer(null)}>Try the other answer</button>
          ) : (
            <div className="job-buttons">
              <button type="button" className="job-yes" onClick={() => setAnswer("yes")}>{job.yes}</button>
              <button type="button" className="job-fix" onClick={() => setAnswer("fix")}>{job.fix}</button>
            </div>
          )}
        </li>
      </ol>
      <p className="job-note">An example for an AI and automation agency. Try the buttons, nothing is really sent.</p>
    </div>
  );
}
