import Image from "next/image";
import type { Translation } from "@/lib/i18n/types";
import SocialLinks from "./SocialLinks";

interface AboutProps {
  translations: Translation;
}

export default function About({ translations: t }: AboutProps) {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Centered section header matching Projects & Contact */}
        <div className="text-center mb-12">
          <span className="text-accent text-xs font-semibold tracking-[0.16em] uppercase mb-3 block">
            {t.about.sectionLabel}
          </span>
          <Image
            src="/avatar.png"
            alt={t.about.name}
            width={72}
            height={72}
            className="rounded-full ring-2 ring-border shadow-sm mx-auto mb-5"
          />
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {t.about.name}
          </h2>
          <SocialLinks variant="pills" className="mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          {/* Left Card - Story */}
          <div className="bg-background dark:bg-white/[0.03] border border-border rounded-2xl p-8 flex flex-col justify-center">
            <div className="space-y-4 text-[0.975rem] text-muted leading-relaxed">
              {t.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right Card - Principles */}
          <div className="bg-background dark:bg-white/[0.03] border border-border rounded-2xl p-8">
            <h3 className="text-lg font-semibold mb-6">
              {t.about.valuesTitle}
            </h3>
            <ol className="space-y-5">
              {t.about.values.map((value, index) => (
                <li
                  key={index}
                  className="grid grid-cols-[1.75rem_1fr] gap-x-3 items-baseline"
                >
                  <span className="font-mono text-xs font-semibold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="font-medium mb-1">{value.title}</h4>
                    <p className="text-sm text-muted leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
