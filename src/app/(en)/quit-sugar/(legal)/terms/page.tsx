import type { Metadata } from "next";
import Link from "next/link";

const TITLE = "Quit Sugar — Terms of Use";
const DESCRIPTION =
  "The terms that apply when you use the Quit Sugar app, including subscriptions.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/quit-sugar/terms" },
};

export default function QuitSugarTermsPage() {
  return (
    <>
      <h1>Quit Sugar — Terms of Use</h1>
      <p className="text-sm">Last updated: 7 December 2026</p>

      <p>
        These terms are an agreement between you and Sponom Dev
        (&ldquo;we&rdquo;, &ldquo;us&rdquo;) covering the Quit Sugar app. By
        installing or using Quit Sugar, you accept them.
        If you do not accept them, do not use the app.
      </p>

      <h2>What Quit Sugar is</h2>
      <p>
        Quit Sugar is a personal habit tracker for cutting added sugar. It
        tracks your streak, savings, cravings, and slips, and stores everything
        on your device. See the{" "}
        <Link href="/quit-sugar/privacy/">Privacy Policy</Link> for details.
      </p>

      <h2>Not medical advice</h2>
      <p>
        Quit Sugar is a wellness and habit tool, not a medical device. It does
        not provide medical advice, diagnosis, or treatment. Milestones, tips,
        and estimates of sugar and money saved are general information for
        motivation only; individual experiences vary.
      </p>
      <p>
        Talk to a doctor or other qualified health professional before changing
        your diet, especially if you have diabetes, an eating disorder, are
        pregnant, or have any other medical condition. Do not use the app in an
        emergency.
      </p>

      <h2>Subscriptions</h2>
      <p>
        Quit Sugar Pro unlocks full access to the app. It is offered as an
        auto-renewable subscription:
      </p>
      <ul>
        <li>Annual: $29.99 per year, with a 3-day free trial.</li>
        <li>Weekly: $5.99 per week.</li>
      </ul>
      <p>
        Prices are shown in US dollars and may differ in your country; the price
        shown in the App Store before you buy applies. Payment is charged to your
        Apple ID account at confirmation of purchase, or when the free trial
        ends. The subscription renews automatically unless you cancel it at
        least 24 hours before the end of the current period. Your account is
        charged for renewal within 24 hours before the end of the current
        period. You can manage or cancel your subscription in your App Store
        account settings. Any unused part of a free trial is forfeited when you
        buy a subscription. Refunds are handled by Apple under its policies.
      </p>

      <h2>Licence</h2>
      <p>
        Your use of Quit Sugar is governed by Apple&rsquo;s{" "}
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
        Anything you log in Quit Sugar stays on your device and belongs to you.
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
        Apple is not a party to these terms and has no responsibility for Quit
        Sugar. Apple has no obligation to provide maintenance or support for it.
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
