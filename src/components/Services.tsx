import Link from "next/link";
import type { Translation } from "@/lib/i18n/types";
import { ShippedMark } from "./AiEnablementLanding";

interface ServicesProps {
  translations: Translation;
}

/* The same band as on the Shipped page: code piles up at review, then flows out. */
const BAND_PATH =
  "M0,52 C60,52 70,50 130,50 C190,50 190,20 250,20 C310,20 310,26 370,26 C430,26 430,57 490,57 C550,57 560,48 620,48 L640,48 " +
  "L640,92 L620,92 C560,92 550,83 490,83 C430,83 430,114 370,114 C310,114 310,120 250,120 C190,120 190,90 130,90 C70,90 60,88 0,88 Z";

export default function Services({ translations: t }: ServicesProps) {
  const item = t.services.item;

  return (
    <Link
      href="/shipped"
      aria-label={`${item.title}: ${item.cta}`}
      className="group block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <article className="relative overflow-hidden rounded-3xl bg-ae-deep text-white border border-white/10 p-7 sm:p-10 grid md:grid-cols-[1fr_1fr] gap-10 items-center transition-transform duration-300 group-hover:-translate-y-0.5">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <ShippedMark className="w-10 h-10" />
            <span className="text-2xl font-bold tracking-tight">
              {item.title}
            </span>
            <span className="rounded-full bg-[#5fd3c2]/15 text-[#5fd3c2] text-xs font-semibold px-2.5 py-1">
              {item.badge}
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-tight mb-4">
            {item.tagline}
          </h3>
          <p className="text-white/70 leading-relaxed mb-6">
            {item.description}
          </p>
          <ul className="space-y-2 mb-8">
            {item.points.map((point) => (
              <li key={point} className="flex gap-2.5 text-white/90">
                <svg
                  viewBox="0 0 20 20"
                  className="w-5 h-5 flex-none text-[#5fd3c2]"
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
                {point}
              </li>
            ))}
          </ul>
          <span className="inline-flex items-center gap-2 rounded-full bg-white text-[#13201b] font-medium px-5 py-2.5 group-hover:bg-[#d5ebe7] transition-colors">
            {item.cta}
            <svg
              className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </span>
        </div>

        <svg viewBox="0 0 640 140" className="w-full h-auto" aria-hidden>
          <defs>
            <linearGradient id="services-band" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#5fd3c2" stopOpacity="0.35" />
              <stop offset="0.45" stopColor="#5fd3c2" stopOpacity="0.9" />
              <stop offset="0.68" stopColor="#5fd3c2" stopOpacity="0.9" />
              <stop offset="0.76" stopColor="#e0507f" />
              <stop offset="0.82" stopColor="#e0507f" />
              <stop offset="0.92" stopColor="#5fd3c2" stopOpacity="0.8" />
              <stop offset="1" stopColor="#5fd3c2" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          <path d={BAND_PATH} fill="url(#services-band)" />
        </svg>
      </article>
    </Link>
  );
}
