import type { Metadata } from "next";
import Link from "next/link";

const TITLE = "Recapz — Terms of Use";
const DESCRIPTION = "Terms of Use for the Recapz iOS application.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/recapz/terms" },
};

export default function RecapzTermsPage() {
  return (
    <>
      <h1>Recapz — Terms of Use</h1>
      <p className="text-sm">Last updated: January 2026</p>

      <p>
        By downloading, installing, or using Recapz, you agree to these Terms of
        Use. If you do not agree, please do not use the app.
      </p>

      <h2>Description of the app</h2>
      <p>
        Recapz is a personal reflection and emotional awareness app for iOS. All
        entries and preferences are stored locally on your device. See our{" "}
        <Link href="/recapz/privacy/">Privacy Policy</Link> for details.
      </p>

      <h2>Not medical advice</h2>
      <p>
        Recapz is a self-reflection tool, not a medical device, therapy, or
        mental health treatment. It does not provide medical advice, diagnosis,
        or treatment and should not be used in emergency situations.
      </p>
      <p>
        If you are experiencing a mental health crisis, please contact a
        qualified mental health professional or your local emergency services
        (in the US, call or text 988 or 911).
      </p>

      <h2>Your content &amp; device</h2>
      <p>
        All content you record in Recapz remains yours. Because data is stored
        exclusively on your device, you are responsible for maintaining the
        security of your device and any backups via iCloud.
      </p>

      <h2>License &amp; intellectual property</h2>
      <p>
        We grant you a limited, non-exclusive, non-transferable, revocable
        license to use Recapz for personal, non-commercial purposes. The app
        design, graphics, and code remain the property of Sponom Dev. Your use
        is also subject to Apple&rsquo;s App Store Terms of Service.
      </p>

      <h2>Disclaimer &amp; liability</h2>
      <p>
        Recapz is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
        without warranties of any kind. To the maximum extent permitted by law,
        Sponom Dev shall not be liable for any indirect, incidental, or
        consequential damages arising from your use of the app.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms:{" "}
        <a href="mailto:sponom.dev@gmail.com">sponom.dev@gmail.com</a>.
      </p>
    </>
  );
}
