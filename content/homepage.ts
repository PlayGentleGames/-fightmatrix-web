/**
 * Homepage Copy v1 — implementation source.
 * Hero strings are exact per docs/homepage-structure-v1.md.
 * Other sections follow Homepage Copy v1 themes (Notion); aligned with
 * docs/homepage-structure-v1.md §4 and P1 release positioning drafts where noted.
 */

export const site = {
  name: "FightMatrix",
  appStoreUrl: "https://apps.apple.com/us/app/fightmatrix/id6766829215",
  supportEmail: "watson.joe2222@gmail.com",
  privacyPath: "/privacy",
} as const;

export const hero = {
  positioning:
    "Evidence-backed MMA matchup intelligence built around context, transparency, and trust.",
  supporting:
    "FightMatrix provides structured fighter context, matchup analysis, and event intelligence designed for fans who value clarity over hype and evidence over speculation.",
  ctaLabel: "Download on the App Store",
} as const;

export const whatFightMatrixIs = {
  title: "What FightMatrix Is",
  paragraphs: [
    "FightMatrix is a calm, structured UFC companion for understanding matchups—not for picks, odds, or hype.",
    "Browse upcoming and recent events, open a card, and explore matchup context built from stored fight history and curated data. When information is limited, FightMatrix says so.",
    "The app is built for readers who want credible context before and after fight night. Data is curated and verified for the app’s scope; completeness varies by fighter and event.",
  ],
  notTitle: "What it is not",
  notItems: [
    "Not a sportsbook, betting, or fantasy product",
    "Not a social feed or hot-take generator",
    "Not an official UFC app or UFC-endorsed service",
  ],
  disclaimer:
    "UFC-related content is informational context only. FightMatrix is not affiliated with or endorsed by UFC.",
} as const;

export const philosophy = {
  title: "Philosophy",
  pullQuote:
    "Context over hot takes. Evidence over speculation. Restraint over hype.",
  pillars: [
    {
      heading: "Trust",
      body: "Matchup intelligence is framed honestly—sample depth, partial cards, and read-only posture where the record on file does not support more.",
    },
    {
      heading: "Evidence",
      body: "Breakdowns draw on stored fight history and curated data. The product does not claim outcomes, locks, or certainty it cannot support.",
    },
    {
      heading: "Transparency",
      body: "Limits and gaps are visible in the product. Sparse or incomplete coverage reads as source-backed incompleteness, not a broken experience.",
    },
    {
      heading: "Context",
      body: "Fighter profiles and event cards are structured for clarity—so you can understand a matchup without sports-media noise.",
    },
    {
      heading: "Restraint",
      body: "No prediction marketing, no betting framing, and no growth theatrics—just structured MMA intelligence for serious fans.",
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
  note: "Regional availability follows Apple’s App Store distribution for your account and device.",
} as const;

export const privacySection = {
  title: "Privacy",
  body: "FightMatrix is designed without accounts or in-app tracking for v1. The app presents curated, bundled fight and fighter information on device. Apple may process platform-level data related to downloads and diagnostics under Apple’s own policies.",
  linkLabel: "Privacy Policy",
} as const;

export const footer = {
  copyright: `© ${new Date().getFullYear()} FightMatrix`,
  supportLabel: "Support",
} as const;

export const metadataCopy = {
  title: "FightMatrix",
  description: hero.positioning,
} as const;
