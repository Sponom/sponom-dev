"use client";

import { useState } from "react";

const STAGES = [
  {
    name: "Plan",
    pain: "A feature starts from a chat message. Halfway through, nobody remembers what “done” meant.",
    fix: [
      "Every feature starts with a short written goal: the problem, who has it, how you will know it worked.",
      "Claude asks the product owner the questions people usually skip, until the goal is clear.",
    ],
    inRepo: "intent.md per feature",
  },
  {
    name: "Design",
    pain: "Decisions live in calls and threads, so the design is still changing in the last week.",
    fix: [
      "One page per feature holds only what is decided, with a log of who decided what and when.",
      "Claude sorts call notes and mockups into decided, proposed and still open.",
    ],
    inRepo: "design.md with a decision log",
  },
  {
    name: "Build",
    pain: "Claude writes fast, but in its own style, and makes the same mistake again next week.",
    fix: [
      "No code before there is an agreed plan.",
      "Your team's rules are written down once, so Claude follows them like a new teammate would.",
      "Guard rails stop risky actions, like reading secret files.",
    ],
    inRepo: "plan.md, CLAUDE.md, team rules, hooks",
  },
  {
    name: "Test",
    pain: "Tests cover what the author thought of, not what the change really does.",
    fix: [
      "Each change gets a test plan built from its code: every condition becomes a case.",
      "A small set of real tasks from your work shows if the setup gets better or worse over time.",
    ],
    inRepo: "QA plan skill, evals",
  },
  {
    name: "Review & deploy",
    pain: "Twice the pull requests, the same reviewers. Work waits for days.",
    fix: [
      "An AI review runs first and catches bugs and broken team rules before a person looks.",
      "Every comment says which rule it is based on. A person still makes the call.",
    ],
    inRepo: "review skill, conventions, code owners",
  },
  {
    name: "Maintain",
    pain: "The same review comment for the tenth time. Bugs bounce between teams.",
    fix: [
      "Bugs are investigated with proof: the line of code, the change that broke it.",
      "Support requests go straight to the team that owns them.",
      "A comment that keeps coming back becomes a rule, so Claude learns it once.",
    ],
    inRepo: "investigate and triage skills",
  },
];

export default function AiEnablementStages() {
  const [active, setActive] = useState(0);
  const stage = STAGES[active];

  return (
    <div className="rounded-3xl bg-ae-surface border border-ae-rule overflow-hidden">
      <div
        role="tablist"
        aria-label="Stages of building a feature"
        className="flex gap-1 overflow-x-auto p-2 bg-ae-base/60 border-b border-ae-rule"
      >
        {STAGES.map((s, i) => {
          const isActive = i === active;
          return (
            <button
              key={s.name}
              role="tab"
              id={`ae-tab-${i}`}
              aria-selected={isActive}
              aria-controls="ae-stage-panel"
              onClick={() => setActive(i)}
              className={`flex-none flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ae-flow ${
                isActive ? "bg-ae-ink text-white" : "text-ae-ink-2 hover:bg-ae-surface hover:text-ae-ink"
              }`}
            >
              <span
                className={`grid place-items-center w-5 h-5 rounded-full text-xs tabular-nums ${
                  isActive ? "bg-white/15" : "bg-ae-ink/[0.07]"
                }`}
              >
                {i + 1}
              </span>
              {s.name}
            </button>
          );
        })}
      </div>

      <div
        id="ae-stage-panel"
        role="tabpanel"
        aria-labelledby={`ae-tab-${active}`}
        className="grid md:grid-cols-2 gap-8 md:gap-12 p-6 sm:p-10"
      >
        <div>
          <p className="text-sm font-medium text-ae-choke mb-3">The usual problem</p>
          <p className="text-xl sm:text-2xl leading-snug">{stage.pain}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-ae-flow mb-3">What changes</p>
          <ul className="space-y-3 mb-6">
            {stage.fix.map((line) => (
              <li key={line} className="flex gap-3 leading-relaxed">
                <svg viewBox="0 0 20 20" className="w-5 h-5 flex-none mt-0.5 text-ae-flow" fill="none" aria-hidden>
                  <path d="M5 10.5l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {line}
              </li>
            ))}
          </ul>
          <p className="text-sm text-ae-ink-2">
            In your repo: <span className="text-ae-ink">{stage.inRepo}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
