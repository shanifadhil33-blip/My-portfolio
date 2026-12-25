"use client";

import { useState } from "react";
import { Check, FolderOpen, PenLine } from "lucide-react";

// Made up jobs for a made up AC service company, labelled as an example on the page.
const jobs = [
  {
    agent: "Sales and outreach",
    ask: "Who is due for a service this month?",
    reads: ["Customer records", "Past visits", "Your message rules"],
    work: "Finds every customer whose last service was six months ago, and writes each one a message.",
    draft: "Hi Mariam, your AC was last serviced in June. Shall I book the next one?",
    yes: "Send it",
    done: "Sent. It waited for your yes.",
    fix: "Start with Dear",
    fixed: "Dear Mariam, your AC was last serviced in June. Shall I book the next one?",
    rule: "Every message starts with Dear.",
  },
  {
    agent: "Operations and reporting",
    ask: "How did we do last week?",
    reads: ["Job list", "Invoices", "Your report layout"],
    work: "Adds up the jobs, finds the late ones and why, and puts it all on one page.",
    draft: "Three jobs ran late, all waiting for the same part. Order two spares?",
    yes: "Order them",
    done: "Ordered. No money moved before your yes.",
    fix: "Late jobs first",
    fixed: "Late jobs: three, all waiting for the same part. Order two spares?",
    rule: "Late jobs go at the top of every report.",
  },
  {
    agent: "Content and social",
    ask: "Post about our summer offer.",
    reads: ["Prices", "Past posts", "Words you never use"],
    work: "Writes the post in your style, with the right price and a photo from your folder.",
    draft: "Summer is close. Book your AC service in April and skip the May queue.",
    yes: "Post it",
    done: "Posted. Nobody saw it before your yes.",
    fix: "Make it shorter",
    fixed: "Book your AC service in April. Skip the May queue.",
    rule: "Posts stay under ten words.",
  },
  {
    agent: "Builds and tools",
    ask: "Let customers book online.",
    reads: ["Services and prices", "Working hours", "How we build and ship"],
    work: "Builds the booking page, tests it on a phone and sends you a private link.",
    draft: "Your booking page is ready. Only you can open it for now.",
    yes: "Put it live",
    done: "Live. It stayed private until your yes.",
    fix: "Close Fridays",
    fixed: "Fridays are now closed on your booking page. Only you can open it for now.",
    rule: "No bookings on Fridays, in anything we build.",
  },
];

/** One job from the owner's question to the owner's yes, on a ticket. Pick an agent to see its kind of job. */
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
      <p className="job-note">An example for an AC service company. Try the buttons, nothing is really sent.</p>
    </div>
  );
}
