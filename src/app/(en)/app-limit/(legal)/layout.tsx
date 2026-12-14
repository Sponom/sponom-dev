import Link from "next/link";

export default function AppLimitLegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="qs-page al-page relative isolate min-h-dvh overflow-x-clip scheme-light font-qs-body text-qs-label">
      <div
        aria-hidden
        className="fixed inset-0 z-0 pointer-events-none bg-qs-base"
      />

      <main className="relative z-1 max-w-2xl mx-auto px-6 py-16 sm:py-24">
        <Link
          href="/app-limit/"
          className="qs-eyebrow inline-block mb-12 hover:text-qs-label transition-colors"
        >
          ← App Limit
        </Link>

        <article className="qs-prose">{children}</article>

        <p className="mt-16 text-sm text-qs-label-2">
          <Link
            href="/app-limit/privacy/"
            className="hover:text-qs-label transition-colors"
          >
            Privacy
          </Link>
          <span className="mx-3 opacity-40">·</span>
          <Link
            href="/app-limit/terms/"
            className="hover:text-qs-label transition-colors"
          >
            Terms
          </Link>
        </p>
      </main>
    </div>
  );
}
