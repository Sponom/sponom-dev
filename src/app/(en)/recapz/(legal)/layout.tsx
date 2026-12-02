import Link from "next/link";

export default function RecapzLegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="rc-page relative isolate min-h-dvh overflow-x-clip scheme-light font-rc-body text-rc-label"
    >
      <div
        aria-hidden
        className="fixed inset-0 z-0 pointer-events-none bg-rc-base"
      />

      <main className="relative z-1 max-w-2xl mx-auto px-6 py-16 sm:py-24">
        <Link
          href="/recapz/"
          className="rc-eyebrow inline-block mb-12 hover:text-rc-label transition-colors"
        >
          ← Recapz
        </Link>

        <article className="rc-prose">{children}</article>

        <p className="mt-16 text-sm text-rc-label-2">
          <Link
            href="/recapz/privacy/"
            className="hover:text-rc-label transition-colors"
          >
            Privacy
          </Link>
          <span className="mx-3 opacity-40">·</span>
          <Link
            href="/recapz/terms/"
            className="hover:text-rc-label transition-colors"
          >
            Terms
          </Link>
        </p>
      </main>
    </div>
  );
}
