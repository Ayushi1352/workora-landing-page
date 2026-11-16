/** Shared look of the rounded buttons used across the page */
const base =
  "group inline-flex h-12 items-center justify-center gap-3 whitespace-nowrap rounded-full border-[0.09375rem] px-7 font-heading text-[0.9375rem] font-bold transition-[background-color,color,border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5";

export const buttonStyles = {
  /** filled brand blue with a soft shadow, turns navy on hover */
  primary: `${base} border-[var(--color-primary)] bg-[var(--color-primary)] text-[var(--color-white)] shadow-[0_0.875rem_2rem_-0.875rem_var(--color-shadow-button)] hover:border-[var(--color-heading)] hover:bg-[var(--color-heading)]`,
  /** outlined navy button for light backgrounds */
  outline: `${base} border-[var(--color-heading)] bg-transparent text-[var(--color-heading)] hover:bg-[var(--color-heading)] hover:text-[var(--color-white)]`,
  /** white button for the blue and dark panels; turns brand blue on hover */
  light: `${base} border-[var(--color-white)] bg-[var(--color-white)] text-[var(--color-heading)] hover:border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-white)]`,
};

/** arrow inside a button that turns up-right on hover */
export const arrowClass = "size-4 shrink-0 transition-transform duration-300 group-hover:-rotate-45";
