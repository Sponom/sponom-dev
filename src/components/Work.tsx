"use client";

import { useState, type ReactNode } from "react";

interface WorkProps {
  title: string;
  tabs: { id: string; label: string; content: ReactNode }[];
}

/* Both panels stay in the HTML for search engines; the hidden one is display:none,
   so the shown one replays its entry animation on every switch. */
export default function Work({ title, tabs }: WorkProps) {
  const [active, setActive] = useState(0);

  return (
    <section
      id="work"
      className="py-24 px-6 bg-foreground/[0.02] dark:bg-white/[0.015] border-y border-border/60 scroll-mt-16"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {title}
          </h2>
        </div>

        <div className="flex justify-center mb-12">
          <div
            role="tablist"
            aria-label={title}
            className="relative grid grid-cols-2 p-1 rounded-full border border-border bg-background dark:bg-white/[0.03]"
          >
            <span
              aria-hidden
              className="absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-accent transition-transform duration-300 ease-out motion-reduce:transition-none"
              style={{ transform: `translateX(${active * 100}%)` }}
            />
            {tabs.map((tab, i) => (
              <button
                key={tab.id}
                role="tab"
                id={`work-tab-${tab.id}`}
                aria-selected={i === active}
                aria-controls={`work-panel-${tab.id}`}
                onClick={() => setActive(i)}
                className={`relative z-10 px-6 sm:px-8 py-2 rounded-full text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  i === active
                    ? "text-white dark:text-[#041218]"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {tabs.map((tab, i) => (
          <div
            key={tab.id}
            id={`work-panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`work-tab-${tab.id}`}
            hidden={i !== active}
            className="motion-safe:animate-[work-in_0.4s_ease-out]"
          >
            {tab.content}
          </div>
        ))}
      </div>
    </section>
  );
}
