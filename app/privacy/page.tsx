import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/homepage";

export const metadata: Metadata = {
  title: "Privacy Policy — FightMatrix",
  description:
    "FightMatrix privacy policy — source-backed UFC matchup context app.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <div className="mx-auto w-full max-w-3xl px-6 sm:px-8 py-16 sm:py-24">
        <Link
          href="/"
          className="text-sm text-[var(--color-accent)] hover:underline underline-offset-4 mb-10 inline-block"
        >
          ← FightMatrix
        </Link>
        <h1 className="text-3xl font-semibold text-[var(--color-fg)] mb-8">
          FightMatrix Privacy Policy
        </h1>
        <div className="space-y-6 text-[var(--color-muted)] leading-relaxed text-base">
          <p>
            FightMatrix is an independent app for{" "}
            <strong className="text-[var(--color-fg)] font-medium">
              source-backed UFC matchup context
            </strong>
            . It is not an official UFC product and is not affiliated with or
            endorsed by UFC.
          </p>
          <section>
            <h2 className="text-[var(--color-fg)] font-medium mb-2">
              Information we collect
            </h2>
            <p>
              FightMatrix does not collect personal information directly from
              users. The app does not include accounts, logins, or
              user-submitted content.
            </p>
          </section>
          <section>
            <h2 className="text-[var(--color-fg)] font-medium mb-2">
              Analytics, ads, and tracking (iOS app)
            </h2>
            <p>
              The iOS app uses Google Firebase for limited operational and
              diagnostic purposes: Firebase Analytics (a small allowlisted set of
              app events such as launch and opening core surfaces) and Firebase
              Crashlytics (crash diagnostics). Custom parameters do not include
              your name, search text, or fight content. FightMatrix does not use
              these services for advertising, profiling, or selling data.
            </p>
            <p className="mt-4">
              This marketing website does not use analytics or tracking scripts.
            </p>
          </section>
          <section>
            <h2 className="text-[var(--color-fg)] font-medium mb-2">
              Local app content
            </h2>
            <p>
              The app displays curated bundled fight, fighter, event, and
              matchup information. Coverage may be partial. This content is not
              user personal data.
            </p>
          </section>
          <section>
            <h2 className="text-[var(--color-fg)] font-medium mb-2">
              Betting disclaimer
            </h2>
            <p>
              FightMatrix is informational only—not predictions or betting
              guidance. It is not a sportsbook, does not provide gambling
              services, and does not guarantee fight outcomes.
            </p>
          </section>
          <section>
            <h2 className="text-[var(--color-fg)] font-medium mb-2">Contact</h2>
            <p>
              For privacy or support questions:{" "}
              <a
                href={`mailto:${site.supportEmail}`}
                className="text-[var(--color-accent)] underline underline-offset-4"
              >
                {site.supportEmail}
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
