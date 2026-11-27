import type { Translation } from "@/lib/i18n/types";
import SocialLinks from "./SocialLinks";

interface ContactProps {
  translations: Translation;
}

export default function Contact({ translations: t }: ContactProps) {
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-foreground/[0.02] dark:bg-white/[0.015] border-t border-border/60"
    >
      <div className="relative overflow-hidden max-w-3xl mx-auto rounded-3xl border border-border bg-background dark:bg-white/[0.03] px-8 py-14 sm:px-14 sm:py-16 text-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgb(43_163_247_/_0.08),transparent_70%)]"
        />
        <div className="relative">
          <span className="text-accent text-xs font-semibold tracking-[0.16em] uppercase mb-3 block">
            {t.contact.sectionLabel}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-5">
            {t.contact.title}
          </h2>
          <p className="text-lg text-muted mb-9 max-w-xl mx-auto leading-relaxed">
            {t.contact.description}
          </p>

          <a
            href="mailto:sponom.dev@gmail.com"
            className="inline-block px-8 py-3.5 bg-accent text-white dark:text-[#041218] font-medium rounded-full shadow-sm hover:bg-accent-light hover:-translate-y-px transition-all"
          >
            {t.contact.cta}
          </a>

          <div className="mt-6">
            <a
              href="mailto:sponom.dev@gmail.com"
              className="text-sm text-muted hover:text-foreground transition-colors"
            >
              sponom.dev@gmail.com
            </a>
          </div>

          <SocialLinks variant="pills" className="mt-5" />
        </div>
      </div>
    </section>
  );
}
