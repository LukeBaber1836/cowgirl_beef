import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy | Cowgirl Beef ETX",
  description:
    "How Cowgirl Beef ETX handles your information when you visit our website or contact us.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" lastUpdated="December 13, 2026">
      <section>
        <p>
          Cowgirl Beef ETX (&quot;we&quot;, &quot;us&quot;) is a family cattle
          ranch in Bullard, Texas. This page explains what information we
          collect when you visit cowgirlbeefetx.com or get in touch with us,
          and what we do with it.
        </p>
      </section>

      <section>
        <h2>Information we collect</h2>
        <ul>
          <li>
            <strong>When you contact us.</strong> If you email or call us, we
            receive whatever you choose to share, such as your name, email
            address, phone number and order details.
          </li>
          <li>
            <strong>When you visit the website.</strong> Our website has no
            sign-up forms, no accounts and no advertising trackers. Like most
            websites, our hosting provider automatically records basic
            technical information (such as your IP address, browser type and
            the pages you request) to keep the site running and secure.
          </li>
        </ul>
      </section>

      <section>
        <h2>How we use it</h2>
        <ul>
          <li>To answer your questions and arrange your beef order.</li>
          <li>To contact you about pickup, delivery or payment.</li>
          <li>To keep the website working and protect it from abuse.</li>
        </ul>
        <p className="pt-4">
          We do not sell, rent or trade your personal information.
        </p>
      </section>

      <section>
        <h2>Who we share it with</h2>
        <p>
          We only share information with the services we need to run our
          business, such as our website host and email provider, and only so
          they can provide that service. We may also share information if the
          law requires it.
        </p>
      </section>

      <section>
        <h2>Cookies</h2>
        <p>
          Our website does not use cookies for advertising or tracking.
        </p>
      </section>

      <section>
        <h2>Links to other sites</h2>
        <p>
          Our website links to our Instagram page. Instagram has its own
          privacy policy, and we are not responsible for how it handles your
          information.
        </p>
      </section>

      <section>
        <h2>Your choices</h2>
        <p>
          You can ask us at any time what information we have about you, or
          ask us to correct or delete it. Just send us an email.
        </p>
      </section>

      <section>
        <h2>Children</h2>
        <p>
          Our website is meant for adults buying beef. We do not knowingly
          collect information from children under 13.
        </p>
      </section>

      <section>
        <h2>Changes to this policy</h2>
        <p>
          If we change this policy, we will post the new version here and
          update the date at the top of the page.
        </p>
      </section>

      <section>
        <h2>Contact us</h2>
        <p>
          Email:{" "}
          <a href="mailto:rachel@cowgirlbeefetx.com">
            rachel@cowgirlbeefetx.com
          </a>
          <br />
          Phone: <a href="tel:+19033638303">(903) 363-8303</a>
          <br />
          Bullard, Texas
        </p>
      </section>
    </LegalPage>
  );
}
