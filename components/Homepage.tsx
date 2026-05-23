import Image from "next/image";
import Link from "next/link";
import {
  availability,
  footer,
  hero,
  philosophy,
  privacySection,
  productPreview,
  site,
  whatFightMatrixIs,
} from "@/content/homepage";
import { AppStoreLink } from "./AppStoreLink";
import { Section } from "./Section";

export function Homepage() {
  return (
    <>
      <header className="mx-auto w-full max-w-3xl px-6 sm:px-8 pt-16 sm:pt-24 pb-12 sm:pb-16 text-center">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--color-fg)] mb-6 text-balance">
          {site.name}
        </h1>
        <p className="text-lg sm:text-xl text-[var(--color-fg)] leading-relaxed mb-6 text-balance">
          {hero.positioning}
        </p>
        <p className="text-base sm:text-lg text-[var(--color-muted)] leading-relaxed mb-10 max-w-2xl mx-auto text-pretty">
          {hero.supporting}
        </p>
        <AppStoreLink label={hero.ctaLabel} />
      </header>

      <main>
        <Section id="what" title={whatFightMatrixIs.title}>
          <div className="space-y-5 text-[var(--color-muted)] text-base sm:text-lg leading-relaxed">
            {whatFightMatrixIs.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="mt-10 rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] p-6 sm:p-8">
            <h3 className="text-[var(--color-fg)] font-medium mb-4">
              {whatFightMatrixIs.notTitle}
            </h3>
            <ul className="space-y-2 text-[var(--color-muted)] list-disc pl-5">
              {whatFightMatrixIs.notItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-[var(--color-muted)] leading-relaxed">
              {whatFightMatrixIs.disclaimer}
            </p>
          </div>
        </Section>

        <Section id="philosophy" title={philosophy.title}>
          <blockquote className="border-l-2 border-[var(--color-accent)] pl-5 text-[var(--color-fg)] text-lg sm:text-xl leading-relaxed mb-10">
            {philosophy.pullQuote}
          </blockquote>
          <div className="space-y-8">
            {philosophy.pillars.map((pillar) => (
              <div key={pillar.heading}>
                <h3 className="text-[var(--color-fg)] font-medium mb-2">
                  {pillar.heading}
                </h3>
                <p className="text-[var(--color-muted)] leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="preview" title={productPreview.title}>
          <p className="text-[var(--color-muted)] text-base sm:text-lg leading-relaxed mb-10">
            {productPreview.intro}
          </p>
          <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {productPreview.shots.map((shot) => (
              <li key={shot.src} className="list-none">
                <figure>
                  <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-panel)] p-3 shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={390}
                      height={844}
                      className="w-full h-auto rounded-md"
                    />
                  </div>
                  <figcaption className="mt-3 text-sm text-[var(--color-muted)]">
                    {shot.caption}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="availability" title={availability.title}>
          <p className="text-[var(--color-fg)] text-lg font-medium mb-3">
            {availability.platform}
          </p>
          <p className="text-[var(--color-muted)] leading-relaxed mb-4">
            {availability.status}
          </p>
          <p className="text-sm text-[var(--color-muted)] leading-relaxed mb-8">
            {availability.note}
          </p>
          <AppStoreLink />
        </Section>

        <Section id="privacy" title={privacySection.title}>
          <p className="text-[var(--color-muted)] leading-relaxed mb-6">
            {privacySection.body}
          </p>
          <Link
            href={site.privacyPath}
            className="text-[var(--color-accent)] underline underline-offset-4 decoration-[var(--color-accent)]/50 hover:decoration-[var(--color-accent)]"
          >
            {privacySection.linkLabel}
          </Link>
        </Section>
      </main>

      <footer className="border-t border-[var(--color-border)] py-12">
        <div className="mx-auto w-full max-w-3xl px-6 sm:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-[var(--color-muted)]">
          <p>{footer.copyright}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a
              href={`mailto:${site.supportEmail}`}
              className="hover:text-[var(--color-fg)] transition-colors"
            >
              {footer.supportLabel}
            </a>
            <Link
              href={site.privacyPath}
              className="hover:text-[var(--color-fg)] transition-colors"
            >
              {privacySection.linkLabel}
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
