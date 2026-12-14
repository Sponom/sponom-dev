import type { Metadata } from "next";
import Link from "next/link";

const TITLE = "App Limit - Support";
const DESCRIPTION = "Get help with the App Limit app: contact, subscriptions, and privacy.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/app-limit/support" },
};

export default function AppLimitSupportPage() {
  return (
    <>
      <h1>App Limit - Support</h1>

      <h2>Contact</h2>
      <p>
        Write to{" "}
        <a href="mailto:sponom.dev@gmail.com?subject=App%20Limit">sponom.dev@gmail.com</a>.
        In the app, open Settings and tap the support email to send a message
        with the right subject.
      </p>

      <h2>Common questions</h2>
      <p>
        See the <Link href="/app-limit/#faq">FAQ</Link> on the App Limit page.
      </p>

      <h2>Subscriptions</h2>
      <p>
        To restore a purchase on a new device, open the paywall or Settings in
        the app and tap Restore. To cancel or change your plan, go to your App
        Store account settings:{" "}
        <a
          href="https://apps.apple.com/account/subscriptions"
          target="_blank"
          rel="noopener noreferrer"
        >
          Manage subscriptions
        </a>
        . Refunds are handled by Apple.
      </p>

      <h2>Privacy</h2>
      <p>
        Your limits, schedules and screen time stay on your device. See the{" "}
        <Link href="/app-limit/privacy/">Privacy Policy</Link>.
      </p>
    </>
  );
}
