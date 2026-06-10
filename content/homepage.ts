/**
 * Homepage copy — governed by P4P docs/homepage-structure-v1.md (commit 47858e4+).
 * Canonical phrase: Source-backed UFC matchup context.
 * Web v1: no site analytics scripts (iOS Firebase disclosure in Privacy section only).
 */

export const site = {
  name: "FightMatrix",
  appStoreUrl: "https://apps.apple.com/us/app/fightmatrix/id6766829215",
  supportEmail: "support@bigdogstudios.app",
  privacyPath: "/privacy",
} as const;

export const hero = {
  positioning:
    "Source-backed UFC matchup context built around transparency, limits, and trust.",
  supporting:
    "FightMatrix helps fans explore UFC cards, fighters, and matchups using curated data on file—structured context, not picks, odds, or hype.",
  ctaLabel: "Download on the App Store",
} as const;

export const whatFightMatrixIs = {
  title: "What FightMatrix Is",
  paragraphs: [
    "FightMatrix is source-backed UFC matchup context for cards, fighters, and scheduled or completed bouts—curated data in the app, with honest limits when coverage is partial.",
    "Browse upcoming and recent events, open a card, and explore bout context built from fight history and data on file. When information is limited, FightMatrix says so.",
    "The app is for readers who want credible context before and after fight night—not picks, odds, or outcome predictions.",
  ],
  notTitle: "What it is not",
  notItems: [
    "Not a sportsbook, betting, or fantasy product",
    "Not a social feed or hot-take generator",
    "Not an official UFC app or UFC-endorsed service",
    "Not outcome predictions or betting guidance",
  ],
  disclaimer:
    "UFC-related content is informational context only. FightMatrix is not affiliated with or endorsed by UFC.",
} as const;

export const philosophy = {
  title: "Philosophy",
  pullQuote:
    "Context over hot takes. Limits over hype. Source-backed over speculation.",
  pillars: [
    {
      heading: "Trust",
      body: "Matchup context is framed honestly—sample depth, partial cards, and read-only posture where the record on file does not support more.",
    },
    {
      heading: "Evidence",
      body: "Breakdowns draw on stored fight history and curated data on file. The product does not claim locks, guarantees, or certainty it cannot support.",
    },
    {
      heading: "Transparency",
      body: "Gaps and incomplete coverage are visible by design. Sparse states read as source-backed limits—not a broken experience.",
    },
    {
      heading: "Context",
      body: "Fighter profiles and event cards are structured for clarity—understand a matchup without sports-media noise.",
    },
    {
      heading: "Restraint",
      body: "No prediction marketing, no betting framing, and no growth theatrics—calm UFC context for serious fans.",
    },
  ],
} as const;

export const productPreview = {
  title: "Product Preview",
  intro:
    "A calm browse experience: events, matchups, and fighter context—designed for reading, not scrolling hype.",
  shots: [
    {
      src: "/screenshots/home.svg",
      alt: "FightMatrix home screen showing upcoming UFC events in a restrained list layout",
      caption: "Home — upcoming and recent events",
    },
    {
      src: "/screenshots/event.svg",
      alt: "FightMatrix event card listing matchups with factual labels",
      caption: "Event card — matchups on file",
    },
    {
      src: "/screenshots/profile.svg",
      alt: "FightMatrix fighter profile with scope and history sample framing",
      caption: "Fighter profile — honest scope labels",
    },
  ],
} as const;

export const availability = {
  title: "Availability",
  platform: "iOS",
  status:
    "FightMatrix is available on the App Store for iPhone and iPad (universal).",
  note: "Regional availability follows Apple's App Store distribution for your account and device. Android is not offered.",
} as const;

export const privacySection = {
  title: "Privacy",
  body: "The FightMatrix app uses curated, bundled fight and fighter data on device (not live scores); coverage may be partial. The iOS app uses limited Firebase Analytics (allowlisted operational events) and Firebase Crashlytics (crash diagnostics)—not for ads or profiling. This website does not use analytics or tracking scripts.",
  linkLabel: "Privacy Policy",
} as const;

export const footer = {
  copyright: `© ${new Date().getFullYear()} FightMatrix`,
  supportLabel: "Support",
} as const;

export const metadataCopy = {
  title: "FightMatrix — Source-backed UFC matchup context",
  description: hero.positioning,
} as const;
