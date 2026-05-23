import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, title, children, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`py-16 sm:py-20 border-t border-[var(--color-border)] ${className}`}
    >
      <div className="mx-auto w-full max-w-3xl px-6 sm:px-8">
        <h2
          id={`${id}-heading`}
          className="text-sm font-medium tracking-[0.12em] uppercase text-[var(--color-accent)] mb-8"
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
