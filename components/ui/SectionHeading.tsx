import type { SplitTitle } from "@/types/templates.types";

type Props = SplitTitle & {
  label: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

/** The words of a title that are set in the italic serif */
export const AccentWords = ({ children, light = false }: { children: string; light?: boolean }) => (
  <span className={`font-accent text-[1.12em] font-normal italic tracking-normal ${light ? "text-[var(--color-primary-light)]" : "text-[var(--color-primary)]"}`}>
    {children}
  </span>
);

/** The small label above every title: a short line, an amber dot and uppercase words */
export const Eyebrow = ({ children, light = false, center = false }: { children: string; light?: boolean; center?: boolean }) => {
  const mark = (
    <span aria-hidden="true" className={`flex items-center gap-1 ${center ? "last:flex-row-reverse" : ""}`}>
      <span className="h-0.5 w-6 rounded-full bg-current" />
      <span className="size-1.5 rounded-full bg-[var(--color-accent)]" />
    </span>
  );

  return (
    <p
      className={`flex items-center gap-3 font-heading text-xs font-bold uppercase tracking-[0.2em] sm:text-[0.8125rem] ${center ? "justify-center" : ""} ${
        light ? "text-[var(--color-primary-light)]" : "text-[var(--color-primary)]"
      }`}
    >
      {mark}
      {children}
      {center && mark}
    </p>
  );
};

/**
  Section intro used across the page: the label, a bold title whose highlighted words are set in an italic serif,
  and optional text. `tone="light"` is for the dark sections.
*/
export const SectionHeading = ({ label, titleTop, titleAccent, titleBottom, description, align = "left", tone = "dark", className = "" }: Props) => {
  const center = align === "center";
  const light = tone === "light";

  return (
    <div data-reveal className={`${center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"} ${className}`}>
      <Eyebrow light={light} center={center}>
        {label}
      </Eyebrow>
      <h2
        className={`mt-4 text-balance font-heading text-[2rem] font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-[2.5rem] lg:text-[2.875rem] ${
          light ? "text-[var(--color-white)]" : "text-[var(--color-heading)]"
        }`}
      >
        {titleTop} <AccentWords light={light}>{titleAccent}</AccentWords>
        {titleBottom && ` ${titleBottom}`}
      </h2>
      {description && (
        <p className={`mt-4 text-[0.9375rem] leading-relaxed sm:text-[1.0625rem] ${light ? "text-[var(--color-white-70)]" : "text-[var(--color-text-muted)]"}`}>
          {description}
        </p>
      )}
    </div>
  );
};
