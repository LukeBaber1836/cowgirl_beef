import type { Metadata } from "next";
import LegalPage from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms of Service | Cowgirl Beef ETX",
  description:
    "Terms for using the Cowgirl Beef ETX website and ordering beef from our ranch in Bullard, Texas.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" lastUpdated="December 13, 2026">
      <section>
        <p>
          These terms apply to your use of cowgirlbeefetx.com and to beef you
          order from Cowgirl Beef ETX (&quot;we&quot;, &quot;us&quot;). By
          using the website or placing an order, you agree to them.
        </p>
      </section>

      <section>
        <h2>Information on this website</h2>
        <p>
          We work hard to keep the website accurate, but prices, package
          contents and availability can change without notice. Information on
          the website is not an offer to sell until we confirm your order
          directly with you.
        </p>
      </section>

      <section>
        <h2>Orders</h2>
        <ul>
          <li>
            Orders are confirmed by email or phone. An order is only final
            once we have confirmed it with you.
          </li>
          <li>
            Availability depends on our herd and processing schedule. We may
            decline or reschedule an order if beef is not available.
          </li>
          <li>
            Payment, pickup and delivery details are agreed with you when we
            confirm your order.
          </li>
        </ul>
      </section>

      <section>
        <h2>Weights and cuts</h2>
        <p>
          Every animal is different. Weights, cut counts and package contents
          shown on the website are estimates, and the beef you receive may vary
          from them.
        </p>
      </section>

      <section>
        <h2>Food safety</h2>
        <p>
          Once you receive your beef, keep it frozen or refrigerated and cook
          it to USDA-recommended temperatures. We are not responsible for beef
          that is not stored or handled properly after pickup or delivery.
        </p>
      </section>

      <section>
        <h2>Problems with your order</h2>
        <p>
          If something is wrong with your order, contact us as soon as
          possible and we will work with you to make it right.
        </p>
      </section>

      <section>
        <h2>Website content</h2>
        <p>
          The photos, videos, logo and text on this website belong to Cowgirl
          Beef ETX. Please do not copy or reuse them without our permission.
        </p>
      </section>

      <section>
        <h2>Limitation of liability</h2>
        <p>
          The website is provided &quot;as is&quot;. To the extent the law
          allows, we are not liable for indirect or incidental damages arising
          from your use of the website or our products, and our total
          liability for any order is limited to the amount you paid for it.
        </p>
      </section>

      <section>
        <h2>Governing law</h2>
        <p>These terms are governed by the laws of the State of Texas.</p>
      </section>

      <section>
        <h2>Changes to these terms</h2>
        <p>
          We may update these terms from time to time. The new version will be
          posted here with an updated date at the top of the page.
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
