import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/page-banner";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <main id="main-content">
      <PageBanner title="Privacy Policy" />
      <article className="site-container section-space-both space-y-6">
        <h2 className="font-display text-3xl">Your information</h2>
        <p>
          This portfolio records the time and path of page visits and other site
          requests. A first-party session cookie groups pages visited in the
          same browser session. It is separate from sign-in cookies and is not
          linked to your account.
        </p>
        <p>
          When available, the hosting provider supplies an approximate country,
          state or region, city, latitude, and longitude from the network
          connection. The traffic log does not store raw IP addresses, query
          strings, form contents, or device GPS locations. Traffic records are
          available only to administrators and are removed on subsequent writes
          after 90 days.
        </p>
        <p>
          Contact enquiries are forwarded by email and stored in the portfolio
          database. Newsletter requests open your email app. Signing in uses a
          separate session cookie.
        </p>
        <p>
          External social links open third-party websites with their own privacy
          policies.
        </p>
      </article>
    </main>
  );
}
