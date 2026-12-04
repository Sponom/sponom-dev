"use client";

import { useState } from "react";

const STAGES = [
  {
    name: "Plan",
    pain: "Features start from a chat thread, and the definition of done drifts mid-build.",
    fix: [
      "Each feature begins with a concise written intent: the problem, the affected users and the success metric.",
      "The agent interviews the product owner on the questions teams usually skip, until the intent is unambiguous.",
    ],
    inRepo: "intent.md per feature",
  },
  {
    name: "Design",
    pain: "Decisions live in calls and threads, so the design is still moving in the final week.",
    fix: [
      "A single design record per feature holds only decided requirements, with an auditable decision log.",
      "The agent classifies call notes and mockups into decided, proposed and open items.",
    ],
    inRepo: "design.md with a decision log",
  },
  {
    name: "Build",
    pain: "Agents produce code fast but inconsistently, and repeat the same mistakes week after week.",
    fix: [
      "No implementation without an approved plan.",
      "Team conventions are codified once, so the agent follows them the way a well-onboarded engineer would.",
      "Deterministic guardrails block risky actions such as reading secrets.",
    ],
    inRepo: "plan.md, CLAUDE.md, team rules, hooks",
  },
  {
    name: "Test",
    pain: "Test coverage reflects what the author anticipated, not what the change actually does.",
    fix: [
      "Every change receives a test plan derived from its code; each condition becomes a test case.",
      "An evaluation set built from your real tasks tracks whether the setup improves or regresses over time.",
    ],
    inRepo: "QA plan skill, evals",
  },
  {
    name: "Review & deploy",
    pain: "Pull request volume grows while reviewer capacity stays flat, and work queues for days.",
    fix: [
      "Automated AI review runs first, catching defects and convention violations before a human looks.",
      "Every finding cites the rule behind it; the human reviewer keeps the final decision.",
    ],
    inRepo: "review skill, conventions, code owners",
  },
  {
    name: "Maintain",
    pain: "The same review comment appears for the tenth time, and bugs bounce between teams.",
    fix: [
      "Bug investigations are evidence-based: the exact line of code and the change that introduced it.",
      "Support requests are routed directly to the owning team.",
      "Recurring review feedback becomes a codified rule, so the agent learns it once.",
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
                isActive
                  ? "bg-ae-flow text-ae-base"
                  : "text-ae-ink-2 hover:bg-ae-surface hover:text-ae-ink"
              }`}
            >
              <span
                className={`grid place-items-center w-5 h-5 rounded-full text-xs tabular-nums ${
                  isActive ? "bg-ae-base/20" : "bg-ae-ink/10"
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
          <p className="text-sm font-medium text-ae-choke mb-3">
            Typical failure mode
          </p>
          <p className="text-xl sm:text-2xl leading-snug">{stage.pain}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-ae-flow mb-3">
            What Shipped puts in place
          </p>
          <ul className="space-y-3 mb-6">
            {stage.fix.map((line) => (
              <li key={line} className="flex gap-3 leading-relaxed">
                <svg
                  viewBox="0 0 20 20"
                  className="w-5 h-5 flex-none mt-0.5 text-ae-flow"
                  fill="none"
                  aria-hidden
                >
                  <path
                    d="M5 10.5l3 3 7-7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {line}
              </li>
            ))}
          </ul>
          <p className="text-sm text-ae-ink-2">
            Artifacts: <span className="text-ae-ink">{stage.inRepo}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
