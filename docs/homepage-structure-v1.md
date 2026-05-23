# FightMatrix Web — Homepage structure spec v1

**Lane:** FIGHTMATRIX-WEB — Homepage structure (planning / spec only)  
**Target repo:** `fightmatrix-web` (separate from P4P iOS)  
**Status:** Spec complete — **no implementation** in this lane  
**Governance inputs:** Notion — Homepage Copy v1, Website Visual System v1, Landing Page Charter, Public Presence Governance, FightMatrix positioning (iOS product identity aligned; not a duplicate of App Store listing)

**BUILD NOT REQUIRED** — documentation only.

---

## 1. Purpose

Give a developer everything needed to implement a **single-page marketing homepage** without guessing structure, tone, or visual rules. The site supports **public presence** (support URLs, trust, App Store handoff) — not the product app, not data ingestion, not betting or prediction marketing.

---

## 2. Homepage section order (fixed)

Implement sections **top to bottom** in this order only:

| # | Section | Role |
|---|---------|------|
| 1 | **Hero** | Name, positioning, primary CTA |
| 2 | **What FightMatrix Is** | Plain-language product definition |
| 3 | **Philosophy** | Trust, evidence, transparency principles |
| 4 | **Product Preview** | Static visual hint of app posture (screens or mock) |
| 5 | **Availability** | iOS / App Store status, regions if applicable |
| 6 | **Privacy** | Link to privacy policy; data posture summary |
| 7 | **Footer** | Support, copyright, minimal links |

Do not add testimonial carousels, blog feeds, pricing tiers, or feature comparison grids in v1.

---

## 3. Hero requirements

### Must include

- **Product name:** FightMatrix  
- **Positioning sentence (exact):**  
  *Evidence-backed MMA matchup intelligence built around context, transparency, and trust.*  
- **Supporting text (exact):**  
  *FightMatrix provides structured fighter context, matchup analysis, and event intelligence designed for fans who value clarity over hype and evidence over speculation.*  
- **Primary CTA:** App Store link (badge or button — “Download on the App Store” / equivalent). Use **live ASC URL** when available; placeholder `#` only during pre-launch with founder approval.

### Must NOT include

- AI hype (“powered by AI,” “smart predictions”)  
- Prediction or pick language  
- Betting, odds, or sportsbook framing  
- Exaggerated startup/growth language (“disrupting,” “#1,” “game-changing”)  
- Countdown timers or urgency dark patterns  

### Hero layout notes

- One column on mobile; optional subtle panel on desktop.  
- CTA visible without scrolling on common phone viewports where possible.  
- No autoplay video in v1.

---

## 4. Section content guidance (non-hero)

### 2 — What FightMatrix Is

- 2–4 short paragraphs or bullets.  
- State **what it is:** structured UFC/MMA context tool for matchups, fighters, events.  
- State **what it is not:** not betting, not fantasy, not a social feed, not official UFC.  
- Align with iOS in-app trust vocabulary (verified on file, partial coverage honesty) without duplicating full app copy.

### 3 — Philosophy

- Themes: **trust**, **evidence**, **transparency**, **context**, **restraint**.  
- No manifesto length; scannable blocks (3–5 lines each max).  
- Optional pull quote style — one sentence max.

### 4 — Product Preview

- Static images or device frames only in v1 (no embedded app).  
- Show calm UI — home/events/profile tone — not odds boards or hype graphics.  
- Alt text required; no text baked into images that contradict governance.

### 5 — Availability

- Platform: iOS (TestFlight / App Store as accurate).  
- No false “available everywhere” claims.  
- If not yet public: “Coming to the App Store” + email/support only if charter allows.

### 6 — Privacy

- One short paragraph: curated on-device/bundled data posture at marketing level (no technical overclaim).  
- **Link:** Privacy Policy URL (must match ASC and iOS app).  
- No cookie banner complexity in v1 unless hosting adds cookies (prefer static-first, no cookies).

### 7 — Footer

- © FightMatrix / legal entity as founder specifies.  
- Support contact or mailto if published.  
- Optional: link to same Privacy Policy again.  
- No social icon row unless URLs are real and maintained.

---

## 5. Visual system constraints

From **Website Visual System v1** (Notion) — implement as CSS tokens in `fightmatrix-web` when coding:

| Element | Constraint |
|---------|------------|
| **Background** | Dark base (near-black / deep charcoal) |
| **Panels** | Deep charcoal cards, subtle elevation |
| **Accent** | Muted gold — highlights, rules, CTA border/focus only |
| **Typography** | Soft white primary; secondary at reduced opacity |
| **Spacing** | Restrained; generous vertical rhythm between sections |
| **Layout** | Premium minimal; single-column flow; max content width ~720–960px for prose |
| **Imagery** | Clean device mocks; no stock “angry fighter” collage |

### Prohibited visual patterns

- Neon gradients or esports glow  
- Aggressive red overload (avoid looking like a sportsbook)  
- Sports-media ticker clutter, odds tables, “lock of the night” aesthetics  
- Excessive animation (no parallax stacks, no looping hype reels)  
- Dense feature icon grids (12-tile “everything app” layouts)

### iOS brand relationship

- Web may **echo** app calm/red accent discipline but need not pixel-match AppIcon.  
- Do not imply UFC partnership in visual treatment.

---

## 6. Content constraints (global)

### Must communicate

- Trust-first product identity  
- Evidence and source-backed framing  
- Transparency about limits and partial data  
- Context over hot takes  
- Structured MMA intelligence for serious fans  

### Must avoid

- Fake certainty or guaranteed outcomes  
- Gambling or fantasy positioning  
- AI prediction framing  
- Growth-hacking copy (FOMO, viral loops)  
- Dense feature grids that read like a SaaS landing template  

### Voice

- Calm, factual, complete sentences.  
- Short blocks; scannable headings.  
- Same restraint as P2-B1/B3 iOS copy (inviting, not defensive anti-betting wall on hero — governance already satisfied by positioning sentence).

---

## 7. Technical constraints (implementation phase — not in this lane)

When `fightmatrix-web` is implemented:

| Requirement | Choice |
|-------------|--------|
| Framework | **Next.js** (App Router acceptable) |
| Hosting posture | **Static-first** (`output: 'export'` or equivalent) where possible |
| Backend | **None** for v1 homepage |
| Dependencies | Low; avoid heavy UI kits unless justified |
| Responsive | Mobile-first; test common iPhone widths + desktop |
| Analytics | **None initially** unless founder explicitly approves (separate from iOS P4-A2 allowlist) |
| SEO | Basic metadata title/description from positioning sentence; Open Graph image when assets exist |
| Accessibility | Semantic headings matching section order; sufficient contrast on dark theme |

### Repo boundaries

- All web code lives in **`fightmatrix-web`**, not P4P.  
- This spec may live in P4P `docs/` as cross-repo charter until copied to web repo.  
- Privacy/support URLs must stay in sync with App Store Connect and iOS `HANDOFF` / release docs.

---

## 8. Non-goals (v1 homepage)

- User accounts, login, or sync with app  
- Live fight data, scores, or APIs on the web  
- Blog, newsletter popups, or CRM embeds by default  
- TestFlight signup forms (unless separate charter)  
- Multi-page marketing site beyond homepage + static legal pages  
- Implementation in the P4P iOS repository  

---

## 9. Success criteria

### For the homepage (when built)

- A developer can implement without guessing positioning, tone, or section order.  
- The page reinforces FightMatrix as **restrained, evidence-backed** MMA intelligence.  
- App Store CTA and Privacy link are correct for the current release train.  
- No marketing bloat or gambling/AI drift.

### For this spec lane

- [x] `docs/homepage-structure-v1.md` exists  
- [x] Section order, hero copy, visual rules, content non-goals, and technical constraints documented  
- [x] No code changes in P4P or `fightmatrix-web`  

---

## 10. Suggested implementation checklist (future lane)

1. Scaffold Next.js in `fightmatrix-web`.  
2. Add design tokens (charcoal, gold, type scale).  
3. Build sections 1–7 as single page.  
4. Wire App Store URL + Privacy Policy URL from founder.  
5. Add static OG image + favicon.  
6. Deploy to approved host (Firebase Hosting, Vercel, etc. — separate charter).  
7. Founder visual QA on desktop + mobile.  

**Exit:** STOP — founder charters web implementation lane; no autonomous web build from iOS agents unless scoped.
