import type { Metadata } from "next";
import Link from "next/link";

const TITLE = "App Limit - Terms of Use";
const DESCRIPTION =
  "The terms that apply when you use the App Limit app, including purchases.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/app-limit/terms" },
};

export default function AppLimitTermsPage() {
  return (
    <>
      <h1>App Limit - Terms of Use</h1>
      <p className="text-sm">Last updated: 20 December 2026</p>

      <p>
        These terms are an agreement between you and Sponom Dev
        (&ldquo;we&rdquo;, &ldquo;us&rdquo;) covering the App Limit app. By
        installing or using App Limit, you accept them.
        If you do not accept them, do not use the app.
      </p>

      <h2>What App Limit is</h2>
      <p>
        App Limit is a screen time tool for iPhone. It limits how often you
        open the apps you pick, blocks apps on demand and on a schedule, and
        stores everything on your device. See the{" "}
        <Link href="/app-limit/privacy/">Privacy Policy</Link> for details.
      </p>
      <p>
        App Limit relies on Apple&rsquo;s Screen Time features. iOS decides
        when a block starts and ends, and a block can stop working if Screen
        Time access is turned off in iOS Settings. Do not rely on the app where
        a missed block could cause harm.
      </p>

      <h2>Purchases &amp; Pro Access</h2>
      <p>
        The free version includes 2 app limits, 1 schedule, Block Now, the
        Normal and Delay levels, the Bedtime insight, and the last 3 days of
        screen time. App Limit Pro adds up to 10 app limits and 10 schedules,
        the Strict level, the Morning and Peak hour insights, and screen time
        history older than 3 days. Pro is an auto-renewable subscription:
      </p>
      <ul>
        <li>Monthly: $4.99 per month.</li>
        <li>Yearly: $29.99 per year, with a 7-day free trial.</li>
      </ul>
      <p>
        Prices are shown in US dollars and may differ in your country; the price
        shown in the App Store before you buy applies. Payment is charged to your
        Apple ID account at confirmation of purchase. The subscription renews
        automatically unless it is canceled at least 24 hours before the end of
        the current period, and your account is charged for renewal within 24
        hours before the end of the current period. Any unused part of a free
        trial ends when you buy a subscription. Manage or cancel the
        subscription in your App Store account settings. Refunds are handled by
        Apple under its policies.
      </p>

      <h2>Licence</h2>
      <p>
        Your use of App Limit is governed by Apple&rsquo;s{" "}
        <a
          href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Licensed Application End User License Agreement
        </a>{" "}
        (standard EULA), together with these terms. You may not copy, sell,
        rent, sublicense, reverse-engineer, or modify the app, except where that
        restriction is prohibited by applicable law.
      </p>

      <h2>Your content</h2>
      <p>
        Your limits, schedules and settings in App Limit stays on your device and belongs to you.
        We do not receive it, claim it, or use it. You are responsible for your
        device and its backups.
      </p>

      <h2>No warranty</h2>
      <p>
        The app is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;,
        without warranties of any kind, express or implied, including
        merchantability, fitness for a particular purpose, and
        non-infringement. We do not warrant that it will be uninterrupted,
        error-free, or that it will meet your expectations.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, we are not liable for any
        indirect, incidental, special, or consequential damages, or for lost
        data or lost profits, arising from your use of the app. Nothing here
        limits liability that cannot be limited by law, including liability for
        death or personal injury caused by negligence. Your statutory consumer
        rights are unaffected.
      </p>

      <h2>Apple</h2>
      <p>
        Apple is not a party to these terms and has no responsibility for
        App Limit. Apple has no obligation to provide maintenance or support for it.
        If the app fails to conform to any applicable warranty, you may notify
        Apple and Apple will refund the purchase price, if any; to the maximum
        extent permitted by law, Apple has no other warranty obligation. We, not
        Apple, are responsible for addressing any claim relating to the app,
        including product liability, legal-compliance, and
        intellectual-property claims. Apple and its subsidiaries are third-party
        beneficiaries of these terms and may enforce them against you.
      </p>

      <h2>Termination</h2>
      <p>
        These terms apply until terminated by you or by us. They end
        automatically when you delete the app from your devices. Deleting the
        app does not cancel a subscription; cancel it in your App Store account
        settings.
      </p>

      <h2>Changes to these terms</h2>
      <p>
        We may update these terms. The updated version is published on this page
        with a new date, and continuing to use the app after that means you
        accept it.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms:{" "}
        <a href="mailto:sponom.dev@gmail.com">sponom.dev@gmail.com</a>.
      </p>
    </>
  );
}
