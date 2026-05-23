import { site } from "@/content/homepage";

type AppStoreLinkProps = {
  className?: string;
  label?: string;
};

export function AppStoreLink({
  className = "",
  label = "Download on the App Store",
}: AppStoreLinkProps) {
  return (
    <a
      href={site.appStoreUrl}
      className={`inline-flex items-center justify-center rounded-md border border-[var(--color-accent)] px-6 py-3 text-sm font-medium text-[var(--color-fg)] transition-colors hover:bg-[var(--color-accent-muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] ${className}`}
      rel="noopener noreferrer"
      target="_blank"
    >
      {label}
    </a>
  );
}
