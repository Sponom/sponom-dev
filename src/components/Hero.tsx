import type { Translation } from "@/lib/i18n/types";

interface HeroProps {
  translations: Translation;
}

export default function Hero({ translations: t }: HeroProps) {
  return (
    <section className="relative overflow-hidden px-6 pt-36 pb-20 sm:pt-44 sm:pb-24">
      <div aria-hidden className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgb(43_163_247_/_0.12),transparent_70%)]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-3xl mx-auto text-center relative">
        <h1 className="text-4xl sm:text-5xl md:text-[3.5rem] font-bold tracking-[-0.03em] mb-6 leading-[1.08] text-balance">
          {t.hero.headline1}
          <br />
          <span className="text-accent">{t.hero.headline2}</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
          {t.hero.description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-3 bg-accent text-white dark:text-[#041218] font-medium rounded-full shadow-sm hover:bg-accent-light hover:-translate-y-px transition-all"
          >
            {t.hero.ctaProducts}
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-3 border border-border font-medium rounded-full hover:bg-foreground/5 transition-colors"
          >
            {t.hero.ctaContact}
          </a>
        </div>
      </div>
    </section>
  );
}
