import type { Metadata } from "next";
import Link from "next/link";

const TITLE = "Recapz — Privacy Policy";
const DESCRIPTION =
  "How the Recapz iOS app handles your data. Short version: everything stays locally on your device.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/recapz/privacy" },
};

export default function RecapzPrivacyPage() {
  return (
    <>
      <h1>Recapz — Privacy Policy</h1>
      <p className="text-sm">Last updated: January 2026</p>

      <p>
        Recapz is made by Sponom Dev (&ldquo;we&rdquo;, &ldquo;us&rdquo;). Your
        emotional data stays on your device. Period. We do not run servers, we
        have no user accounts, and we do not collect, sell, or share your data
        with anyone.
      </p>

      <h2>What the app stores locally</h2>
      <p>
        All moments, emotional states, optional context tags, timestamps, and
        preferences you create in Recapz are stored exclusively in local storage
        on your iPhone. That data is never transmitted to us.
      </p>
      <p>
        If you have iCloud Backup enabled on your device, your Recapz data may
        be included in your encrypted iCloud backup managed under Apple&rsquo;s
        iOS settings.
      </p>

      <h2>What we do not collect</h2>
      <ul>
        <li>No accounts, sign-ups, names, emails, or phone numbers.</li>
        <li>No analytics, usage tracking, advertising, or third-party SDKs.</li>
        <li>No location tracking or device advertising identifiers.</li>
        <li>
          No push notification servers — reminders are scheduled locally on your
          device.
        </li>
      </ul>

      <h2>Deleting your data</h2>
      <p>
        You can delete all your moments at any time in the app under{" "}
        <strong>Settings → History → Clear all data</strong>, or by deleting the
        app from your iPhone. Because we never had copies of your data, deleted
        data cannot be recovered by us.
      </p>

      <h2>Terms of Use</h2>
      <p>
        Recapz is a personal self-reflection tool, not medical or therapeutic
        care — see our <Link href="/recapz/terms/">Terms of Use</Link>.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about privacy in Recapz:{" "}
        <a href="mailto:sponom.dev@gmail.com">sponom.dev@gmail.com</a>.
      </p>
    </>
  );
}
